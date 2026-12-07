import type { CountryData } from '../types';

export const moldovaData: CountryData = {
  id: 'moldova',
  name: 'Republic of Moldova',
  shortName: 'Moldova',
  flagEmoji: '🇲🇩',
  flagUrl: 'https://flagcdn.com/w320/md.png',
  category: 'global-south',
  continent: 'Europe',
  era: '1991 - Present',
  capital: 'Chișinău',
  keyLeaders: ['Mircea Snegur', 'Vladimir Voronin', 'Vladimir Plahotniuc', 'Igor Dodon', 'Maia Sandu'],
  governingParty: 'Party of Action and Solidarity (PAS)',
  governingIdeology: 'Neoliberalism',
  isHistoricState: false,
  officialGovUrl: 'https://gov.md/en',

  counterpartInfo: {
    id: 'ussr',
    name: 'Union of Soviet Socialist Republics (1940-1991)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'As the Moldavian SSR (1940-1991), the republic achieved near-universal literacy, mechanized agro-industry, and electrification, whereas post-1991 capitalist restoration triggered territorial partition, IMF structural adjustment, oligarchic plunder, and Europe\'s steepest poverty.',
  },

  overviewText: `The post-1991 trajectory of the Republic of Moldova illustrates the devastating impact of peripheral capitalist restoration on a small post-Soviet economy. Following the dissolution of the USSR, nationalist mobilization and the 1992 Transnistria War severed the industrialized left bank of the Dniester River from Chișinău's control, leaving the rest of the republic stripped of heavy industry and energy infrastructure.

Under IMF and World Bank structural adjustment programs in the 1990s, collective farms were broken into fragmented peasant plots, agricultural subsidies were slashed, and state assets were privatized into the hands of competing oligarchic clans. The systemic corruption of the pro-EU oligarchic coalition culminated in the 2014 "theft of the century," in which $1 billion (roughly 12 percent of Moldova's GDP) was looted from three major banks and converted into public debt. With domestic industry hollowed out, Moldova became heavily reliant on remittances from hundreds of thousands of migrant workers abroad while navigating deepening IMF conditionality and geopolitical pressure under President Maia Sandu.`,

  contradictions: [
    'The 1992 Transnistria conflict permanently separated the industrialized left bank and power generation facilities from Chișinău, leaving Moldova structurally dependent on external energy.',
    'IMF-backed decollectivization and privatization destroyed mechanized Soviet agro-industry, trapping rural smallholders in poverty and forcing mass labor migration.',
    'Oligarchic capture of state institutions, exemplified by the 2014 $1 billion banking fraud, socialized private financial losses onto the working population through austerity and inflation.',
    'EU Association Agreement liberalization and geopolitical alignment under Maia Sandu have coincided with severe energy price shocks, opposition bans, and constitutional neutrality tensions.',
  ],

  geopolitics: {
    imperialismDetails: 'Moldova is a peripheral European state subjected to IMF structural adjustment, European Union market liberalization, and intense geopolitical contestation between Western institutions and Russia over its constitutional neutrality and the Transnistria settlement.',
    imperialismLinks: [
      {
        label: 'IMF Extended Credit and Extended Fund Facility for Moldova',
        url: 'https://www.imf.org/en/Countries/MDA',
        publisher: 'International Monetary Fund',
        description: 'Documentation of IMF loan programs, fiscal conditionality, and energy tariff liberalization in Moldova.',
      },
    ],
    allies: ['Romania', 'European Union', 'United States'],
    enemies: ['Domestic Oligarchic Networks'],
    regionalBlocs: ['EU Candidate Status', 'GUAM', 'Commonwealth of Independent States (suspended participation)'],
  },

  quickFacts: [
    { label: '1992 Transnistria Partition', value: 'Armed conflict severed the industrialized left bank, dividing Moldova\'s energy and industrial base [1]' },
    { label: '2014 Billion-Dollar Bank Fraud', value: 'Oligarchs looted $1 billion (12 percent of GDP) from three banks, shifting debt onto the public [2]' },
    { label: 'Remittance-Dependent Periphery', value: 'Over one-third of the working-age population works abroad due to domestic deindustrialization [3]' },
  ],

  timeline: [
    {
      id: 'moldova-1991-war-structural-adjustment',
      title: '1. 1991-2000: Transnistria War and IMF Structural Adjustment',
      period: '1991 - 2000',
      categoryTag: 'collapse-or-transition',
      summary: '1992 Transnistria conflict; IMF shock therapy; agricultural decollectivization; hyperinflation.',
      details: `Following independence in August 1991, rising nationalist tensions over language and potential union with Romania erupted into the 1992 Transnistria War, leaving the industrialized region east of the Dniester River outside Chișinău's authority.

Throughout the 1990s, Moldovan governments implemented IMF and World Bank structural adjustment programs, liberalizing prices, privatizing state enterprises, and breaking up collective farms. GDP fell by more than 60 percent over the decade, plunging the majority of the population below the poverty line. [1]`,
      keyPolicies: ['IMF Structural Adjustment', 'National Land Program decollectivization', 'Price liberalization'],
      keyFigures: ['Mircea Snegur'],
      citationIds: [1],
    },
    {
      id: 'moldova-2001-2019-voronin-oligarchs',
      title: '2. 2001-2019: Communist Interlude, Oligarchic Capture, and the 2014 Bank Theft',
      period: '2001 - 2019',
      categoryTag: 'challenges',
      summary: '2001 PCRM electoral victory; 2009 pro-EU coalition; 2014 $1 billion banking fraud under Plahotniuc.',
      details: `In 2001, voter backlash against 1990s impoverishment brought the Party of Communists of the Republic of Moldova (PCRM) under Vladimir Voronin to power, stabilizing pensions and basic state functions within a capitalist framework.

After 2009, a Western-backed "Alliance for European Integration" took office and signed the 2014 EU Association Agreement. Under oligarch Vladimir Plahotniuc's behind-the-scenes control, $1 billion was siphoned from three Moldovan banks in 2014, a loss converted into public debt repaid by citizens through higher taxes and utility tariffs. [2]`,
      keyPolicies: ['2014 EU Association Agreement', 'Bank bailout debt socialization', 'Remittance-driven consumption'],
      keyFigures: ['Vladimir Voronin', 'Vladimir Plahotniuc', 'Igor Dodon'],
      citationIds: [2],
    },
    {
      id: 'moldova-present-sandu-imf-crisis',
      title: '3. Present: Energy Shocks, IMF Conditionality, and EU Accession Drive',
      period: 'Present',
      categoryTag: 'policies',
      summary: 'Maia Sandu PAS government; soaring gas and electricity tariffs; opposition bans; mass emigration.',
      details: `Under President Maia Sandu and the Party of Action and Solidarity (PAS), Moldova has accelerated alignment with Brussels and secured EU candidate status while deepening reliance on IMF and European loans.

Concurrently, working-class families have endured acute inflation and multi-fold increases in natural gas and electricity tariffs, alongside government bans on opposition parties and media outlets, as hundreds of thousands of Moldovans continue to rely on migrant labor abroad to survive. [2][3]`,
      keyPolicies: ['EU Accession Negotiations', 'Energy tariff liberalization', 'IMF Extended Fund Facility'],
      keyFigures: ['Maia Sandu'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "europe-imf-structural-adjustment-and-the-impoverishment-of-post"
    },
    {
      "id": 2,
      "citationId": "review-state-capture-and-the-billion-dollar-bank-fraud-in-moldov"
    },
    {
      "id": 3,
      "citationId": "archive-labor-migration-remittances-and-peripheral-dependency-in"
    }
  ],
};
