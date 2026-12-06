import type { CountryData } from '../types';

export const zambiaData: CountryData = {
  id: 'zambia',
  name: 'Zambia',
  shortName: 'Zambia',
  flagEmoji: '🇿🇲',
  flagUrl: '/images/flags/zambia.svg',
  coverImage: '/images/history/zambia.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1964 to Present',
  capital: 'Lusaka',
  keyLeaders: [
    'Kenneth Kaunda',
    'Simon Kapwepwe',
    'Frederick Chiluba',
    'Hakainde Hichilema',
  ],
  governingParty: 'United Party for National Development (UPND)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.sh.gov.zm/',
  overviewText: `Zambia's modern history centers on its world-class Copperbelt working class, **Kenneth Kaunda's** anti-colonial frontline solidarity, the **TAZARA Railway** built with Maoist China to bypass apartheid trade blockades, and the devastating 1990s **IMF structural adjustment** that sold off public copper mines.

Under British rule as "Northern Rhodesia," Cecil Rhodes' British South Africa Company (BSAC) and Anglo American extracted immense copper wealth using migrant African mineworkers paid starvation wages. Militant Copperbelt strikes in 1935 and 1940 forged the **United National Independence Party (UNIP)** under **Kenneth Kaunda**, winning independence in 1964.

In the 1968 to 1970 **Mulungushi Reforms**, Kaunda took 51 percent state ownership of copper mines to fund free schools and clinics, sheltered liberation movements (**ANC**, **SWAPO**, **ZAPU**, **MPLA**), and partnered with Tanzania and China to build the 1,860-kilometer **TAZARA Railway** to Dar es Salaam. When global copper prices crashed and IMF debt spiked, 1991 neoliberalism privatized the mines to foreign conglomerates, fueling modern debt and copper-royalty battles.`,

  contradictions: [
    'Transnational copper corporations (including First Quantum, Vedanta, and Glencore) extract vast copper wealth while minimizing local taxes and royalties.',
    '1990s IMF privatization dismantled ZCCM state mining welfare (schools, clinics, housing) across Copperbelt towns.',
    'Recurring sovereign debt defaults forced Lusaka into strict IMF restructuring with Western bondholders and bilateral creditors.',
    'Climate droughts severely cut Kariba Dam hydroelectric generation, causing acute power blackouts for workers and small businesses.'
  ],

  quickFacts: [
    { label: '1935 and 1940 Copperbelt Strikes', value: 'African mineworkers organized mass strikes against British colonial pass laws and wage theft [1]' },
    { label: 'Mulungushi Reforms (1968)', value: 'Kenneth Kaunda nationalized 51 percent of foreign copper mines to fund free education and health [2]' },
    { label: 'TAZARA Freedom Railway (1976)', value: 'Built with Maoist China to break landlocked Zambia\'s dependence on apartheid South African ports [2]' },
    { label: '1991 IMF Privatization', value: 'Frederick Chiluba\'s structural adjustment sold off ZCCM mines and liquidated public industries [3]' },
  ],

  timeline: [
    {
      id: 'zambia-1935-copperbelt-independence',
      title: '1. 1935 to 1964: Copperbelt Strikes and Anti-Colonial Independence',
      period: '1935 to 1964',
      categoryTag: 'pre-revolution',
      summary: 'BSAC extracts copper; 1935 and 1940 Copperbelt strikes build UNIP; 1964 independence.',
      details: `British imperialism exploited Northern Rhodesia's Copperbelt through racialized color bars and migrant compound labor. African miners struck in 1935 and 1940 despite British shootings, building strong trade unions that anchored the independence struggle. [1]

After breaking away from the settler-dominated Central African Federation, **Kenneth Kaunda** and **UNIP** won independence on October 24, 1964, forcing the British South Africa Company to surrender colonial mineral royalties minutes before midnight. [1]`,
      keyFigures: ['Kenneth Kaunda', 'Simon Kapwepwe', 'Lawrence Katilungu'],
      citationIds: [1],
    },
    {
      id: 'zambia-1968-mulungushi-tazara',
      title: '2. 1968 to 1989: Copper Nationalization, TAZARA Railway, and Frontline Solidarity',
      period: '1968 to 1989',
      categoryTag: 'successes',
      summary: 'Mulungushi Reforms create ZCCM; China builds TAZARA Railway; Zambia hosts ANC and SWAPO.',
      details: `Through the 1968 to 1970 **Mulungushi and Matero Reforms**, Kaunda acquired majority state ownership in Anglo American and Roan Selection Trust mines (forming **ZCCM**), using copper revenues to build the University of Zambia, rural clinics, and free schools. [2]

Refusing to trade through white-ruled Rhodesia and apartheid South Africa, Zambia and Tanzania partnered with **Mao Zedong's China** to construct the **TAZARA Railway** (1970 to 1975). As a Frontline State hosting the **ANC** headquarters in Lusaka, Zambia endured Rhodesian and South African bombings while 1975 copper price collapses and rising oil costs forced Lusaka into painful IMF loans. [2]`,
      keyFigures: ['Kenneth Kaunda', 'Julius Nyerere (Ally)', 'Oliver Tambo (ANC in Lusaka)'],
      citationIds: [2],
    },
    {
      id: 'zambia-1991-chiluba-imf-present',
      title: '3. 1991 to Present: IMF Privatization, Foreign Copper Cartels, and Debt Restructuring',
      period: '1991 to Present',
      categoryTag: 'challenges',
      summary: '1991 neoliberal shock sells off ZCCM mines and factories; ongoing sovereign debt and copper tax battles.',
      details: `Backed by IMF food-subsidy protests, Frederick Chiluba defeated Kaunda in 1991 and unleashed aggressive neoliberal shock therapy: closing domestic textile and auto plants, cutting public jobs, and selling ZCCM copper mines piecemeal to foreign firms under secret tax-exempt development agreements. [3]

In 2020, Zambia became Africa's first pandemic-era sovereign debt default, leading President Hakainde Hichilema into a multi-year IMF restructuring deal while workers and Copperbelt communities continue demanding fair copper taxation and reliable electricity. [3]`,
      keyFigures: ['Frederick Chiluba', 'Michael Sata', 'Hakainde Hichilema'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Miles Larmer, Mineworkers in Zambia: Labour and Political Change in Post-Colonial Africa',
      publisher: 'I.B. Tauris',
      year: '2007',
      excerpt: 'Social history of Copperbelt mineworkers from colonial strikes through IMF privatization.',
    },
    {
      id: 2,
      label: 'Jamie Monson, Africa\'s Freedom Railway: How a Chinese Development Project Changed Lives in Tanzania and Zambia',
      publisher: 'Indiana University Press',
      year: '2009',
      excerpt: 'Documents the construction of the TAZARA Railway and Frontline anti-apartheid solidarity.',
    },
    {
      id: 3,
      label: 'ROAPE: Zambia\'s Copper Privatization, Tax Avoidance, and Sovereign Debt Crisis',
      url: 'https://roape.net/',
      publisher: 'Review of African Political Economy',
      year: '2023',
      excerpt: 'Analyzes post-1991 ZCCM privatization, foreign mining tax evasion, and IMF debt restructuring.',
    },
  ],
};
