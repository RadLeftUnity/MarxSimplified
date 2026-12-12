import { authorsData, type AuthorProfile } from '../data/authorsData';

export const getAuthorImageUrl = (author: string): string => {
  if (!author) return '';
  const lower = author.toLowerCase();

  if (lower.includes('marx') && lower.includes('engels')) {
    return '/images/authors/marx-engels.webp';
  }

  const match = authorsData.find((a) => {
    const aNameLower = a.name.toLowerCase();
    return lower.includes(aNameLower);
  });

  if (match) {
    return match.imageUrl;
  }

  if (lower.includes('eleanor')) return '/images/authors/eleanor-marx.jpg';
  if (lower.includes('marx')) return '/images/authors/marx.jpg';
  if (lower.includes('engels')) return '/images/authors/engels.jpg';
  if (lower.includes('lenin')) return '/images/authors/lenin.jpg';
  if (lower.includes('mao')) return '/images/authors/mao.jpg';
  if (lower.includes('kollontai')) return '/images/authors/kollontai.jpg';
  if (lower.includes('luxemburg')) return '/images/authors/luxemburg.jpg';
  if (lower.includes('zetkin')) return '/images/authors/zetkin.jpg';
  if (lower.includes('bukharin')) return '/images/authors/bukharin.jpg';
  if (lower.includes('bebel')) return '/images/authors/bebel.jpg';
  if (lower.includes('stalin')) return '/images/authors/stalin.jpg';
  if (lower.includes('guevara') || lower.includes('che')) return '/images/authors/che.jpg';
  if (lower.includes('sankara')) return '/images/authors/sankara.jpg';
  if (lower.includes('nkrumah')) return '/images/authors/nkrumah.jpg';
  if (lower.includes('kanafani')) return '/images/authors/kanafani.jpg';
  if (lower.includes("sa'b") || lower.includes('sab') || lower.includes('saab')) return '/images/authors/hasan-sab.jpg';
  if (lower.includes('trotsky')) return '/images/authors/trotsky.jpg';
  if (lower.includes('proudhon')) return '/images/authors/proudhon.jpg';
  if (lower.includes('stirner')) return '/images/authors/stirner.jpg';
  if (lower.includes('rand')) return '/images/authors/ayn-rand.jpg';
  if (lower.includes('kropotkin')) return '/images/authors/kropotkin.jpg';
  if (lower.includes('plekhanov')) return '/images/authors/plekhanov.jpg';
  if (lower.includes('smith')) return '/images/authors/adam-smith.jpg';
  if (lower.includes('mussolini')) return '/images/authors/mussolini.jpg';
  if (lower.includes('kautsky')) return '/images/authors/kautsky.jpg';
  if (lower.includes('bernstein')) return '/images/authors/bernstein.jpg';
  if (lower.includes('bakunin')) return '/images/authors/bakunin.jpg';
  if (lower.includes('ricardo')) return '/images/authors/ricardo.jpg';
  if (lower.includes('malthus')) return '/images/authors/malthus.jpg';
  if (lower.includes('locke')) return '/images/authors/locke.jpg';

  return '';
};

export const getAuthorCoverGradient = (author: string): string => {
  if (!author) return 'linear-gradient(135deg, #7a152e 0%, #4a0b1a 100%)';
  const lower = author.toLowerCase();

  const match = authorsData.find((a) => {
    const aNameLower = a.name.toLowerCase();
    return lower.includes(aNameLower);
  });

  if (match && match.coverGradient) {
    return match.coverGradient;
  }

  if (lower.includes('kollontai')) return 'linear-gradient(135deg, #a01a4e 0%, #4a0c24 100%)';
  if (lower.includes('luxemburg')) return 'linear-gradient(135deg, #9c27b0 0%, #4a148c 100%)';
  if (lower.includes('zetkin')) return 'linear-gradient(135deg, #801336 0%, #2b0010 100%)';
  if (lower.includes('bukharin')) return 'linear-gradient(135deg, #2b4c7e 0%, #10203a 100%)';
  if (lower.includes('bebel')) return 'linear-gradient(135deg, #6b2d5c 0%, #240b1f 100%)';
  if (lower.includes('engels')) return 'linear-gradient(135deg, #2b2d42 0%, #1d1a39 100%)';

  if (lower.includes('lenin')) return 'linear-gradient(135deg, #8c1c1c 0%, #3d0c0c 100%)';
  if (lower.includes('trotsky')) return 'linear-gradient(135deg, #4b1d2e 0%, #1c0910 100%)';
  if (lower.includes('mao')) return 'linear-gradient(135deg, #4e1a3b 0%, #2f0f23 100%)';
  if (lower.includes('stalin')) return 'linear-gradient(135deg, #7c1a22 0%, #30080c 100%)';
  if (lower.includes('guevara') || lower.includes('che')) return 'linear-gradient(135deg, #1b4332 0%, #081c15 100%)';
  if (lower.includes('sankara')) return 'linear-gradient(135deg, #8b1e0f 0%, #1b381e 100%)';
  if (lower.includes('nkrumah')) return 'linear-gradient(135deg, #1e3a1e 0%, #0d1e0d 100%)';
  if (lower.includes('kanafani')) return 'linear-gradient(135deg, #1f4027 0%, #0d2012 100%)';
  if (lower.includes("sa'b") || lower.includes('sab') || lower.includes('saab')) return 'linear-gradient(135deg, #1b3a4b 0%, #061a23 100%)';

  return 'linear-gradient(135deg, #7a152e 0%, #4a0b1a 100%)';
};

export const getAuthorFramework = (author: string): string => {
  if (!author) return '';
  const lower = author.toLowerCase();

  const match = authorsData.find((a) => {
    const aNameLower = a.name.toLowerCase();
    return lower.includes(aNameLower);
  });

  if (match?.framework) {
    return match.framework;
  }

  if (lower.includes('marx') || lower.includes('engels') || lower.includes('luxemburg') || lower.includes('bebel')) {
    return 'Classical Marxism';
  }
  if (lower.includes('mao')) return 'Maoism';
  if (lower.includes('lenin') || lower.includes('kollontai') || lower.includes('zetkin') || lower.includes('bukharin') || lower.includes('stalin')) {
    return 'Marxism-Leninism';
  }
  if (lower.includes('guevara') || lower.includes('che') || lower.includes('sankara') || lower.includes('nkrumah') || lower.includes('kanafani') || lower.includes("sa'b") || lower.includes('sab') || lower.includes('saab')) {
    return 'Anti-Colonial Socialism';
  }
  if (lower.includes('trotsky')) return 'Trotskyism';

  return '';
};

/**
 * Finds the matching visible AuthorProfile (excluded from hidden Critique authors)
 * for a book's author string, normalizing spacing variants like "V. I. Lenin".
 */
export const findVisibleAuthorProfile = (author: string): AuthorProfile | undefined => {
  if (!author) return undefined;
  const normalized = author.toLowerCase().replace(/v\.\s+i\./g, 'v.i.').trim();
  const visible = authorsData.filter((a) => !a.hiddenOnAuthorsPage);

  const exact = visible.find((a) => a.name.toLowerCase() === normalized);
  if (exact) return exact;

  // Match Eleanor Marx before Karl Marx so "Eleanor Marx" does not fall back to Marx.
  if (normalized.includes('eleanor')) {
    return visible.find((a) => a.id === 'eleanor-marx');
  }

  return visible.find((a) => {
    const aName = a.name.toLowerCase();
    const lastName = aName.split(' ').pop() || aName;
    return normalized.includes(aName) || normalized.includes(lastName);
  });
};
