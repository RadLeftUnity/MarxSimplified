import type { CountryData } from '../types';

export const togoData: CountryData = {
  id: 'togo',
  name: 'Togo',
  shortName: 'Togo',
  flagEmoji: '🇹🇬',
  flagUrl: '/images/flags/togo.svg',
  coverImage: '/images/history/togo.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Lomé',
  keyLeaders: [
    'Sylvanus Olympio',
    'Gnassingbé Eyadéma',
    'Faure Gnassingbé',
  ],
  governingParty: 'Union for the Republic (UNIR)',
  governingIdeology: 'Capitalism (Dynastic Republic)',
  isHistoricState: false,
  officialGovUrl: 'https://www.republicoftogo.com/',
  overviewText: `Togo is an emblematic case of French **Françafrique** neo-colonialism: in January 1963, founding President **Sylvanus Olympio** was assassinated in sub-Saharan Africa's first post-independence military coup just days before signing a decree to pull Togo out of the French **CFA franc** zone and establish a sovereign central bank.

Colonized by Germany as "Togoland" in 1884 (and partitioned between France and Britain after World War I), Togo saw **Sylvanus Olympio** lead the country to independence in 1960 while refusing to keep French military bases or subordinate Togo's currency to Paris. On January 13, 1963, demobilized French colonial army veterans led by **Étienne Gnassingbé Eyadéma** (with documented French military advisor presence) murdered Olympio outside the US embassy in Lomé.

Eyadéma seized the presidency outright in 1967 and ruled until his death in 2005, when the army immediately installed his son **Faure Gnassingbé**, crushing mass pro-democracy protests. Today, Togo remains inside the CFA franc zone while foreign logistics and phosphate firms dominate Lomé's deepwater port and rural communities endure poverty.`,

  contradictions: [
    'Nearly sixty years of uninterrupted Gnassingbé family rule rely on security repression and 2024 constitutional changes eliminating presidential elections.',
    'Membership in the West African CFA franc zone preserves French-pegged monetary constraints first imposed after Olympio\'s 1963 murder.',
    'Phosphate mining (SNPT) and Lomé\'s deepwater container port generate vast transit profits while rural northern regions face poverty.',
    'Repeated crackdowns on student, union, and citizen protests suppress working-class political organizing.'
  ],

  quickFacts: [
    { label: '1963 Olympio Assassination', value: 'Africa\'s first post-independence coup killed Sylvanus Olympio days before he planned to exit the CFA franc [1]' },
    { label: 'Gnassingbé Dynasty (1967 to Present)', value: 'Gnassingbé Eyadéma ruled 38 years, followed by his son Faure Gnassingbé since 2005 [2]' },
    { label: 'Phosphate and Port Enclave', value: 'Lomé port and Kpémé phosphate mines anchor foreign export transit across West Africa [2]' },
    { label: '2024 Constitutional Overhaul', value: 'Parliamentary rewrite abolished direct presidential elections, extending Faure Gnassingbé\'s rule [3]' },
  ],

  timeline: [
    {
      id: 'togo-1884-olympio-1963-coup',
      title: '1. 1884 to 1963: Colonial Partition, Sylvanus Olympio, and the 1963 Coup',
      period: '1884 to 1963',
      categoryTag: 'pre-revolution',
      summary: 'German and French colonial rule; 1960 independence; 1963 assassination of Olympio over CFA franc exit.',
      details: `Following German colonial rule (1884 to 1914) and League of Nations partition between Britain and France, **Sylvanus Olympio** led French Togoland to independence in April 1960. Balancing national budgets without French subsidies, Olympio refused French defense treaties and prepared in early 1963 to issue a sovereign Togolese currency independent of the **CFA franc**. [1]

On January 13, 1963, Sergeant **Gnassingbé Eyadéma** and former French colonial soldiers stormed the presidential residence and shot Olympio dead at the gates of the US Embassy, halting Togo's monetary break with Paris. [1]`,
      keyFigures: ['Sylvanus Olympio', 'Gnassingbé Eyadéma'],
      citationIds: [1],
    },
    {
      id: 'togo-1967-eyadema-dynasty-2005',
      title: '2. 1967 to 2017: Eyadéma Dictatorship, 2005 Succession, and Mass Protests',
      period: '1967 to 2017',
      categoryTag: 'challenges',
      summary: 'Eyadéma rules 38 years with French support; army installs son Faure Gnassingbé in 2005, killing hundreds.',
      details: `Seizing total power in 1967, **Gnassingbé Eyadéma** banned opposition parties, briefly nationalized the French COTOMIB phosphate company in 1974 to fund state patronage before returning to strict IMF structural adjustment in the 1980s, and violently crushed 1990s student-worker pro-democracy strikes. [2]

When Eyadéma died in 2005, the military swiftly installed his son **Faure Gnassingbé**, shooting hundreds of protesters in Lomé. In 2017 to 2018, hundreds of thousands marched demanding term limits and an end to the dynasty. [2]`,
      keyFigures: ['Gnassingbé Eyadéma', 'Faure Gnassingbé', 'Gilchrist Olympio'],
      citationIds: [2],
    },
    {
      id: 'togo-2024-constitution-present',
      title: '3. 2018 to Present: Lomé Port Hub and the 2024 Constitutional Rewrite',
      period: '2018 to Present',
      categoryTag: 'challenges',
      summary: 'Lomé port expands under MSC/Bolloré; 2024 constitutional change abolishes direct presidential elections.',
      details: `Leveraging Lomé's deepwater container port (run by Mediterranean Shipping Company and global logistics firms), Togo positioned itself as a regional transit corridor for Sahel trade. Yet rural poverty and youth unemployment remain widespread. [3]

In 2024, ruling **UNIR** lawmakers passed a new constitution abolishing direct presidential elections in favor of a parliamentary system that lets **Faure Gnassingbé** remain head of government indefinitely, sparking renewed domestic and diaspora opposition. [3]`,
      keyFigures: ['Faure Gnassingbé', 'Brigitte Adjamagbo-Johnson'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Fanny Pigeaud and Ndongo Samba Sylla, Africa\'s Last Colonial Currency: The CFA Franc Story (Sylvanus Olympio 1963)',
      publisher: 'Pluto Press',
      year: '2021',
      excerpt: 'Documents Sylvanus Olympio\'s plan to exit the CFA franc and his January 1963 assassination.',
    },
    {
      id: 2,
      label: 'Comi Toulabor, Le Togo sous Eyadéma',
      publisher: 'Karthala',
      year: '1986',
      excerpt: 'Political economy of Eyadéma\'s Françafrique regime, phosphate revenues, and state repression.',
    },
    {
      id: 3,
      label: 'Africanews and Amnesty International: Togo\'s 2024 Constitutional Overhaul',
      url: 'https://www.amnesty.org/',
      publisher: 'Amnesty International',
      year: '2024',
      excerpt: 'Covers the 2024 abolition of direct presidential elections and restrictions on assembly in Togo.',
    },
  ],
};
