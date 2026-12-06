import type { CountryData } from '../types';

export const botswanaData: CountryData = {
  id: 'botswana',
  name: 'Botswana',
  shortName: 'Botswana',
  flagEmoji: '🇧🇼',
  flagUrl: '/images/flags/botswana.svg',
  coverImage: '/images/history/botswana.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1966 to Present',
  capital: 'Gaborone',
  keyLeaders: [
    'Seretse Khama',
    'Quett Masire',
    'Festus Mogae',
    'Duma Boko',
  ],
  governingParty: 'Umbrella for Democratic Change (UDC)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.bw/',
  overviewText: `Botswana is frequently praised by Western economists as an African capitalist success story due to its diamond revenues, yet closer class analysis reveals deep structural inequality, De Beers corporate dominance, land and cattle oligarchy, and high youth unemployment that finally ended 58 years of Botswana Democratic Party (BDP) rule in 2024.

Declared the British Bechuanaland Protectorate in 1885 to block German and Boer expansion, the territory was treated as a labor reserve supplying migrant miners to South Africa's gold mines. Upon independence in 1966 under **Seretse Khama**, Botswana inherited almost no paved roads or secondary schools, but soon uncovered vast kimberlite diamond pipes at Orapa and Jwaneng.

Rather than nationalizing the mines outright, Gaborone entered a 50-50 **Debswana** joint venture with South African-British monopoly **De Beers**, funding public schools, roads, and universal HIV/AIDS antiretroviral treatment while preserving a capitalist cattle-ranching and diamond-rent state. Decades of diamond-boom wealth concentrated at the top left Botswana with one of the world's highest inequality rates, fueling the historic 2024 defeat of the BDP.`,

  contradictions: [
    'De Beers captures immense global diamond-cutting and retail profits through Debswana while local industrial diversification and manufacturing remain weak.',
    'Wealth concentration among cattle-ranching elites and urban professionals coexists with over 25 percent unemployment and sharp rural poverty.',
    'San (Basarwa) Indigenous communities faced forced relocations from the Central Kalahari Game Reserve amid diamond exploration and tourism concessions.',
    'Over-reliance on diamond exports leaves state revenues vulnerable to synthetic diamond competition and global luxury slowdowns.'
  ],

  quickFacts: [
    { label: 'Colonial Labor Reserve', value: 'British rule taxed rural households to supply cheap migrant labor to South African mines [1]' },
    { label: 'Debswana 50-50 Venture', value: 'State co-owns major diamond mines with De Beers, funding public clinics and schools [2]' },
    { label: 'World-Leading HIV Response', value: 'Became the first African country to provide free universal antiretroviral treatment (2002) [2]' },
    { label: '2024 Political Shift', value: 'Umbrella for Democratic Change defeated the BDP after 58 uninterrupted years in power [3]' },
  ],

  timeline: [
    {
      id: 'botswana-1885-protectorate-khama',
      title: '1. 1885 to 1966: British Protectorate, Migrant Mine Labor, and Independence',
      period: '1885 to 1966',
      categoryTag: 'pre-revolution',
      summary: 'Britain treats Bechuanaland as a labor reserve for South African mines; Seretse Khama leads 1966 independence.',
      details: `Britain colonized Bechuanaland in 1885 primarily as a strategic corridor to Rhodesia and imposed hut taxes payable only in cash, forcing young Tswana men into dangerous contract labor in Johannesburg's gold mines. When **Seretse Khama** married Ruth Williams in 1948, London exiled him for years to appease apartheid South Africa. [1]

Returning to found the **Botswana Democratic Party (BDP)**, Khama led Botswana to independence in September 1966 as one of the world's poorest countries, surrounded by white-minority regimes in South Africa and Rhodesia. [1]`,
      keyFigures: ['Seretse Khama', 'Kenneth Koma (Botswana National Front)'],
      citationIds: [1],
    },
    {
      id: 'botswana-1969-debswana-diamonds-inequality',
      title: '2. 1969 to 2018: Debswana Diamonds, Public Health, and Persistent Inequality',
      period: '1969 to 2018',
      categoryTag: 'policies',
      summary: 'Debswana partnership funds schools and free HIV treatment while cattle elites and De Beers dominate wealth.',
      details: `After diamonds were discovered at Orapa (1967) and Jwaneng, Gaborone renegotiated mining royalties into the **Debswana** joint venture with **De Beers**, channeling diamond rents into paved roads, free primary schooling, and Africa's first free universal HIV/AIDS treatment program in 2002. [2]

Yet Marxist and opposition critics led by **Kenneth Koma** of the Botswana National Front (BNF) noted that BDP policy favored large cattle ranchers (whose fenced enclosures displaced San Indigenous communities) and avoided genuine industrial planning, leaving Botswana with extreme income inequality and persistent poverty. [2]`,
      keyFigures: ['Seretse Khama', 'Kenneth Koma', 'Festus Mogae'],
      citationIds: [2],
    },
    {
      id: 'botswana-2024-bdp-defeat-present',
      title: '3. 2019 to Present: Diamond Slowdown and the Historic 2024 Election',
      period: '2019 to Present',
      categoryTag: 'challenges',
      summary: 'Youth unemployment and lab-grown diamond pressure topple the BDP after 58 years in October 2024.',
      details: `As natural diamond demand softened and youth unemployment climbed past 25 percent, working-class frustration with BDP corruption and stagnation mounted. In October 2024, voters swept the opposition **Umbrella for Democratic Change (UDC)** led by **Duma Boko** into office, ending nearly six decades of single-party BDP dominance and sparking demands for living wages, industrial jobs, and fairer De Beers terms. [3]`,
      keyFigures: ['Duma Boko', 'Mokgweetsi Masisi'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Neil Parsons, Willie Henderson, and Thomas Tlou, Seretse Khama, 1921 to 1980',
      publisher: 'Macmillan',
      year: '1995',
      excerpt: 'Covers British protectorate labor extraction, Seretse Khama\'s exile, and 1966 independence.',
    },
    {
      id: 2,
      label: 'Kenneth Good, Diamonds, Dispossession and Democracy in Botswana',
      publisher: 'James Currey',
      year: '2008',
      excerpt: 'Critical political economy analysis of De Beers, cattle oligarchy, San dispossession, and inequality.',
    },
    {
      id: 3,
      label: 'ROAPE: Botswana\'s 2024 Watershed Election and Post-Diamond Transition',
      url: 'https://roape.net/',
      publisher: 'Review of African Political Economy',
      year: '2024',
      excerpt: 'Analyzes youth unemployment, diamond market shifts, and the end of 58 years of BDP rule.',
    },
  ],
};
