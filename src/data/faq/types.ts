export interface FAQAnnotationRef {
  bookId: string;
  chapterId: string;
  annotationId: string;
  bookTitle: string;
  chapterTitle: string;
  author: string;
  quote: string;
  summary: string;
  coverGradient?: string;
}

export interface FAQCountryRef {
  countryId: string;
  countryName: string;
  flagEmoji?: string;
  summary: string;
  timelinePhaseId?: string;
}

export interface FAQSourceItem {
  citationId?: string;
  title?: string;
  authorOrPublisher?: string;
  url?: string;
  note?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  category: string;
  shortAnswer: string;
  detailedAnswer: string;
  takeaways: string[];
  relatedAnnotations: FAQAnnotationRef[];
  relatedCountries?: FAQCountryRef[];
  relatedTopics?: string[];
  sources?: FAQSourceItem[];
  glossaryTerms: string[];
}

export const FAQ_CATEGORIES = [
  "All",
  "Human Nature",
  "Socialism",
  "Planned Economy",
  "The State",
  "State Capitalism",
  "Imperialism",
  "Palestine",
  "Immigration",
  "Anarchism",
  "Private Property",
  "Revolution",
  "Religion",
  "Race",
  "Women and Family",
  "USSR",
  "China",
  "Cuba",
  "Venezuela",
  "DPRK",
  "East Germany",
  "Socialist History"
] as const;
