import type { CountryData } from '../types';

export const mauritiusData: CountryData = {
  id: 'mauritius',
  name: 'Mauritius',
  shortName: 'Mauritius',
  flagEmoji: '🇲🇺',
  flagUrl: '/images/flags/mauritius.svg',
  coverImage: '/images/history/mauritius.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1968 to Present',
  capital: 'Port Louis',
  keyLeaders: [
    'Seewoosagur Ramgoolam',
    'Anquetil and Rozemont (Labor Leaders)',
    'Paul Bérenger (MMM)',
    'Navin Ramgoolam',
  ],
  governingParty: 'Alliance du Changement (Labour and MMM)',
  governingIdeology: 'Social Democracy',
  isHistoricState: false,
  officialGovUrl: 'https://govmu.org/',
  overviewText: `Mauritius' history spans French and British sugar-plantation slavery and Indian indentured labor, militant 1930s to 1970s dock and cane-worker strikes, universal welfare-state achievements, offshore tax-haven finance, and the historic anti-colonial struggle to reclaim the **Chagos Archipelago (Diego Garcia)** from British and US military occupation.

Colonized by France (1715) and Britain (1810), Mauritius' Franco-Mauritian sugar oligarchy built vast fortunes first on enslaved Africans and Malagasies, then after 1835 abolition on over 450,000 indentured Indian laborers (*coolies*) housed in harsh estate barracks. Militant 1937 and 1943 sugar-estate strikes led by Emmanuel Anquetil and Guy Rozemont forced colonial labor reforms, paving the way for independence in 1968 under **Seewoosagur Ramgoolam**.

Before granting independence, Britain illegally detached the **Chagos Archipelago** in 1965 and forcibly deported the entire **Chagossian** population to build the giant **US military base on Diego Garcia**. Domestically, **Paul Bérenger's** Marxist-inspired **MMM** led massive 1970s dockworker strikes, winning free education, universal healthcare, and pensions while transforming Mauritius into an export-processing and offshore-finance hub, until a 2024 UK-Mauritius treaty finally recognized Mauritian sovereignty over Chagos (while leasing Diego Garcia for 99 years).`,

  contradictions: [
    'Even under the 2024 Chagos sovereignty agreement, the US-UK military base at Diego Garcia remains leased for 99 years while exiled Chagossians demand full right of return.',
    'Offshore banking and tax-treaty shopping funnel corporate profits across Africa and India through Port Louis shell companies.',
    'Rising living costs, imported food inflation, and migrant garment/construction worker exploitation strain the island\'s working class.',
    'Coastal resort privatization and climate sea-level rise threaten lagoons and artisanal fishers.'
  ],

  quickFacts: [
    { label: 'Indentured Labor Resistance', value: '1937 and 1943 sugar-estate strikes forged Mauritius\'s multi-ethnic labor movement [1]' },
    { label: '1965 Chagos Expulsion', value: 'Britain forcibly deported Chagossians to hand Diego Garcia to the US military [2]' },
    { label: 'MMM and Welfare State', value: '1970s general strikes won free secondary/university education, healthcare, and pensions [3]' },
    { label: '2024 Chagos Treaty', value: 'Following 2019 ICJ and UN rulings, Britain agreed to return Chagos sovereignty to Mauritius [2]' },
  ],

  timeline: [
    {
      id: 'mauritius-1810-sugar-indenture-strikes',
      title: '1. 1810 to 1968: Sugar Oligarchy, Indentured Labor, and Independence',
      period: '1810 to 1968',
      categoryTag: 'pre-revolution',
      summary: 'Slavery and Indian indentured labor enrich sugar barons; 1937 to 1943 strikes; 1968 independence.',
      details: `Under British rule, Franco-Mauritian sugar barons retained estate monopolies, importing hundreds of thousands of indentured workers from India after 1835. Brutal wage cuts sparked the 1937 and 1943 sugar strikes (where police killed pregnant worker Anjalay Coopen), giving rise to the Mauritius Labour Party and **Seewoosagur Ramgoolam's** push for 1968 independence. [1]

In 1965, London coerced Mauritian leaders into accepting the illegal separation of the **Chagos Archipelago**, deporting the entire Chagossian population so Washington could build the nuclear-capable **Diego Garcia** bomber base. [2]`,
      keyFigures: ['Emmanuel Anquetil', 'Anjalay Coopen', 'Seewoosagur Ramgoolam'],
      citationIds: [1, 2],
    },
    {
      id: 'mauritius-1969-mmm-welfare-epz',
      title: '2. 1969 to 1999: MMM Dock Strikes, Free Education, and Export Zones',
      period: '1969 to 1999',
      categoryTag: 'policies',
      summary: 'Paul Bérenger\'s MMM leads 1971 and 1979 strikes; state builds free schooling, clinics, and textile EPZs.',
      details: `Founded in 1969 by **Paul Bérenger** and young leftists, the **Mauritian Militant Movement (MMM)** united Creoles, Indo-Mauritians, and Sino-Mauritians in Port Louis dock and transport strikes in 1971 and 1979. Facing militant pressure, governments instituted free secondary and university education, universal healthcare, and basic pensions. [3]

Simultaneously, Mauritius built Export Processing Zones (EPZs) for textiles and later an offshore financial center, achieving middle-income status while keeping sugar oligarchs intact. [3]`,
      keyFigures: ['Paul Bérenger', 'Anerood Jugnauth'],
      citationIds: [3],
    },
    {
      id: 'mauritius-2019-icj-chagos-present',
      title: '3. 2019 to Present: ICJ Victory on Chagos and 2024 Electoral Shift',
      period: '2019 to Present',
      categoryTag: 'successes',
      summary: '2019 ICJ and UN declare British Chagos rule illegal; 2024 treaty returns sovereignty; Labour-MMM coalition wins.',
      details: `After decades of grassroots struggle led by Chagossian activist **Olivier Bancoult** and Mauritian diplomacy, the International Court of Justice (2019) and UN General Assembly overwhelmingly ruled Britain's Chagos occupation unlawful. In October 2024, London agreed to transfer sovereignty of the Chagos Archipelago to Mauritius, though retaining a 99-year lease for the US-UK Diego Garcia base. [2]

In November 2024, the opposition **Alliance du Changement** (uniting Navin Ramgoolam's Labour Party and Paul Bérenger's MMM) swept all 60 constituency seats amid cost-of-living anger. [3]`,
      keyFigures: ['Olivier Bancoult', 'Navin Ramgoolam', 'Paul Bérenger'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Marina Carter, Servants, Sirdars and Settlers: Indians in Mauritius, 1834 to 1874',
      publisher: 'Oxford University Press',
      year: '1995',
      excerpt: 'Documents indentured labor exploitation and early estate resistance in colonial Mauritius.',
    },
    {
      id: 2,
      label: 'David Vine, Island of Shame: The Secret History of the U.S. Military Base on Diego Garcia',
      publisher: 'Princeton University Press',
      year: '2009',
      excerpt: 'Exposes the 1965 to 1973 US-UK forced expulsion of Chagossians and Diego Garcia militarization.',
    },
    {
      id: 3,
      label: 'ROAPE: Mauritius\'s Welfare State, Offshore Finance, and 2024 Chagos Agreement',
      url: 'https://roape.net/',
      publisher: 'Review of African Political Economy',
      year: '2024',
      excerpt: 'Analyzes MMM labor militancy, EPZ industrialization, and the 2024 Chagos treaty.',
    },
  ],
};
