import type { CountryData } from '../types';

export const congoModernData: CountryData = {
  id: 'congo-modern',
  name: 'Republic of the Congo (Post-1992)',
  shortName: 'Republic of the Congo',
  flagEmoji: '🇨🇬',
  flagUrl: '/images/flags/congo-modern.svg',
  coverImage: '/images/history/congo-modern.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1992 to Present',
  capital: 'Brazzaville',
  keyLeaders: ['Pascal Lissouba', 'Denis Sassou Nguesso', 'Anatole Collinet Makosso'],
  governingParty: 'Congolese Party of Labour (PCT, post-1992 market reform era)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  counterpartInfo: {
    id: 'congo-pr',
    name: "People's Republic of the Congo (1969 to 1992)",
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1992 oil privatization and IMF debt restructuring with the 1969 to 1992 Marxist-Leninist People\'s Republic of the Congo, which expanded public healthcare, literacy, and anti-colonial solidarity.',
  },
  officialGovUrl: 'https://www.sgg.cg/',
  overviewText: `Following the dissolution of the Soviet Union and the 1991 Sovereign National Conference, the People's Republic of the Congo abandoned Marxism-Leninism in 1992, adopting a multiparty capitalist constitution and opening state sectors to IMF structural adjustment.

In the 1990s, bitter struggles between rival political-military factions (the 1993 to 1994 and 1997 to 1999 civil wars) devastated Brazzaville and deepened oil-backed debt to French and Western creditors. French energy giant TotalEnergies (formerly Elf Aquitaine) retained dominant control over offshore crude extraction, while timber and mineral exports remained oriented toward foreign markets.

Although the **Congolese Party of Labour (PCT)** returned to power in 1997 under Denis Sassou Nguesso as a non-socialist governing party, the country faces recurring IMF bailout conditions, high youth unemployment, and stark wealth disparities between oil-connected elites and urban working neighborhoods, alongside growing infrastructure financing from China.`,

  contradictions: [
    'Offshore oil extraction controlled by French and transnational energy monopolies generates massive export revenues while basic electricity, water, and sanitation remain uneven in working-class districts.',
    'Repeated IMF and external debt-restructuring programs enforce fiscal austerity on public wages and social services.',
    'Heavy dependence on raw petroleum and timber exports leaves the national budget exposed to global oil price crashes.',
    'Deep regional and class inequalities persist between Brazzaville elites and rural agricultural communities.'
  ],

  quickFacts: [
    { label: '1992 Capitalist Transition', value: 'Dropped Marxism-Leninism after USSR collapse, adopting privatization and IMF programs [1]' },
    { label: 'Oil Enclave Economy', value: 'Petroleum accounts for over half of GDP and exports, dominated by foreign oil majors [2]' },
    { label: '1997 to 1999 Civil War', value: 'Armed factional conflict over oil rents and state power devastated Brazzaville [1]' },
    { label: 'Belt and Road Infrastructure', value: 'Chinese-financed roads, ports, and power projects counterbalance Western loan dependency [3]' },
  ],

  timeline: [
    {
      id: 'congo-modern-1992-restoration',
      title: '1. 1991 to 1999: Market Transition, Privatization, and Civil War',
      period: '1991 to 1999',
      categoryTag: 'collapse-or-transition',
      summary: '1991 National Conference ends socialist planning; 1997 war restores Denis Sassou Nguesso amid oil rivalries.',
      details: `Stripped of Soviet and socialist-bloc trade support in 1991, the Congolese state convened a Sovereign National Conference that dropped the "People's Republic" name, legalized multiparty elections, and embraced IMF structural adjustment. Pascal Lissouba won the 1992 presidency and accelerated privatization of state enterprises. [1]

Disputes over oil concessions and armed militias erupted into destructive civil wars in 1993 and 1997. Backed by Angolan troops and French oil interests, Denis Sassou Nguesso regained power in October 1997, presiding over a capitalist state centered on petroleum rents. [1]`,
      keyFigures: ['Pascal Lissouba', 'Denis Sassou Nguesso'],
      citationIds: [1],
    },
    {
      id: 'congo-modern-2000-oil-imf-present',
      title: '2. 2000 to Present: Oil Dependency, IMF Austerity, and Multipolar Infrastructure',
      period: '2000 to Present',
      categoryTag: 'challenges',
      summary: 'TotalEnergies and ENI lead oil extraction; oil price shocks trigger IMF bailouts alongside Chinese projects.',
      details: `In the 2000s and 2010s, high oil prices funded showcase construction in Brazzaville and Pointe-Noire, yet failed to diversify agriculture or domestic manufacturing. When global crude prices collapsed in 2014 to 2016, public debt surged above 100 percent of GDP, forcing Brazzaville into strict IMF Extended Credit Facility austerity agreements. [2]

At the same time, strategic partnerships with China funded the Pointe-Noire port upgrades, highways, and the Imboulou hydroelectric dam, giving the Republic of the Congo partial infrastructural leverage outside traditional French neo-colonial networks. [3]`,
      keyFigures: ['Denis Sassou Nguesso', 'Anatole Collinet Makosso'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'John F. Clark, The Failure of Democracy in the Republic of Congo',
      publisher: 'Lynne Rienner Publishers',
      year: '2008',
      excerpt: 'Analyzes the 1991 transition from Marxism-Leninism, oil politics, and the 1997 civil war.',
    },
    {
      id: 2,
      label: 'IMF Country Report: Republic of the Congo Extended Credit Facility',
      url: 'https://www.imf.org/',
      publisher: 'International Monetary Fund',
      year: '2024',
      excerpt: 'Documents oil-revenue volatility, external debt restructuring, and public spending conditions.',
    },
    {
      id: 3,
      label: 'Afrobarometer and Forum on China-Africa Cooperation (FOCAC) Reports on Congo-Brazzaville',
      publisher: 'FOCAC',
      year: '2023',
      excerpt: 'Overview of Chinese-financed transport, energy, and port infrastructure in the Republic of the Congo.',
    },
  ],
};
