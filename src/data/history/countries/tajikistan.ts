import type { CountryData } from '../types';

export const tajikistanData: CountryData = {
  id: 'tajikistan',
  name: 'Tajikistan',
  shortName: 'Tajikistan',
  flagEmoji: '🇹🇯',
  flagUrl: '/images/flags/tajikistan.svg',
  coverImage: '/images/history/tajikistan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1991 to Present',
  capital: 'Dushanbe',
  keyLeaders: [
    'Emomali Rahmon',
    'Rahmon Nabiyev',
  ],
  governingParty: 'People\'s Democratic Party of Tajikistan (PDPT)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.president.tj/',
  counterpartInfo: {
    id: 'ussr',
    name: 'Soviet Union (1922 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1991 civil war, aluminum/cotton privatization, and mass labor migration with the Tajik SSR (1929 to 1991), which built the Nurek hydroelectric dam, TALCO aluminum plant, and universal schooling.',
  },
  overviewText: `Tajikistan suffered the deadliest post-Soviet collapse in Central Asia, plunging from the **Tajik SSR** directly into a brutal **1992 to 1997 civil war** that shattered public infrastructure and turned the country into a remittance-dependent economy where over a million workers labor abroad in Russia.

Inside the **Soviet Union**, Tajikistan industrialized around the giant Nurek hydroelectric dam, the **TALCO** aluminum smelter, and irrigated Vakhsh cotton valleys, lifting literacy from near zero to universal levels; in March 1991, 96.2 percent of Tajik voters backed keeping the USSR intact. Following sudden Soviet dissolution in late 1991, regional, Islamist, and democratic-nationalist factions clashed against old-guard elites, killing tens of thousands and displacing over a million before a 1997 UN-brokered peace left **Emomali Rahmon** in power.

Since 1997, Rahmon's family-centered ruling bloc has controlled **TALCO** aluminum revenues, cotton financing, and the mega **Rogun Dam** project while banning opposition parties and relying on migrant worker remittances (often 35 to 50 percent of GDP) and Chinese loans.`,

  contradictions: [
    'Lack of domestic industrial jobs forces roughly a third of working-age Tajiks to migrate to Russia for low-wage construction and service labor.',
    'TALCO aluminum revenues and major toll roads are routed through offshore-linked elite holdings while rural schools and clinics suffer severe underfunding.',
    'Banning opposition parties and tight state controls suppress independent labor organizing and protests (including in Gorno-Badakhshan).',
    'High external debt to Chinese lenders and climate glacier melt in the Pamir mountains threaten long-term water and fiscal stability.'
  ],

  quickFacts: [
    { label: '1991 USSR Referendum', value: '96.2 percent of Tajik voters supported preserving the Soviet Union in March 1991 [1]' },
    { label: '1992 to 1997 Civil War', value: 'Post-Soviet collapse triggered a five-year war killing 50,000 to 100,000 civilians [2]' },
    { label: 'Extreme Remittance Reliance', value: 'Migrant worker remittances from Russia regularly reach 35 to 50 percent of Tajikistan\'s GDP [3]' },
    { label: 'Rogun Dam and TALCO', value: 'Giant state-backed hydropower project aims to anchor energy exports amid elite patronage [3]' },
  ],

  timeline: [
    {
      id: 'tajikistan-1991-civil-war',
      title: '1. 1991 to 1997: Soviet Collapse and the Tajik Civil War',
      period: '1991 to 1997',
      categoryTag: 'collapse-or-transition',
      summary: '96.2% vote to preserve USSR (1991); post-Soviet fracture unleashes 1992 to 1997 civil war.',
      details: `After 96.2 percent of Tajik voters backed preserving the Soviet Union in March 1991, abrupt Soviet dissolution cut off Moscow budget subsidies that had funded nearly half of Dushanbe's public spending. Rival regional coalitions clashed in Dushanbe and Qurghonteppa by May 1992, escalating into a devastating five-year war that killed 50,000 to 100,000 people and devastated collective farms and factories until the June 1997 Peace Accord. [1][2]`,
      keyFigures: ['Rahmon Nabiyev', 'Emomali Rahmon'],
      citationIds: [1, 2],
    },
    {
      id: 'tajikistan-1998-rahmon-remittances-present',
      title: '2. 1998 to Present: Elite Patronage, Rogun Dam, and Migrant Remittances',
      period: '1998 to Present',
      categoryTag: 'challenges',
      summary: 'Emomali Rahmon consolidates family patronage over TALCO and banking while millions migrate to Russia.',
      details: `Following the 1997 peace, **Emomali Rahmon** consolidated authoritarian control, banning the Islamic Renaissance Party in 2015 and suppressing autonomous dissent in the Pamir region (GBAO). With domestic industry hollowed out, Tajikistan became the world's most remittance-dependent nation, relying on over a million Tajik workers in Russia who face rising xenophobia and police raids. [2][3]

Dushanbe is channeling scarce budgets and foreign loans into completing the massive Soviet-initiated **Rogun Dam** hydroelectric project while Chinese firms hold major stakes in Tajik gold mining and road infrastructure. [3]`,
      keyFigures: ['Emomali Rahmon', 'Rustam Emomali'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Kirill Nourzhanov and Christian Bleuer, Tajikistan: A Political and Social History',
      publisher: 'ANU Press',
      year: '2013',
      excerpt: 'Covers the Tajik SSR, 1991 Soviet collapse, and the 1992 to 1997 civil war.',
    },
    {
      id: 2,
      label: 'John Heathershaw, Post-Conflict Tajikistan: The Politics of Peacebuilding and the Emergence of Legitimate Order',
      publisher: 'Routledge',
      year: '2009',
      excerpt: 'Analyzes elite consolidation, TALCO, and post-war state patronage.',
    },
    {
      id: 3,
      label: 'World Bank and Eurasianet: Tajikistan Remittances, Rogun Dam, and Labor Migration',
      url: 'https://eurasianet.org/',
      publisher: 'Eurasianet',
      year: '2024',
      excerpt: 'Documents migrant worker reliance in Russia, GBAO repression, and Chinese mining investments.',
    },
  ],
};
