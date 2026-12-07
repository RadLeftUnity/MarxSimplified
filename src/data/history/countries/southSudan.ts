import type { CountryData } from '../types';

export const southSudanData: CountryData = {
  id: 'south-sudan',
  name: 'South Sudan',
  shortName: 'South Sudan',
  flagEmoji: '🇸🇸',
  flagUrl: '/images/flags/south-sudan.svg',
  coverImage: '/images/history/south-sudan.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '2011 to Present',
  capital: 'Juba',
  keyLeaders: [
    'John Garang',
    'Salva Kiir',
    'Riek Machar',
  ],
  governingParty: 'SPLM (Transitional Government of National Unity)',
  governingIdeology: 'Capitalism (Rentier State)',
  isHistoricState: false,
  officialGovUrl: 'https://presidency.gov.ss/',
  overviewText: `South Sudan became the world's newest state in July 2011 after decades of anti-marginalization war led by **John Garang's SPLM/A**, yet elite battles over petroleum rents, colonial-era underdevelopment, and foreign oil dependency plunged the young nation into devastating civil war in 2013.

Under British rule, London enforced the **"Southern Policy" (Closed District Ordinance)**, isolating southern Sudan from northern infrastructure and education while governing through indirect traditional chiefs. After Sudan's 1956 independence, northern military elites monopolized state power and later Chevron oil discoveries in Bentiu and Upper Nile, sparking two long civil wars (1955 to 1972 and 1983 to 2005).

Armed and diplomatically backed in the 1980s by **Mengistu's socialist Ethiopia**, **John Garang** initially fought not for secession, but for a united, secular **"New Sudan"** redistributing wealth to all marginalized regions. Following Garang's death in a 2005 helicopter crash and the 2011 independence referendum, SPLM generals split over oil patronage in December 2013, unleashing a war that killed roughly 400,000 people and left South Sudan reliant on foreign food aid and pipelines running through war-torn Sudan.`,

  contradictions: [
    'Oil accounts for over 90 percent of state revenue, yet export pipelines pass through war-ravaged Sudan, frequently halting exports and starving public salaries.',
    'SPLM military elites captured petroleum rents through patronage networks while rural clinics, paved roads, and schools remain severely underdeveloped.',
    'Sudan\'s post-2023 civil war ruptured the Dar Blend oil pipeline and sent hundreds of thousands of refugees into South Sudan.',
    'Repeated delays to national elections and severe climate flooding across the Sudd wetlands worsen food insecurity.'
  ],

  geopolitics: {
    imperialismDetails: 'British colonialism sealed southern Sudan under the 1930 Closed District Ordinance, withholding schools and roads until independence. Since 2011, reliance on export pipelines through Sudan, predatory commodity-backed loans from Western traders and Dubai-based financiers, and elite patronage over oil rents have trapped workers in austerity.',
    allies: ['Mengistu Socialist Ethiopia (1983 to 1991 SPLM Backing)', 'East African Community (EAC)'],
    enemies: ['United Kingdom (Historic Closed District Policy)', 'United States (Historic Chevron Concessions and Sanctions)', 'Dubai Oil-Backed Debt Lenders', 'Transnational Commodity Traders'],
    regionalBlocs: ['African Union (AU)', 'East African Community (EAC)', 'IGAD'],
  },

  quickFacts: [
    { label: 'John Garang\'s "New Sudan"', value: 'SPLM/A founder originally fought for a united, secular, anti-sectarian Sudan before his 2005 death [1]' },
    { label: '2011 Independence', value: '98.8 percent voted for secession under the 2005 Comprehensive Peace Agreement [1]' },
    { label: '2013 to 2018 Civil War', value: 'Elite split between Salva Kiir and Riek Machar over oil and state power killed ~400,000 [2]' },
    { label: 'Extreme Oil Dependency', value: 'Petroleum supplies over 90 percent of government revenue via pipelines to Port Sudan [3]' },
  ],

  timeline: [
    {
      id: 'south-sudan-1930-closed-district-garang',
      title: '1. 1930 to 2005: Colonial Neglect and the SPLM Liberation Struggle',
      period: '1930 to 2005',
      categoryTag: 'pre-revolution',
      summary: 'British Closed District isolation; 1955 to 1972 Anyanya war; John Garang forms SPLM/A (1983).',
      details: `British administrators sealed off southern Sudan under the 1930 Southern Policy, leaving the region with almost no paved roads, factories, or secondary schools at Sudan's 1956 independence. Two brutal civil wars erupted against Khartoum's centralization and attempts to impose Islamic law and extract newly discovered southern oil. [1]

In 1983, **John Garang** founded the **Sudan People's Liberation Movement/Army (SPLM/A)** with backing from revolutionary Ethiopia, advocating a secular, progressive **"New Sudan"** uniting oppressed peoples across north and south. The 2005 Comprehensive Peace Agreement ended the war, though Garang died in a helicopter crash just months later. [1]`,
      keyFigures: ['John Garang', 'Joseph Lagu'],
      citationIds: [1],
    },
    {
      id: 'south-sudan-2011-independence-civil-war',
      title: '2. 2011 to 2018: Independence, Oil Rents, and the 2013 Civil War',
      period: '2011 to 2018',
      categoryTag: 'challenges',
      summary: '2011 independence; 2013 Kiir-Machar split triggers ethnicized civil war killing 400,000.',
      details: `South Sudan declared independence on July 9, 2011, inheriting 75 percent of former Sudan's oil wells but zero domestic refineries and total reliance on Khartoum's pipelines to Port Sudan. Rather than investing oil billions in agriculture and roads, rival military-political factions around President **Salva Kiir** and Vice President **Riek Machar** fought over state patronage. [2]

In December 2013, fighting broke out in Juba and spread rapidly across Upper Nile, Jonglei, and Unity states, killing an estimated 400,000 people and displacing over four million before a fragile 2018 peace deal. [2]`,
      keyFigures: ['Salva Kiir', 'Riek Machar'],
      citationIds: [2],
    },
    {
      id: 'south-sudan-2018-pipeline-crisis-present',
      title: '3. 2018 to Present: Pipeline Ruptures, Climate Flooding, and Delayed Transition',
      period: '2018 to Present',
      categoryTag: 'challenges',
      summary: 'Sudan\'s 2023 war halts oil exports; hyperinflation and unpaid civil servant salaries.',
      details: `Since the 2018 peace agreement, elections have been repeatedly postponed while oil-backed loans from foreign commodity traders mortgaged future barrels at steep discounts. When war erupted in neighboring Sudan in April 2023, ruptures along the vital export pipeline cut off most of Juba's foreign currency, leaving teachers and soldiers unpaid for months amid severe Nile flooding and inflation. [3]`,
      keyFigures: ['Salva Kiir', 'Riek Machar'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "currey-douglas-h-johnson-the-root-causes-of-sudans-civil-wars-jo"
    },
    {
      "id": 2,
      "citationId": "press-clemence-pinaud-war-and-genocide-in-south-sudan"
    },
    {
      "id": 3,
      "citationId": "icg-international-crisis-group-somalilands-2024-elections-and-la",
      "excerpt": "Documents how Sudan's war disrupted South Sudan's oil revenues and delayed elections."
    }
  ],
};
