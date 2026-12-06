import type { CountryData } from '../types';

export const seychellesData: CountryData = {
  id: 'seychelles',
  name: 'Seychelles',
  shortName: 'Seychelles',
  flagEmoji: '🇸🇨',
  flagUrl: '/images/flags/seychelles.svg',
  coverImage: '/images/history/seychelles.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1976 to Present',
  capital: 'Victoria',
  keyLeaders: [
    'France-Albert René',
    'James Mancham',
    'James Michel',
    'Wavel Ramkalawan',
  ],
  governingParty: 'Linyon Demokratik Seselwa (LDS)',
  governingIdeology: 'Social Democracy',
  isHistoricState: false,
  officialGovUrl: 'https://www.egov.sc/',
  overviewText: `Seychelles stands out in Indian Ocean history for **France-Albert René's 1977 Socialist Revolution**, which overthrew a pro-Western oligarchic regime, defeated a 1981 apartheid South African mercenary invasion, and transformed the impoverished archipelago into Africa's highest human-development nation through universal free healthcare, education, and housing.

Colonized by France (1770) and Britain (1814) with enslaved African labor on coconut and cinnamon plantations, Seychelles gained independence in 1976 under conservative James Mancham, who sought to turn the islands into an offshore tax haven and playground for foreign millionaires while leaving local workers in wooden shacks without clinics. On June 5, 1977, **France-Albert René** and his **Seychelles People's United Party (SPUP/SPPF)** seized power in a virtually bloodless revolution.

René abolished colonial land hoarding, instituted free universal healthcare, dental care, and schooling, built public housing, guaranteed pensions, and backed **Indian Ocean Zone of Peace** non-alignment. In November 1981, apartheid South African mercenary **"Mad Mike" Hoare** led an armed coup attempt disguised as rugby tourists, which Seychellois soldiers (backed by Tanzanian troops) defeated at Victoria airport. After 1993 multiparty transition and 2008 IMF restructuring, Seychelles remains reliant on luxury tourism and tuna canning while defending marine sovereignty.`,

  contradictions: [
    'Extreme reliance on European and Gulf luxury tourism alongside tuna processing leaves island workers vulnerable to global travel shocks.',
    'The 2008 IMF debt restructuring forced currency flotation and subsidy cuts that strained working-class living costs.',
    'Rising coastal resort real estate prices and sea-level rise threaten local housing affordability and fisheries.',
    'Foreign leasing of outer islands and offshore financial secrecy continue generating political controversy.'
  ],

  quickFacts: [
    { label: '1977 Socialist Revolution', value: 'France-Albert René overthrew Mancham\'s oligarchy, establishing free healthcare, schooling, and pensions [1]' },
    { label: '1981 Mercenary Invasion Defeated', value: 'Seychellois and Tanzanian forces repelled apartheid South African mercenaries at Victoria airport [2]' },
    { label: 'Highest African HDI', value: 'Socialist-era public investments in health and education propelled Seychelles to top regional literacy and life expectancy [1]' },
    { label: 'Blue Economy and Tourism', value: 'Economy depends heavily on luxury tourism and Indian Ocean tuna canning [3]' },
  ],

  timeline: [
    {
      id: 'seychelles-1976-1977-socialist-revolution',
      title: '1. 1976 to 1992: The 1977 Socialist Revolution and Apartheid Mercenary Repulsion',
      period: '1976 to 1992',
      categoryTag: 'revolution',
      summary: '1977 SPUP revolution builds universal healthcare, housing, and schools; 1981 South African coup attempt defeated.',
      details: `After winning independence in 1976, Prime Minister **France-Albert René** overthrew conservative President James Mancham in June 1977, launching an egalitarian socialist transformation under the **SPPF**. The state instituted free universal healthcare and education, built thousands of public homes, guaranteed minimum wages and pensions, and established National Youth Service camps. [1]

Opposing apartheid South Africa and US-UK militarization of nearby Diego Garcia, Seychelles became a target of Pretoria. In November 1981, notorious mercenary **"Mad Mike" Hoare** flew 45 apartheid commandos into Mahé disguised as a beer-drinking rugby club; alert airport customs officers spotted hidden AK-47s, and Seychellois troops backed by **Julius Nyerere's Tanzania** defeated the coup. [2]`,
      keyFigures: ['France-Albert René', 'James Mancham', 'Julius Nyerere (Ally)'],
      citationIds: [1, 2],
    },
    {
      id: 'seychelles-1993-imf-blue-economy-present',
      title: '2. 1993 to Present: Multiparty Era, 2008 IMF Bailout, and Tourism Dependency',
      period: '1993 to Present',
      categoryTag: 'policies',
      summary: '1993 multiparty transition preserves social safety net; 2008 IMF restructuring; 2020 opposition victory.',
      details: `Following the Soviet collapse, René restored multiparty elections in 1993 while his SPPF (later United Seychelles) retained power until 2020, preserving universal healthcare and schooling. A 2008 balance-of-payments crisis forced Victoria into an IMF restructuring program that floated the rupee and cut state subsidies. [3]

In 2020, opposition coalition **LDS** led by **Wavel Ramkalawan** won the presidency amid cost-of-living and anti-corruption frustration, while Seychelles continues balancing luxury tourism, tuna fisheries, and marine conservation against climate sea-level rise. [3]`,
      keyFigures: ['France-Albert René', 'James Michel', 'Wavel Ramkalawan'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Kevin Shillington, Albert René: The Father of Modern Seychelles',
      publisher: 'University of Western Australia Press',
      year: '2014',
      excerpt: 'Biography detailing the 1977 socialist revolution, free healthcare/education, and non-alignment.',
    },
    {
      id: 2,
      label: 'Truth and Reconciliation Commission (South Africa) and UN Security Council Report on the 1981 Seychelles Mercenary Attack',
      publisher: 'UNSC / TRC',
      year: '1982',
      excerpt: 'Documents apartheid South Africa\'s 1981 "Mad Mike" Hoare mercenary invasion attempt.',
    },
    {
      id: 3,
      label: 'World Bank and IMF: Seychelles Blue Economy, 2008 Debt Restructuring, and Tourism',
      url: 'https://www.imf.org/',
      publisher: 'IMF',
      year: '2024',
      excerpt: 'Analyzes Seychelles\' human development gains, 2008 IMF program, and tourism vulnerability.',
    },
  ],
};
