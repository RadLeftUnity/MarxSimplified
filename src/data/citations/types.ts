export type ModularCitationCategory =
  | 'Marxist Classic'
  | 'Official / UN / Legal'
  | 'Economic and Data'
  | 'Historical Archive'
  | 'Investigative Journalism';

export interface ModularCitation {
  id: string;
  title: string;
  authorOrPublisher?: string;
  year?: string;
  url?: string;
  summary?: string;
  category: ModularCitationCategory;
}
