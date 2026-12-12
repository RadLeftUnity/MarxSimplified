import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Library } from './pages/Library';
import { BookSummary } from './pages/BookSummary';
import type { BookDetail, SuggestedReadItem } from './pages/BookSummary';
import { Reader } from './pages/Reader';
import { SimplifiedVersion } from './pages/SimplifiedVersion';
import type { Book } from './components/BookCard';
import { Glossary } from './pages/Glossary';
import { Topics } from './pages/Topics';
import { Search } from './pages/Search';
import { Authors } from './pages/Authors';
import { History } from './pages/History';
import { FAQ } from './pages/FAQ';
import { Citations } from './pages/Citations';
import { Critique } from './pages/Critique';
import { Learn, LEARN_WIDGETS } from './pages/Learn';
import { AccessibilityPanel, DEFAULT_A11Y_SETTINGS } from './components/AccessibilityPanel';
import type { AccessibilitySettings, ReaderFontSize, Theme } from './components/AccessibilityPanel';
import { Loader2, AlertTriangle } from 'lucide-react';
import { fetchCachedJSON, prefetchBookSummaries, fetchCachedTopicIndex, fetchSearchIndex, getTopicSlug } from './utils/dataCache';
import { registerBooks } from './data/bookRegistry';
import type { TopicGroup } from './utils/dataCache';
import { DocumentHead } from './components/DocumentHead';

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [books, setBooks] = useState<Book[]>([]);
  const [critiqueBooks, setCritiqueBooks] = useState<Book[]>([]);
  const [topicCategories, setTopicCategories] = useState<string[]>([]);
  const [topicBookMap, setTopicBookMap] = useState<Record<string, Set<string>>>({});
  const [bookTopicsMap, setBookTopicsMap] = useState<Record<string, string[]>>({});
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [selectedBookIsCritique, setSelectedBookIsCritique] = useState<boolean>(false);
  const [selectedBookDetail, setSelectedBookDetail] = useState<BookDetail | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchTypeFilter, setSearchTypeFilter] = useState<'all' | 'fulltext' | 'annotation' | 'summary'>('all');

  // Sub-view on root route ('library' | 'summary' | 'reading' | 'simplified')
  const [rootSubView, setRootSubView] = useState<'library' | 'summary' | 'reading' | 'simplified'>('library');

  const [previousView, setPreviousView] = useState<{
    path: string;
    bookId?: string | null;
    bookTitle?: string;
    chapterId?: string | null;
    subView?: 'library' | 'summary' | 'reading' | 'simplified';
  } | null>(null);

  const currentViewRef = useRef<{
    path: string;
    bookId: string | null;
    bookTitle?: string;
    chapterId: string | null;
    subView: 'library' | 'summary' | 'reading' | 'simplified';
  }>({
    path: '/',
    bookId: null,
    chapterId: null,
    subView: 'library',
  });

  useEffect(() => {
    if (location.pathname !== '/glossary') {
      currentViewRef.current = {
        path: location.pathname,
        bookId: selectedBookId,
        bookTitle: selectedBookDetail?.title,
        chapterId: selectedChapterId,
        subView: rootSubView,
      };
    }
  }, [location.pathname, selectedBookId, selectedBookDetail, selectedChapterId, rootSubView]);

  const [loading, setLoading] = useState<boolean>(true);
  const [bookLoading, setBookLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Accessibility & Theme state persisted in localStorage
  const [a11yOpen, setA11yOpen] = useState<boolean>(false);
  const [a11ySettings, setA11ySettings] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('marx_simplified_a11y');
    if (saved) {
      try {
        return { ...DEFAULT_A11Y_SETTINGS, ...JSON.parse(saved) };
      } catch {
        // fallback
      }
    }
    const legacyTheme = localStorage.getItem('marx_simplified_theme');
    return {
      ...DEFAULT_A11Y_SETTINGS,
      theme: (legacyTheme as Theme) || 'dark',
    };
  });

  // Apply data attributes to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', a11ySettings.theme);
    document.documentElement.setAttribute('data-reader-size', a11ySettings.fontSize);
    document.documentElement.setAttribute('data-reader-font', a11ySettings.fontFamily);
    document.documentElement.setAttribute('data-reader-spacing', a11ySettings.lineHeight);
    localStorage.setItem('marx_simplified_a11y', JSON.stringify(a11ySettings));
  }, [a11ySettings]);

  // Keyboard accessibility hotkeys (Alt + +, Alt + -, Alt + A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === '+' || e.key === '=')) {
        e.preventDefault();
        setA11ySettings((prev) => {
          const sizes: ReaderFontSize[] = ['small', 'normal', 'large', 'xlarge'];
          const idx = sizes.indexOf(prev.fontSize);
          return { ...prev, fontSize: sizes[Math.min(sizes.length - 1, idx + 1)] };
        });
      } else if (e.altKey && (e.key === '-' || e.key === '_')) {
        e.preventDefault();
        setA11ySettings((prev) => {
          const sizes: ReaderFontSize[] = ['small', 'normal', 'large', 'xlarge'];
          const idx = sizes.indexOf(prev.fontSize);
          return { ...prev, fontSize: sizes[Math.max(0, idx - 1)] };
        });
      } else if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setA11yOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Progress tracker mapping book ID to status
  const [progressMap, setProgressMap] = useState<Record<string, 'not-started' | 'reading' | 'completed'>>({});

  // Initialize and load manifest catalog
  useEffect(() => {
    const initApp = async () => {
      setLoading(true);
      setError(null);
      try {
        const [data, topicGroups, critiqueData] = await Promise.all([
          fetchCachedJSON<{ books: Book[] }>('/data/manifest.json'),
          fetchCachedTopicIndex().catch((): TopicGroup[] => []),
          fetchCachedJSON<{ books: Book[] }>('/data/critique-manifest.json').catch(() => ({ books: [] })),
        ]);
        setBooks(data.books);
        registerBooks(data.books);
        const loadedCritiqueBooks = (critiqueData.books || []).map((b) => ({ ...b, isCritique: true }));
        setCritiqueBooks(loadedCritiqueBooks);

        const nextTopicBookMap: Record<string, Set<string>> = {};
        const bookTopicCounts: Record<string, Record<string, number>> = {};
        const nextCategories = topicGroups
          .map((group) => {
            const bookSet = new Set<string>();
            group.annotations.forEach((ref) => {
              if (ref.bookId) {
                bookSet.add(ref.bookId);
                if (!bookTopicCounts[ref.bookId]) {
                  bookTopicCounts[ref.bookId] = {};
                }
                bookTopicCounts[ref.bookId][group.topic] =
                  (bookTopicCounts[ref.bookId][group.topic] || 0) + 1;
              }
            });
            nextTopicBookMap[group.topic] = bookSet;
            return group.topic;
          })
          .sort((a, b) => a.localeCompare(b));

        const nextBookTopicsMap: Record<string, string[]> = {};
        Object.entries(bookTopicCounts).forEach(([bookId, counts]) => {
          nextBookTopicsMap[bookId] = Object.keys(counts).sort(
            (a, b) => counts[b] - counts[a] || a.localeCompare(b)
          );
        });

        setTopicBookMap(nextTopicBookMap);
        setTopicCategories(nextCategories);
        setBookTopicsMap(nextBookTopicsMap);

        // Background pre-fetch all book summaries and search index in the catalog
        prefetchBookSummaries(data.books);
        fetchSearchIndex().catch(() => {});

        // Load reading progress
        const stored = localStorage.getItem('marx_simplified_progress');
        if (stored) {
          setProgressMap(JSON.parse(stored));
        } else {
          const initialProgress: typeof progressMap = {};
          data.books.forEach((b: Book) => {
            initialProgress[b.id] = 'not-started';
          });
          setProgressMap(initialProgress);
          localStorage.setItem('marx_simplified_progress', JSON.stringify(initialProgress));
        }

        // Handle clean path URLs (/books/id/chapter, /history/id, /glossary/slug) or legacy URL query params
        const pathname = window.location.pathname;
        const params = new URLSearchParams(window.location.search);
        const urlPage = params.get('page');
        const urlTopic = params.get('topic');

        let countryParam = params.get('country');
        if (!countryParam && pathname.startsWith('/history/') && pathname !== '/history') {
          countryParam = pathname.split('/history/')[1].split('/')[0];
        }

        let glossarySlug = '';
        if (pathname.startsWith('/glossary/') && pathname !== '/glossary') {
          glossarySlug = pathname.split('/glossary/')[1].split('/')[0];
        }

        let topicSlug = '';
        if (pathname.startsWith('/topics/') && pathname !== '/topics') {
          topicSlug = decodeURIComponent(pathname.split('/topics/')[1].split('/')[0]);
        }

        if (urlPage === 'topics' || urlTopic || topicSlug || pathname.startsWith('/topics')) {
          const initialTopicOrSlug = topicSlug || urlTopic;
          if (initialTopicOrSlug) setSelectedTopic(initialTopicOrSlug);
          const slug = initialTopicOrSlug ? getTopicSlug(initialTopicOrSlug) : '';
          navigate(slug ? `/topics/${slug}` : '/topics', { replace: true });
        } else if (urlPage === 'authors') {
          navigate('/authors', { replace: true });
        } else if (urlPage === 'history' || countryParam || pathname.startsWith('/history')) {
          navigate(countryParam ? `/history?country=${countryParam}` : '/history', { replace: true });
        } else if (urlPage === 'glossary' || glossarySlug || window.location.hash.startsWith('#term-') || window.location.hash.startsWith('#glossary') || pathname.startsWith('/glossary')) {
          const slug = glossarySlug || (window.location.hash ? window.location.hash.replace('#term-', '').replace('#', '') : '');
          navigate(slug ? `/glossary/${slug}` : '/glossary', { replace: true });
        } else if (urlPage === 'search') {
          navigate('/search', { replace: true });
        } else {
          let urlBook = params.get('book');
          let urlChapter = params.get('chapter');
          let urlView = params.get('view');
          const isCritiqueRoute = pathname.startsWith('/critique/') && pathname !== '/critique';
          if (!urlBook && ((pathname.startsWith('/books/') && pathname !== '/books') || isCritiqueRoute)) {
            const prefix = isCritiqueRoute ? '/critique/' : '/books/';
            const parts = pathname.split(prefix)[1].split('/').filter(Boolean);
            urlBook = parts[0];
            if (parts[1] === 'simplified') {
              urlView = 'simplified';
              if (parts[2]) urlChapter = parts[2];
            } else {
              if (parts[1]) urlChapter = parts[1];
              if (parts[2] === 'simplified') {
                urlView = 'simplified';
              }
            }
          }

          const matchedCritiqueBook = isCritiqueRoute
            ? loadedCritiqueBooks.find((b: Book) => b.id === urlBook)
            : undefined;
          const matchedLibraryBook = !isCritiqueRoute
            ? data.books.find((b: Book) => b.id === urlBook)
            : undefined;
          const matchedBook = matchedCritiqueBook || matchedLibraryBook;

          if (urlBook && matchedBook) {
            const isCrit = Boolean(matchedCritiqueBook);
            setSelectedBookIsCritique(isCrit);
            setSelectedBookId(urlBook);
            try {
              const summaryData = await fetchCachedJSON<BookDetail>(
                `${isCrit ? '/data/critique' : '/data/books'}/${urlBook}/summary.json`
              );
              setSelectedBookDetail({ ...summaryData, isCritique: isCrit });

              if (urlView === 'simplified') {
                if (urlChapter && summaryData.chapters.some((c: any) => c.id === urlChapter)) {
                  setSelectedChapterId(urlChapter);
                }
                setRootSubView('simplified');
              } else if (urlChapter && summaryData.chapters.some((c: any) => c.id === urlChapter)) {
                setSelectedChapterId(urlChapter);
                setRootSubView('reading');
              } else {
                setRootSubView('summary');
              }
            } catch {
              setRootSubView('summary');
            }
          }
        }
      } catch (err: any) {
        console.error(err);
        setError(err.message || 'An error occurred during library initialization.');
      } finally {
        setLoading(false);
      }
    };
    initApp();

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#term-') || hash.startsWith('#glossary')) {
        const slug = hash.replace('#term-', '').replace('#', '');
        navigate(`/glossary/${slug}`);
        setSelectedBookId(null);
        setSelectedChapterId(null);
      }
    };

    const handleNavToGlossary = (e: Event) => {
      const customEvent = e as CustomEvent;
      const current = currentViewRef.current;
      setPreviousView({
        path: current.path,
        bookId: current.bookId,
        bookTitle: current.bookTitle,
        chapterId: current.chapterId,
        subView: current.subView,
      });
      const slug = customEvent.detail?.slug;
      navigate(slug ? `/glossary/${slug}` : '/glossary');
    };

    const handleNavToBook = (e: Event) => {
      const customEvent = e as CustomEvent<{ bookId?: string }>;
      const bookId = customEvent.detail?.bookId;
      if (bookId) {
        setSelectedBookIsCritique(false);
        setSelectedBookId(bookId);
        setRootSubView('summary');
        navigate(`/books/${bookId}`);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('navigate-to-glossary', handleNavToGlossary);
    window.addEventListener('navigate-to-book', handleNavToBook);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('navigate-to-glossary', handleNavToGlossary);
      window.removeEventListener('navigate-to-book', handleNavToBook);
    };
  }, []);

  // Update URL parameters when on book, library, or critique routes
  useEffect(() => {
    if (loading) return;
    if (location.pathname === '/' || location.pathname.startsWith('/books') || location.pathname.startsWith('/critique')) {
      const routeBase = selectedBookIsCritique || location.pathname.startsWith('/critique') ? '/critique' : '/books';
      if (selectedBookId && rootSubView !== 'library') {
        let cleanPath = `${routeBase}/${selectedBookId}`;
        if (rootSubView === 'simplified') {
          cleanPath = selectedChapterId
            ? `${routeBase}/${selectedBookId}/simplified/${selectedChapterId}`
            : `${routeBase}/${selectedBookId}/simplified`;
        } else if (rootSubView === 'reading' && selectedChapterId) {
          const parts = location.pathname.split('/').filter(Boolean);
          const currentAnn = parts.length >= 4 && (parts[0] === 'books' || parts[0] === 'critique') ? parts[3] : null;
          cleanPath = currentAnn
            ? `${routeBase}/${selectedBookId}/${selectedChapterId}/${currentAnn}`
            : `${routeBase}/${selectedBookId}/${selectedChapterId}`;
        }

        const hashStr = window.location.hash;
        const params = new URLSearchParams(window.location.search);
        const qParam = params.get('q');
        const searchStr = qParam ? `?q=${encodeURIComponent(qParam)}` : '';
        const newUrl = `${cleanPath}${searchStr}${hashStr}`;
        if (`${location.pathname}${window.location.search}${location.hash}` !== newUrl) {
          window.history.replaceState(null, '', newUrl);
        }
      } else if (rootSubView === 'library' && location.pathname !== '/' && !location.pathname.startsWith('/critique')) {
        window.history.replaceState(null, '', '/');
      }
    }
  }, [location.pathname, location.hash, rootSubView, selectedBookId, selectedChapterId, selectedBookIsCritique, loading]);

  // Save progress helper
  const saveProgress = (newProgress: typeof progressMap) => {
    setProgressMap(newProgress);
    localStorage.setItem('marx_simplified_progress', JSON.stringify(newProgress));
  };

  // Fetch book details when selected (uses cache)
  useEffect(() => {
    if (!selectedBookId) {
      setSelectedBookDetail(null);
      return;
    }

    const fetchBookDetail = async () => {
      setBookLoading(true);
      try {
        const isInLibrary = books.some((b) => b.id === selectedBookId);
        const isInCritique = critiqueBooks.some((b) => b.id === selectedBookId);
        const isCritique = isInCritique && !isInLibrary ? true : selectedBookIsCritique && !location.pathname.startsWith('/books');
        const basePath = isCritique ? '/data/critique' : '/data/books';
        const data = await fetchCachedJSON<BookDetail>(`${basePath}/${selectedBookId}/summary.json`);
        setSelectedBookDetail({ ...data, isCritique });
      } catch (err: any) {
        console.error(err);
        alert(`Could not load book overview documents: ${err.message}`);
      } finally {
        setBookLoading(false);
      }
    };

    fetchBookDetail();
  }, [selectedBookId, selectedBookIsCritique, location.pathname, books, critiqueBooks]);

  const handleSelectBook = (id: string) => {
    setSelectedBookIsCritique(false);
    setSelectedBookId(id);
    setRootSubView('summary');
    navigate(`/books/${id}`);
  };

  const handleSelectCritiqueBook = (id: string) => {
    setSelectedBookIsCritique(true);
    setSelectedBookId(id);
    setRootSubView('summary');
    navigate(`/critique/${id}`);
  };

  const handleSelectSuggestedRead = (item: SuggestedReadItem) => {
    if (item.topicSlug) {
      setSelectedBookIsCritique(false);
      navigate(`/topics/${item.topicSlug}`);
      return;
    }
    setSelectedBookIsCritique(false);
    setSelectedBookId(item.bookId);
    if (item.chapterId) {
      setSelectedChapterId(item.chapterId);
      setRootSubView('reading');
      navigate(
        item.annotationId
          ? `/books/${item.bookId}/${item.chapterId}/${item.annotationId}`
          : `/books/${item.bookId}/${item.chapterId}`
      );
    } else {
      setSelectedChapterId(null);
      setRootSubView('summary');
      navigate(`/books/${item.bookId}`);
    }
  };

  const handleGoToCritique = () => {
    setSelectedBookId(null);
    setSelectedChapterId(null);
    setSelectedBookIsCritique(true);
    setRootSubView('library');
    navigate('/critique');
  };

  const handleStartReading = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setRootSubView('reading');
    if (selectedBookId) {
      const routeBase = selectedBookIsCritique ? '/critique' : '/books';
      navigate(`${routeBase}/${selectedBookId}?chapter=${chapterId}`);
    } else {
      navigate('/');
    }

    if (selectedBookId && progressMap[selectedBookId] !== 'completed') {
      const updated: Record<string, 'not-started' | 'reading' | 'completed'> = { ...progressMap, [selectedBookId]: 'reading' };
      saveProgress(updated);
    }
  };

  const handleStartSimplifiedReading = (chapterId?: string) => {
    const chId = chapterId || selectedBookDetail?.chapters[0]?.id;
    if (chId) {
      setSelectedChapterId(chId);
    }
    setRootSubView('simplified');
    if (selectedBookId) {
      const routeBase = selectedBookIsCritique ? '/critique' : '/books';
      navigate(`${routeBase}/${selectedBookId}?view=simplified${chId ? `&chapter=${chId}` : ''}`);
    } else {
      navigate('/');
    }
  };

  const handleSelectAnnotationInText = (chapterId: string, annotationId: string) => {
    setSelectedChapterId(chapterId);
    setRootSubView('reading');

    if (selectedBookId) {
      const routeBase = selectedBookIsCritique ? '/critique' : '/books';
      navigate(`${routeBase}/${selectedBookId}/${chapterId}/${annotationId}`);
    }

    if (selectedBookId && progressMap[selectedBookId] !== 'completed') {
      const updated: Record<string, 'not-started' | 'reading' | 'completed'> = { ...progressMap, [selectedBookId]: 'reading' };
      saveProgress(updated);
    }
  };

  const handleSwitchToFullText = (chapterId?: string) => {
    if (chapterId) {
      setSelectedChapterId(chapterId);
    }
    setRootSubView('reading');
    if (selectedBookId) {
      navigate(`/books/${selectedBookId}${chapterId ? `/${chapterId}` : ''}`);
    } else {
      navigate('/');
    }
  };

  const handleMarkCompleted = () => {
    if (!selectedBookId) return;
    const isCurrentlyCompleted = progressMap[selectedBookId] === 'completed';
    const nextStatus: 'reading' | 'completed' = isCurrentlyCompleted ? 'reading' : 'completed';
    const updated: Record<string, 'not-started' | 'reading' | 'completed'> = { ...progressMap, [selectedBookId]: nextStatus };
    saveProgress(updated);
  };

  const handleGoHome = () => {
    setRootSubView('library');
    setSelectedBookId(null);
    setSelectedChapterId(null);
    navigate('/');
  };

  const handleGoToGlossary = () => {
    const current = currentViewRef.current;
    setPreviousView({
      path: current.path,
      bookId: current.bookId,
      bookTitle: current.bookTitle,
      chapterId: current.chapterId,
      subView: current.subView,
    });
    navigate('/glossary');
  };

  const handleReturnFromGlossary = () => {
    if (!previousView) {
      handleGoHome();
      return;
    }
    if (previousView.bookId) {
      setSelectedBookId(previousView.bookId);
    }
    if (previousView.chapterId) {
      setSelectedChapterId(previousView.chapterId);
    }
    if (previousView.subView) {
      setRootSubView(previousView.subView);
    }
    navigate(previousView.path || '/');
    setPreviousView(null);
  };

  const handleGoToTopics = (topic?: string) => {
    if (topic) {
      setSelectedTopic(topic);
      navigate(`/topics/${getTopicSlug(topic)}`);
    } else {
      navigate('/topics');
    }
  };

  const handleGoToHistory = () => {
    navigate('/history');
  };

  const handleSelectAnnotationFromTopics = (bookId: string, chapterId: string, annotationId: string) => {
    setSelectedBookId(bookId);
    setSelectedChapterId(chapterId);
    setRootSubView('reading');

    navigate(`/books/${bookId}/${chapterId}/${annotationId}`);

    if (progressMap[bookId] !== 'completed') {
      const updated: Record<string, 'not-started' | 'reading' | 'completed'> = { ...progressMap, [bookId]: 'reading' };
      saveProgress(updated);
    }
  };

  const handleGoToSearch = () => {
    navigate('/search');
  };

  const handleSearchTerm = (
    pattern: string,
    filterType: 'all' | 'fulltext' | 'annotation' | 'summary' = 'all'
  ) => {
    setSearchQuery(pattern);
    setSearchTypeFilter(filterType);
    navigate('/search');
  };

  const handleGoToAuthors = () => {
    navigate('/authors');
  };

  const handleGoToFAQ = () => {
    navigate('/faq');
  };

  const handleGoToLearn = () => {
    navigate('/learn');
  };

  const handleSelectMatchFromSearch = (
    bookId: string,
    chapterId: string,
    annotationId?: string,
    searchText?: string,
    isCritique?: boolean
  ) => {
    setSelectedBookIsCritique(Boolean(isCritique));
    setSelectedBookId(bookId);
    setSelectedChapterId(chapterId);
    setRootSubView('reading');

    const routeBase = isCritique ? '/critique' : '/books';
    const basePath = annotationId
      ? `${routeBase}/${bookId}/${chapterId}/${annotationId}`
      : `${routeBase}/${bookId}/${chapterId}`;
    const queryStr = searchText ? `?q=${encodeURIComponent(searchText)}` : '';
    navigate(`${basePath}${queryStr}`);

    if (progressMap[bookId] !== 'completed') {
      const updated: Record<string, 'not-started' | 'reading' | 'completed'> = { ...progressMap, [bookId]: 'reading' };
      saveProgress(updated);
    }
  };

  const updateA11ySettings = (newPartial: Partial<AccessibilitySettings>) => {
    setA11ySettings((prev) => ({ ...prev, ...newPartial }));
  };

  // Determine active page name for Navbar highlight
  const currentPageName =
    location.pathname.startsWith('/critique')
      ? 'critique'
      : location.pathname === '/authors'
      ? 'authors'
      : location.pathname.startsWith('/topics')
      ? 'topics'
      : location.pathname.startsWith('/history')
      ? 'history'
      : location.pathname.startsWith('/faq')
      ? 'faq'
      : location.pathname.startsWith('/learn')
      ? 'learn'
      : location.pathname.startsWith('/glossary')
      ? 'glossary'
      : location.pathname === '/search'
      ? 'search'
      : rootSubView === 'simplified' || rootSubView === 'summary'
      ? 'summary'
      : 'library';

  // Dynamic Head Metadata Calculation
  let headTitle = 'Marx Simplified - Accessible Marxist Theory Reader';
  let headDescription = 'Study classic Marxist theory books with modern translations, historical context guides, and simplified summaries.';
  const headImage = '/og/main.png';

  if (selectedBookDetail && (rootSubView === 'summary' || rootSubView === 'reading' || rootSubView === 'simplified')) {
    if (selectedChapterId && (rootSubView === 'reading' || rootSubView === 'simplified')) {
      headTitle = `${selectedBookDetail.title} - ${selectedChapterId}`;
      headDescription = `Read ${selectedBookDetail.title} with modern paragraph-by-paragraph translations and simplified notes.`;
    } else {
      headTitle = `${selectedBookDetail.title} by ${selectedBookDetail.author}`;
      headDescription = selectedBookDetail.context || headDescription;
    }
  } else if (location.pathname.startsWith('/glossary')) {
    const searchParams = new URLSearchParams(location.search);
    const termParam = searchParams.get('term');
    if (termParam) {
      headTitle = `${termParam} - Marxist Glossary Entry`;
      headDescription = `Definition and real-world day-to-day examples for ${termParam}.`;
    } else {
      headTitle = 'Marxist Theory Glossary';
      headDescription = 'Comprehensive dictionary of Marxist, socialist, anti-colonial, and political economy terminology.';
    }
  } else if (location.pathname.startsWith('/topics')) {
    const slugFromPath =
      location.pathname.startsWith('/topics/') && location.pathname !== '/topics'
        ? decodeURIComponent(location.pathname.split('/topics/')[1].split('/')[0])
        : null;
    const searchParams = new URLSearchParams(location.search);
    const topicParam = selectedTopic || searchParams.get('topic') || slugFromPath;
    if (topicParam) {
      headTitle = `${topicParam} - Theoretical Topic`;
      headDescription = `Curated reading passages and analysis on ${topicParam}.`;
    } else {
      headTitle = 'Theoretical Topics Collection';
      headDescription = 'Browse classic Marxist theory organized by core concepts and theoretical topics.';
    }
  } else if (location.pathname.startsWith('/history')) {
    const searchParams = new URLSearchParams(location.search);
    const countryParam = searchParams.get('country');
    if (countryParam) {
      headTitle = `${countryParam} - Socialist State History`;
      headDescription = `Historical analysis and socio-economic overview of ${countryParam}.`;
    } else {
      headTitle = 'Socialist State & Anti-Imperialist History';
      headDescription = 'Explore country history modules, timeline analysis, and socio-economic accomplishments of socialist states.';
    }
  } else if (location.pathname.startsWith('/faq')) {
    headTitle = 'Frequently Asked Questions - Marxist Theory and Answers';
    headDescription = 'Theory-grounded answers to common questions and anti-communist misconceptions connected directly to original Marxist texts.';
  } else if (location.pathname.startsWith('/learn')) {
    const slug = location.pathname.replace(/^\/learn\/?/, '').split('/')[0];
    const widgetMeta = LEARN_WIDGETS.find((w) => w.id === slug);
    if (widgetMeta) {
      headTitle = `${widgetMeta.label} - Learn Marxism Visually`;
      headDescription = widgetMeta.description;
    } else {
      headTitle = 'Learn Marxism Visually - Fundamentals and Interactive Charts';
      headDescription = 'Visual, beginner-friendly interactive charts explaining Marxist fundamentals like dialectical materialism with historical examples.';
    }
  }

  return (
    <div className="app-layout">
      <DocumentHead title={headTitle} description={headDescription} image={headImage} />
      <Navbar
        onGoHome={handleGoHome}
        onGoToCritique={handleGoToCritique}
        currentPage={currentPageName}
        onGoToGlossary={handleGoToGlossary}
        onGoToTopics={() => handleGoToTopics()}
        onGoToHistory={handleGoToHistory}
        onGoToFAQ={handleGoToFAQ}
        onGoToLearn={handleGoToLearn}
        onGoToSearch={handleGoToSearch}
        onGoToAuthors={handleGoToAuthors}
        theme={a11ySettings.theme}
        onThemeChange={(newTheme) => updateA11ySettings({ theme: newTheme })}
        onOpenA11y={() => setA11yOpen(true)}
      />

      {loading ? (
        <div className="app-loading-viewport">
          <Loader2 className="spinner-icon" />
          <p>Opening Simplified Archive Library...</p>
        </div>
      ) : error ? (
        <div className="app-loading-viewport">
          <AlertTriangle className="error-icon" />
          <h3>Failed to connect to archive</h3>
          <p>{error}</p>
        </div>
      ) : (
        <main className="app-main-content">
          <Routes>
            <Route
              path="/"
              element={
                rootSubView === 'library' ? (
                  <Library
                    books={books}
                    onSelectBook={handleSelectBook}
                    progressMap={progressMap}
                    topicCategories={topicCategories}
                    topicBookMap={topicBookMap}
                    bookTopicsMap={bookTopicsMap}
                  />
                ) : rootSubView === 'summary' && selectedBookDetail ? (
                  <BookSummary
                    book={selectedBookDetail}
                    onBack={handleGoHome}
                    onStartReading={handleStartReading}
                    onStartSimplifiedReading={handleStartSimplifiedReading}
                    onSelectAuthor={(authorId) => navigate(`/authors?author=${encodeURIComponent(authorId)}`)}
                  />
                ) : rootSubView === 'reading' && selectedBookDetail && selectedChapterId ? (
                  <Reader
                    book={selectedBookDetail}
                    chapterId={selectedChapterId}
                    onBackToSummary={() => setRootSubView('summary')}
                    onChapterChange={setSelectedChapterId}
                    onMarkCompleted={handleMarkCompleted}
                    isCompleted={progressMap[selectedBookId || ''] === 'completed'}
                    onOpenA11y={() => setA11yOpen(true)}
                    onSwitchToSimplified={() => setRootSubView('simplified')}
                    onSelectTopicTag={handleGoToTopics}
                  />
                ) : rootSubView === 'simplified' && selectedBookDetail ? (
                  <SimplifiedVersion
                    book={selectedBookDetail}
                    initialChapterId={selectedChapterId}
                    onBackToSummary={() => setRootSubView('summary')}
                    onSelectAnnotationInText={handleSelectAnnotationInText}
                    onSwitchToFullText={handleSwitchToFullText}
                    onOpenA11y={() => setA11yOpen(true)}
                  />
                ) : (
                  <Library
                    books={books}
                    onSelectBook={handleSelectBook}
                    progressMap={progressMap}
                    topicCategories={topicCategories}
                    topicBookMap={topicBookMap}
                    bookTopicsMap={bookTopicsMap}
                  />
                )
              }
            />

            <Route
              path="/books/*"
              element={
                rootSubView === 'summary' && selectedBookDetail ? (
                  <BookSummary
                    book={selectedBookDetail}
                    onBack={handleGoHome}
                    onStartReading={handleStartReading}
                    onStartSimplifiedReading={handleStartSimplifiedReading}
                    onSelectAuthor={(authorId) => navigate(`/authors?author=${encodeURIComponent(authorId)}`)}
                  />
                ) : rootSubView === 'reading' && selectedBookDetail && selectedChapterId ? (
                  <Reader
                    book={selectedBookDetail}
                    chapterId={selectedChapterId}
                    onBackToSummary={() => setRootSubView('summary')}
                    onChapterChange={setSelectedChapterId}
                    onMarkCompleted={handleMarkCompleted}
                    isCompleted={progressMap[selectedBookId || ''] === 'completed'}
                    onOpenA11y={() => setA11yOpen(true)}
                    onSwitchToSimplified={() => setRootSubView('simplified')}
                    onSelectTopicTag={handleGoToTopics}
                  />
                ) : rootSubView === 'simplified' && selectedBookDetail ? (
                  <SimplifiedVersion
                    book={selectedBookDetail}
                    initialChapterId={selectedChapterId}
                    onBackToSummary={() => setRootSubView('summary')}
                    onSelectAnnotationInText={handleSelectAnnotationInText}
                    onSwitchToFullText={handleSwitchToFullText}
                    onOpenA11y={() => setA11yOpen(true)}
                  />
                ) : (
                  <Library
                    books={books}
                    onSelectBook={handleSelectBook}
                    progressMap={progressMap}
                    topicCategories={topicCategories}
                    topicBookMap={topicBookMap}
                    bookTopicsMap={bookTopicsMap}
                  />
                )
              }
            />

            <Route
              path="/critique/*"
              element={
                rootSubView === 'summary' && selectedBookDetail && selectedBookIsCritique ? (
                  <BookSummary
                    book={selectedBookDetail}
                    onBack={handleGoToCritique}
                    onStartReading={handleStartReading}
                    onStartSimplifiedReading={handleStartSimplifiedReading}
                    onSelectSuggestedRead={handleSelectSuggestedRead}
                  />
                ) : rootSubView === 'reading' && selectedBookDetail && selectedBookIsCritique && selectedChapterId ? (
                  <Reader
                    book={selectedBookDetail}
                    chapterId={selectedChapterId}
                    onBackToSummary={() => setRootSubView('summary')}
                    onChapterChange={setSelectedChapterId}
                    onMarkCompleted={handleMarkCompleted}
                    isCompleted={progressMap[selectedBookId || ''] === 'completed'}
                    onOpenA11y={() => setA11yOpen(true)}
                    onSwitchToSimplified={() => setRootSubView('simplified')}
                    onSelectTopicTag={handleGoToTopics}
                  />
                ) : rootSubView === 'simplified' && selectedBookDetail && selectedBookIsCritique ? (
                  <SimplifiedVersion
                    book={selectedBookDetail}
                    initialChapterId={selectedChapterId}
                    onBackToSummary={() => setRootSubView('summary')}
                    onSelectAnnotationInText={handleSelectAnnotationInText}
                    onSwitchToFullText={handleSwitchToFullText}
                    onOpenA11y={() => setA11yOpen(true)}
                  />
                ) : (
                  <Critique
                    books={critiqueBooks}
                    onSelectBook={handleSelectCritiqueBook}
                    progressMap={progressMap}
                  />
                )
              }
            />

            <Route
              path="/authors"
              element={
                <Authors
                  books={books}
                  onSelectBook={handleSelectBook}
                  onStartReading={handleStartReading}
                  onBack={handleGoHome}
                  progressMap={progressMap}
                />
              }
            />

            <Route
              path="/topics/*"
              element={
                <Topics
                  initialTopic={selectedTopic}
                  onSelectAnnotationInReader={handleSelectAnnotationFromTopics}
                />
              }
            />

            <Route
              path="/history/*"
              element={<History onBackToLibrary={handleGoHome} />}
            />

            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:widgetSlug" element={<Learn />} />

            <Route
              path="/citations"
              element={
                <Citations
                  onSelectFaq={(faqId) => navigate(`/faq/${faqId}`)}
                  onSelectCountry={(countryId) => navigate(`/history/${countryId}`)}
                  onBack={handleGoHome}
                />
              }
            />

            <Route
              path="/faq/*"
              element={
                <FAQ
                  onSelectAnnotationInReader={handleSelectAnnotationFromTopics}
                  onSelectGlossaryTerm={(slug) => navigate(`/glossary/${slug}`)}
                  onSelectCountry={(countryId) => navigate(`/history/${countryId}`)}
                  onSelectTopic={(topicSlug) => navigate(`/topics/${topicSlug}`)}
                />
              }
            />

            <Route
              path="/glossary/*"
              element={
                <Glossary
                  onBack={previousView ? handleReturnFromGlossary : undefined}
                  previousViewLabel={
                    previousView ? (
                      previousView.subView === 'reading' || previousView.subView === 'simplified' ? (
                        `Back to Reading${previousView.bookTitle ? `: ${previousView.bookTitle}` : ''}`
                      ) : previousView.subView === 'summary' ? (
                        `Back to Summary${previousView.bookTitle ? `: ${previousView.bookTitle}` : ''}`
                      ) : (
                        `Back to Library`
                      )
                    ) : undefined
                  }
                  onSearchTerm={handleSearchTerm}
                />
              }
            />

            <Route
              path="/search"
              element={
                <Search
                  books={books}
                  critiqueBooks={critiqueBooks}
                  initialQuery={searchQuery}
                  initialTypeFilter={searchTypeFilter}
                  onSelectMatch={handleSelectMatchFromSearch}
                  onBack={handleGoHome}
                />
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {bookLoading && (
            <div className="modal-loader-overlay">
              <Loader2 className="spinner-icon" />
              <p>Loading catalog documents...</p>
            </div>
          )}
        </main>
      )}

      {!loading && !error && (
        <Footer
          onGoHome={handleGoHome}
          onGoToLearn={handleGoToLearn}
          onGoToAuthors={handleGoToAuthors}
          onGoToTopics={() => handleGoToTopics()}
          onGoToGlossary={handleGoToGlossary}
          onGoToHistory={handleGoToHistory}
          onGoToFAQ={handleGoToFAQ}
          onGoToCitations={() => navigate('/citations')}
          onGoToSearch={handleGoToSearch}
          onOpenA11y={() => setA11yOpen(true)}
        />
      )}

      <AccessibilityPanel
        isOpen={a11yOpen}
        onClose={() => setA11yOpen(false)}
        settings={a11ySettings}
        onUpdateSettings={updateA11ySettings}
      />
    </div>
  );
}

