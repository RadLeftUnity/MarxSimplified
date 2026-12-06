import type { CountryData } from '../types';

export const grenadaModernData: CountryData = {
  id: 'grenada-modern',
  name: 'Grenada (Post-1983 Modern State)',
  shortName: 'Grenada (Modern)',
  flagEmoji: '🇬🇩',
  flagUrl: '/images/flags/grenada-modern.svg',
  coverImage: '/images/history/grenada-modern.jpg',
  category: 'global-south',
  continent: 'North America',
  era: '1983 to Present',
  capital: "St. George's",
  keyLeaders: ['Herbert Blaize', 'Keith Mitchell', 'Tillman Thomas', 'Dickon Mitchell'],
  governingParty: 'National Democratic Congress (NDC)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  counterpartInfo: {
    id: 'grenada',
    name: "People's Revolutionary Government of Grenada (1979 to 1983)",
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1983 US-imposed privatization and tourism dependency with Maurice Bishop\'s 1979 to 1983 People\'s Revolutionary Government, which slashed unemployment from 49% to 14% and built Point Salines Airport.',
  },
  officialGovUrl: 'https://www.gov.gd/',
  overviewText: `Following the October 1983 US military invasion (**Operation Urgent Fury**) that overthrew the People's Revolutionary Government, Washington installed a US-backed interim administration that dismantled Grenada's socialist institutions, privatized state agro-industries, and reintegrated the island into neoliberal capitalism.

Under US Agency for International Development (USAID) supervision, Grenada's cooperative farms and public enterprises were sold off while tax holidays were granted to foreign hotel resorts and offshore service firms. Ironically, the US completed and opened the very Point Salines International Airport (later renamed Maurice Bishop International Airport in 2009) that Ronald Reagan had cited as a pretext for invasion, turning it into a hub for foreign tourism.

Today, Grenada relies heavily on high-end tourism, citizenship-by-investment schemes, and spice exports (nutmeg and cocoa), remaining vulnerable to external climate disasters, IMF debt rules, and imported food inflation.`,

  contradictions: [
    'Tourism-centered neoliberal development concentrates coastal land and profits in foreign resort chains while local service workers face seasonal low wages.',
    'Dismantling PRG-era agro-industrial cooperatives left Grenada dependent on imported food and vulnerable to global shipping and inflation shocks.',
    'Extreme climate vulnerability (such as Hurricane Ivan in 2004 and Hurricane Beryl in 2024) collides with high external debt burdens to Northern creditors.',
    'Ongoing CARICOM solidarity with Cuba contrasts with historical US security and economic influence over the Eastern Caribbean.'
  ],

  quickFacts: [
    { label: '1983 US Occupation and Privatization', value: 'USAID directed the sell-off of PRG state farms, factories, and public enterprises [1]' },
    { label: 'Maurice Bishop Airport (2009)', value: 'Point Salines Airport was officially renamed after the assassinated revolutionary leader [2]' },
    { label: 'Tourism and Spice Economy', value: 'Relies on foreign resort tourism and nutmeg/cocoa exports with high food import bills [3]' },
    { label: 'Climate and Debt Vulnerability', value: 'Hurricanes Ivan (2004) and Beryl (2024) exposed severe infrastructure and debt pressures [3]' },
  ],

  timeline: [
    {
      id: 'grenada-modern-1983-occupation-privatization',
      title: '1. 1983 to 1995: Post-Invasion Occupation and Neoliberal Dismantling',
      period: '1983 to 1995',
      categoryTag: 'collapse-or-transition',
      summary: 'US forces oversee 1984 elections; USAID restructures economy around privatization and foreign resorts.',
      details: `After US troops crushed Grenadian and Cuban defense forces in October 1983, Washington maintained a military presence and channeled tens of millions in USAID funds to dismantle the People's Revolutionary Government's economic model. State-owned agro-processing plants, fisheries, and cooperative farms were liquidated or privatized, while union protections were weakened. [1]

In 1984, US-favored conservative Herbert Blaize won elections under occupation, repealing PRG labor decrees and offering sweeping tax exemptions to foreign investors. Unemployment climbed back up after the post-revolutionary gains of 1979 to 1983. [1]`,
      keyFigures: ['Herbert Blaize', 'Nicholas Brathwaite'],
      citationIds: [1],
    },
    {
      id: 'grenada-modern-2004-hurricanes-present',
      title: '2. 2004 to Present: Climate Shocks, Debt Restructuring, and Sovereign Memory',
      period: '2004 to Present',
      categoryTag: 'challenges',
      summary: 'Hurricane Ivan and Hurricane Beryl devastate nutmeg and housing; Grenada honors Maurice Bishop while managing IMF debt.',
      details: `In 2004, Hurricane Ivan destroyed over 80 percent of Grenada's buildings and wiped out nutmeg orchards, forcing the island into repeated IMF debt restructuring. In 2009, the government officially renamed the international airport **Maurice Bishop International Airport**, recognizing the enduring popular respect for the PRG's social achievements. [2]

In 2024, Hurricane Beryl devastated Carriacou and Petite Martinique, underscoring the existential threat of climate change created by Global North industrial emissions while Grenada continues advocating for CARICOM climate reparations and debt relief. [3]`,
      keyFigures: ['Keith Mitchell', 'Tillman Thomas', 'Dickon Mitchell'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Gavin O\'Toole, Politics Latin America and the Caribbean (Post-1983 Grenada)',
      publisher: 'Routledge',
      year: '2014',
      excerpt: 'Documents post-invasion USAID structural adjustment, privatization, and tourism-led growth in Grenada.',
    },
    {
      id: 2,
      label: 'Government of Grenada: Renaming of Maurice Bishop International Airport (2009)',
      url: 'https://www.gov.gd/',
      publisher: 'Government of Grenada',
      year: '2009',
      excerpt: 'Official record of the 2009 dedication of Point Salines Airport to Maurice Bishop.',
    },
    {
      id: 3,
      label: 'Caribbean Development Bank and IMF: Grenada Climate Vulnerability and Debt Sustainability',
      url: 'https://www.imf.org/',
      publisher: 'IMF / CDB',
      year: '2024',
      excerpt: 'Analyzes hurricane reconstruction costs, tourism dependency, and external debt.',
    },
  ],
};
