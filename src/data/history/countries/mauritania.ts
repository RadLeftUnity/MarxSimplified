import type { CountryData } from '../types';

export const mauritaniaData: CountryData = {
  id: 'mauritania',
  name: 'Mauritania',
  shortName: 'Mauritania',
  flagEmoji: '🇲🇷',
  flagUrl: '/images/flags/mauritania.svg',
  coverImage: '/images/history/mauritania.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Nouakchott',
  keyLeaders: [
    'Moktar Ould Daddah',
    'Maaouya Ould Sid\'Ahmed Taya',
    'Biram Dah Abeid',
    'Mohamed Ould Ghazouani',
  ],
  governingParty: 'El Insaf (Equity Party)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.mr/',
  overviewText: `Mauritania's post-colonial political economy has been shaped by battles over **iron ore sovereignty**, exit from the **CFA franc** zone in 1973, European trawler plunder of Atlantic fisheries, and persistent class and racialized **chattel slavery** legacies targeting the *Haratin* population.

Colonized by France in the early twentieth century as a desert buffer linking Morocco to Senegal, Mauritania saw French mining consortium **MIFERMA** seize rich Zouérat iron ore deposits at independence in 1960, operating virtually as a state within a state. Following fierce 1968 Zouérat iron-miners' strikes (gunned down by the army) and left-wing **Kadihine** worker protests, President **Moktar Ould Daddah** broke with Paris in 1973 to 1974: leaving the CFA franc to launch the sovereign **ouguiya** currency and nationalizing MIFERMA into **SNIM**.

However, Mauritania's 1975 participation alongside Morocco in partitioning **Western Sahara** drained the treasury in a disastrous war against the Polisario Front, triggering a 1978 military coup and eventual withdrawal from Western Sahara in 1979. Subsequent military regimes embraced IMF structural adjustment and signed lopsided EU fishing agreements, while anti-slavery activists such as **Biram Dah Abeid** continue fighting entrenched hereditary *Haratin* servitude.`,

  contradictions: [
    'Hereditary slavery legacies and landlessness continue to oppress the Haratin and Afro-Mauritanian working classes despite formal legal abolition.',
    'European Union and foreign industrial trawlers pay modest fees to deplete Mauritania\'s rich Atlantic fisheries while local artisanal fishers struggle.',
    'Foreign energy and gold corporations (including BP\'s Greater Tortue Ahmeyim offshore gas project) extract high-value resources with limited local jobs.',
    'Frequent military coups (1978, 1984, 2005, and 2008) entrenched military-business patronage over democratic worker organizing.'
  ],

  quickFacts: [
    { label: '1968 Zouérat Miners\' Strike', value: 'Iron miners struck against French MIFERMA\'s colonial pay scale before troops opened fire [1]' },
    { label: '1973 CFA Franc Exit', value: 'Mauritania left the French CFA zone and introduced its own sovereign currency, the ouguiya [1]' },
    { label: '1974 MIFERMA Nationalization', value: 'State reclaimed French iron mines into SNIM, funding roads and Nouakchott port [1]' },
    { label: 'Anti-Slavery Struggle', value: 'Abolitionist movement IRA-Mauritania (Biram Dah Abeid) fights ongoing Haratin servitude [2]' },
  ],

  timeline: [
    {
      id: 'mauritania-1960-miferma-ouguiya',
      title: '1. 1960 to 1974: French MIFERMA Enclave, Miners\' Strikes, and Sovereign Currency',
      period: '1960 to 1974',
      categoryTag: 'revolution',
      summary: '1968 Zouérat strike sparks Kadihine left movement; Mauritania exits CFA franc (1973) and nationalizes MIFERMA (1974).',
      details: `At formal independence in 1960, French-led **MIFERMA** operated Zouérat's iron mines and the 650-kilometer railway to Nouadhibou with European managers paid vast multiples over Mauritanian miners. In May 1968, miners launched a bitter strike; troops shot eight workers, sparking the underground Marxist-Leninist **Kadihine** ("Proletarians") movement. [1]

Under growing domestic pressure, **Moktar Ould Daddah** pivoted leftward in 1973 to 1974: cancelling French defense pacts, exiting the **CFA franc** to launch the sovereign **ouguiya**, and nationalizing MIFERMA into state mining firm **SNIM**. [1]`,
      keyFigures: ['Moktar Ould Daddah'],
      citationIds: [1],
    },
    {
      id: 'mauritania-1975-sahara-war-1989',
      title: '2. 1975 to 2005: Western Sahara War, Coups, and IMF Austerity',
      period: '1975 to 2005',
      categoryTag: 'challenges',
      summary: '1975 Sahara war wrecks economy; 1978 coup; 1989 racialized expulsions; IMF and EU fishing deals.',
      details: `In 1975, Mauritania joined Morocco in partitioning Spanish Sahara, only for Polisario Front guerrillas to rout Mauritanian columns and raid the Zouérat iron railway. Army officers overthrew Ould Daddah in 1978 and signed peace with Polisario in 1979. [1]

Under Colonel **Maaouya Ould Taya** (1984 to 2005), Nouakchott adopted IMF austerity, signed lucrative fishing-access deals with European fleets, and carried out violent 1989 expulsions of tens of thousands of Black Afro-Mauritanians along the Senegal River valley. [2]`,
      keyFigures: ['Maaouya Ould Sid\'Ahmed Taya', 'Sidi Ould Cheikh Abdallahi'],
      citationIds: [1, 2],
    },
    {
      id: 'mauritania-2008-slavery-gas-present',
      title: '3. 2008 to Present: Haratin Anti-Slavery Movement and Offshore Gas Extraction',
      period: '2008 to Present',
      categoryTag: 'challenges',
      summary: 'IRA-Mauritania fights hereditary slavery; BP and Kosmos develop offshore gas; 2024 EU migration deal.',
      details: `Though Mauritania formally criminalized slavery in 2007, hereditary bondage and landlessness continue trapping *Haratin* families, prompting **Biram Dah Abeid** and **IRA-Mauritania** to wage militant abolitionist campaigns despite repeated arrests. [2]

Today, BP and Kosmos Energy are launching major offshore liquefied natural gas exports while the European Union signed a 210-million-euro border-policing pact in 2024 to turn Mauritania into an externalized migration buffer. [3]`,
      keyFigures: ['Biram Dah Abeid', 'Mohamed Ould Ghazouani'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Pierre Bonte and Francis de Chassey, MIFERMA, Kadihine, and Mauritania\'s 1973 to 1974 Nationalizations',
      publisher: 'Karthala / L\'Harmattan',
      year: '2001',
      excerpt: 'Documents the 1968 Zouérat miners\' strike, CFA exit, and SNIM nationalization.',
    },
    {
      id: 2,
      label: 'Anti-Slavery International and Human Rights Watch: Haratin Servitude and 1989 Expulsions in Mauritania',
      url: 'https://www.antislavery.org/',
      publisher: 'Anti-Slavery International',
      year: '2022',
      excerpt: 'Examines hereditary slavery, Biram Dah Abeid\'s IRA movement, and ethnic land dispossession.',
    },
    {
      id: 3,
      label: 'Statewatch and EuroMed Rights: EU Migration Deal and Offshore Gas in Mauritania',
      url: 'https://www.statewatch.org/',
      publisher: 'Statewatch',
      year: '2024',
      excerpt: 'Analyzes the 2024 EU-Mauritania border externalization pact and Atlantic fishing/gas politics.',
    },
  ],
};
