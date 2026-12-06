import type { CountryData } from '../types';

export const fijiData: CountryData = {
  id: 'fiji',
  name: 'Fiji',
  shortName: 'Fiji',
  flagEmoji: '🇫🇯',
  flagUrl: '/images/flags/fiji.svg',
  coverImage: '/images/history/fiji.jpg',
  category: 'global-south',
  continent: 'Oceania',
  era: '1970 to Present',
  capital: 'Suva',
  keyLeaders: [
    'Apolosi R. Nawai',
    'Kamisese Mara',
    'Timoci Bavadra',
    'Mahendra Chaudhry',
    'Sitiveni Rabuka',
  ],
  governingParty: 'People\'s Alliance Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.fiji.gov.fj/',
  overviewText: `Fiji's political economy was forged by **British colonial sugar plantations**, the importation of 60,000 **Indian indentured laborers (*girmitiyas*)** alongside Fijian communal land protections used for colonial divide-and-rule, and a recurring cycle of **military coups (1987 and 2000)** that overthrew multi-ethnic labor governments.

Ceded to Britain in 1874, Fiji became a sugar enclave dominated by Australia's **Colonial Sugar Refining Company (CSR)**. To avoid disrupting Indigenous iTaukei village structures while securing cheap cane cutters, Britain imported 60,000 Indian *girmitiyas* (1879 to 1916) under brutal conditions, sparking militant 1920, 1921, and 1943 cane and public-works strikes alongside Indigenous Fijian cooperative leader **Apolosi Nawai's** *Viti Kabani*.

After independence in 1970, multi-ethnic trade unions founded the **Fiji Labour Party**, winning the 1987 election under **Timoci Bavadra**, only to be overthrown weeks later in a military coup led by Sitiveni Rabuka (repeated in 2000 against **Mahendra Chaudhry**, Fiji's first Indo-Fijian Prime Minister). Today, Fiji relies heavily on Australian/NZ tourism, bottled water exports (Fiji Water), and UN peacekeeping remittances while confronting acute climate sea-level rise.`,

  contradictions: [
    'Colonial-era racialized land and electoral divisions between iTaukei and Indo-Fijian workers were repeatedly weaponized to topple multi-ethnic Labour governments.',
    'Foreign resorts and bottled water monopolies (such as Fiji Water) extract prime coastal and aquifer resources while rural wages remain low.',
    'Sugar industry decline following EU preference loss and lease expirations hit Indo-Fijian cane farmers hard.',
    'Rising sea levels and super-cyclones force coastal Fijian villages to relocate despite minimal national carbon emissions.'
  ],

  quickFacts: [
    { label: 'Girmitiya Sugar Labor (1879 to 1916)', value: 'Britain imported 60,000 Indian indentured workers for Australian CSR sugar estates [1]' },
    { label: '1987 and 2000 Anti-Labour Coups', value: 'Military and ethno-nationalist coups ousted elected Fiji Labour Party governments [2]' },
    { label: 'Fiji Water and Resort Enclaves', value: 'Foreign tourism and water bottling firms export premium profits from local aquifers [3]' },
    { label: 'Climate Frontline State', value: 'Dozens of coastal iTaukei villages face forced relocation due to rising seas [3]' },
  ],

  timeline: [
    {
      id: 'fiji-1874-girmit-sugar-strikes',
      title: '1. 1874 to 1970: CSR Sugar Monopolies, Girmitiyas, and Multi-Ethnic Strikes',
      period: '1874 to 1970',
      categoryTag: 'pre-revolution',
      summary: 'British sugar plantations exploit Indian girmitiyas; Apolosi Nawai\'s Viti Kabani; 1959 oil workers\' strike.',
      details: `Britain turned Fiji over to Australia's **CSR** sugar monopoly, confining Indigenous iTaukei to communal villages under conservative chiefs while bringing 60,000 Indian *girmitiyas* under five-year penal contracts. Major strikes erupted in 1920, 1943, and the 1959 Suva oil-workers' general strike uniting iTaukei and Indo-Fijian workers against Shell and BP. [1]

In 1970, Fiji gained independence under conservative Ratu **Kamisese Mara**, leaving CSR-era sugar and Australian banking dominance intact. [1]`,
      keyFigures: ['Apolosi R. Nawai', 'A.D. Patel', 'Kamisese Mara'],
      citationIds: [1],
    },
    {
      id: 'fiji-1987-2000-coups-bainimarama',
      title: '2. 1987 to 2014: Anti-Labour Coups (1987, 2000) and Bainimarama\'s 2006 Takeover',
      period: '1987 to 2014',
      categoryTag: 'challenges',
      summary: '1987 and 2000 coups topple Fiji Labour Party governments; 2006 Bainimarama coup abolishes racial voting rolls.',
      details: `When the trade-union-backed **Fiji Labour Party** won the 1987 election under iTaukei physician **Timoci Bavadra** promising non-aligned nuclear-free policies and public welfare, Colonel **Sitiveni Rabuka** staged two military coups to restore ethno-nationalist elite control. The same pattern repeated in 2000 when George Speight's gunmen ousted Labour Prime Minister **Mahendra Chaudhry**. [2]

In 2006, naval commander **Frank Bainimarama** seized power in a fourth coup, abolishing communal race-based electoral rolls in the 2013 Constitution while cracking down on independent trade unions and media. [2]`,
      keyFigures: ['Timoci Bavadra', 'Mahendra Chaudhry', 'Sitiveni Rabuka', 'Frank Bainimarama'],
      citationIds: [2],
    },
    {
      id: 'fiji-2022-coalition-climate-present',
      title: '3. 2022 to Present: Coalition Return, Tourism Reliance, and Climate Survival',
      period: '2022 to Present',
      categoryTag: 'challenges',
      summary: '2022 election ends Bainimarama\'s 16-year rule; tourism recovery and climate relocation.',
      details: `In December 2022, a coalition led by **Sitiveni Rabuka** narrowly ended Bainimarama's 16-year rule. Fiji's economy remains heavily tied to Australian and New Zealand tourism, diaspora remittances, and Fiji Water exports, while Suva leads Pacific Island advocacy for climate loss-and-damage reparations as rising seas erode coastal villages. [3]`,
      keyFigures: ['Sitiveni Rabuka', 'Biman Prasad'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Brij V. Lal, Chalo Jahaji: On a Journey Through Indenture in Fiji',
      publisher: 'ANU Press',
      year: '2000',
      excerpt: 'Documents the girmitiya indentured sugar-plantation system and early Fijian labor history.',
    },
    {
      id: 2,
      label: 'Wadan Narsey and Robbie Robertson, Fiji: The 1987 and 2000 Coups Against Labour',
      publisher: 'Pluto / USP',
      year: '1998',
      excerpt: 'Analyzes the overthrow of Timoci Bavadra and Mahendra Chaudhry\'s Labour governments.',
    },
    {
      id: 3,
      label: 'Pacific Islands Forum and IMF: Fiji Tourism, Bottled Water, and Climate Relocation',
      url: 'https://www.imf.org/',
      publisher: 'IMF',
      year: '2024',
      excerpt: 'Covers Fiji\'s post-pandemic tourism reliance and coastal village climate relocation.',
    },
  ],
};
