import type { CountryData } from '../types';

export const northMacedoniaData: CountryData = {
  id: 'north-macedonia',
  name: 'Republic of North Macedonia',
  shortName: 'North Macedonia',
  flagEmoji: '🇲🇰',
  flagUrl: 'https://flagcdn.com/w320/mk.png',
  category: 'global-south',
  continent: 'Europe',
  era: '1991 to Present',
  capital: 'Skopje',
  keyLeaders: ['Kiro Gligorov', 'Branko Crvenkovski', 'Nikola Gruevski', 'Zoran Zaev', 'Hristijan Mickoski'],
  governingParty: 'VMRO-DPMNE Coalition',
  governingIdeology: 'Neoliberalism and Atlanticism',
  isHistoricState: false,
  officialGovUrl: 'https://vlada.mk/?ln=en-gb',

  counterpartInfo: {
    id: 'yugoslavia',
    name: 'Socialist Federal Republic of Yugoslavia (1945-1992)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Socialist Yugoslavia (1945-1992) recognized Macedonian national identity, built Skopje\'s modern industrial base after the 1963 earthquake, and funded regional development, whereas post-1991 capitalist North Macedonia endured Greek trade blockades, IMF shock privatization, NATO-mandated constitutional changes, and severe low-wage peripheralization.',
  },

  overviewText: `The Republic of North Macedonia (originally the Republic of Macedonia) separated peacefully from the Socialist Federal Republic of Yugoslavia in September 1991. As one of the poorest republics in the former federation, it was immediately battered by the loss of Yugoslav federal solidarity funds, UN sanctions against neighboring Serbia, and a punishing Greek trade embargo over its constitutional name.

Under IMF and World Bank guidance, 1990s privatization transferred socially owned textile, metallurgical, and agricultural enterprises to domestic managers at steep discounts, triggering mass layoffs and chronic unemployment. Following the 2018 Prespa Agreement with Greece, the country changed its name to North Macedonia and joined NATO in 2020, while continuing to serve as a low-wage free-economic-zone assembly hub for Western European corporations.`,

  contradictions: [
    'IMF-mandated privatization in the 1990s liquidated major Yugoslav-era enterprises, creating structural unemployment that persisted above 20 percent for over two decades.',
    'Technological Industrial Development Zones (TIDZ) offer foreign corporations tax exemptions, free land, and state subsidies to exploit low-wage Macedonian assembly labor.',
    'Western geopolitical pressure forced the 2018 Prespa Agreement name change to secure NATO entry, while European Union accession remains stalled by Bulgarian historical vetoes.',
    'Severe urban air pollution in Skopje and Bitola, decaying public healthcare, and stagnant wages fuel continuous emigration of skilled workers and youth.'
  ],

  geopolitics: {
    imperialismDetails: 'North Macedonia joined NATO in 2020 and hosts US-backed military training facilities at Krivolak, while offering tax-exempt free-trade zones to European and North American manufacturing capital.',
    imperialismLinks: [
      {
        label: 'NATO Relations with the Republic of North Macedonia',
        url: 'https://www.nato.int/cps/en/natohq/topics_48830.htm',
        publisher: 'North Atlantic Treaty Organization',
        description: 'Official overview of North Macedonia\'s 2020 NATO accession, Prespa Agreement implementation, and defense alignment.',
      },
    ],
    allies: ['United States', 'NATO Alliance', 'European Union', 'Turkey'],
    enemies: ['Domestic Oligarchic Patronage Networks'],
    regionalBlocs: ['NATO', 'Open Balkan Initiative', 'Central European Free Trade Agreement (CEFTA)'],
  },

  quickFacts: [
    { label: '1991 Breakup and Blockade', value: 'Separated peacefully from Yugoslavia but suffered Greek embargoes and loss of federal funds [1]' },
    { label: 'Low-Wage Free Zones', value: 'Attracted foreign auto-parts suppliers through tax holidays and suppressed industrial wages [2]' },
    { label: '2018 Prespa and 2020 NATO', value: 'Renamed the state to North Macedonia under Western pressure to enter NATO in 2020 [3]' },
  ],

  timeline: [
    {
      id: 'north-macedonia-1991-2001-privatization-conflict',
      title: '1. 1991 to 2001: Independence, Embargoes, and Management-Buyout Privatization',
      period: '1991 to 2001',
      categoryTag: 'collapse-or-transition',
      summary: '1991 secession; Greek embargo and UN sanctions; 1993 privatization law; 2001 Ohrid Agreement.',
      details: `In September 1991, voters approved independence from Yugoslavia, making Macedonia the only republic to secede without a full-scale war. However, Greece imposed a 19-month economic embargo over the country's name, while UN sanctions on Serbia severed vital northern trade routes, plunging industrial output by nearly half.

The 1993 privatization law transferred socially owned factories primarily through insider management buyouts backed by IMF structural adjustment loans. Enterprises collapsed or slashed workforces, driving unemployment past 30 percent. In 2001, an armed insurgency among ethnic Albanians ended with the US- and EU-brokered Ohrid Framework Agreement. [1]`,
      keyFigures: ['Kiro Gligorov', 'Branko Crvenkovski', 'Ljubčo Georgievski'],
      citationIds: [1],
    },
    {
      id: 'north-macedonia-2006-2017-gruevski-free-zones',
      title: '2. 2006 to 2017: Free Economic Zones, Flat Taxes, and the Colorful Revolution',
      period: '2006 to 2017',
      categoryTag: 'policies',
      summary: 'VMRO-DPMNE flat tax and TIDZ subsidies; Skopje 2014 monument spending; 2016 Colorful Revolution.',
      details: `Under Prime Minister Nikola Gruevski (2006 to 2016), the government introduced a 10 percent flat tax and expanded Technological Industrial Development Zones (TIDZ) offering foreign auto-parts and electronics firms ten-year tax holidays and cash grants per worker. While foreign factories created low-wage assembly jobs, domestic workers faced strict anti-union practices and suppressed wages.

Simultaneously, the state spent hundreds of millions of euros on the nationalist "Skopje 2014" architectural project while neglecting hospitals and railways. A massive wiretapping scandal exposing state corruption sparked the 2016 Colorful Revolution protests, leading to Gruevski's ouster with Western diplomatic involvement. [2]`,
      keyFigures: ['Nikola Gruevski', 'Zoran Zaev', 'Gjorge Ivanov'],
      citationIds: [2],
    },
    {
      id: 'north-macedonia-2018-present-prespa-nato-stagnation',
      title: '3. 2018 to Present: Prespa Agreement, NATO Entry, and EU Accession Deadlock',
      period: '2018 to Present',
      categoryTag: 'challenges',
      summary: '2018 Prespa name change; 2020 NATO accession; Bulgarian EU veto and ongoing youth emigration.',
      details: `In June 2018, Prime Minister Zoran Zaev signed the Prespa Agreement with Greece, renaming the country the Republic of North Macedonia despite a non-binding referendum falling far short of the 50 percent turnout threshold. Parliament ratified the constitutional change under intense US and EU diplomatic pressure, securing North Macedonia's entry into NATO in March 2020.

Despite fulfilling Western military demands, EU membership talks remain stalled due to bilateral historical and constitutional demands imposed by Bulgaria. With inflation eroding real incomes and public infrastructure deteriorating, tens of thousands of Macedonian workers continue to leave for Western Europe and seasonal work in Croatia. [2][3]`,
      keyFigures: ['Zoran Zaev', 'Hristijan Mickoski', 'Dimitar Kovačevski'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "tauris-macedonias-post-yugoslav-transition-embargoes-privatizati"
    },
    {
      "id": 2,
      "citationId": "lefteast-neoliberalism-free-economic-zones-and-labor-precarity-i"
    },
    {
      "id": 3,
      "citationId": "centre-the-prespa-agreement-nato-expansion-and-eu-enlargement-fa"
    }
  ],
};
