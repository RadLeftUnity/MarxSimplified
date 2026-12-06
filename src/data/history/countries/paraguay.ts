import type { CountryData } from '../types';

export const paraguayData: CountryData = {
  id: 'paraguay',
  name: 'Paraguay',
  shortName: 'Paraguay',
  flagEmoji: '🇵🇾',
  flagUrl: '/images/flags/paraguay.svg',
  coverImage: '/images/history/paraguay.jpg',
  category: 'global-south',
  continent: 'South America',
  era: '1811 to Present',
  capital: 'Asunción',
  keyLeaders: [
    'José Gaspar Rodríguez de Francia',
    'Francisco Solano López',
    'Obdulio Barthe',
    'Fernando Lugo',
  ],
  governingParty: 'Colorado Party (ANR)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.paraguay.gov.py/',
  overviewText: `Paraguay's trajectory illustrates how British imperialism crushed an early autonomous, state-led development model in the 1860s **War of the Triple Alliance**, transforming the country into a peripheral agro-export enclave ruled by landed elites and the 35-year US-backed **Stroessner dictatorship**.

After independence in 1811, **José Gaspar Rodríguez de Francia** and the López governments broke with British free-trade dependency, nationalized large estates, built state iron foundries, railways, and schools, and achieved near-total literacy without foreign debt. Fearing this independent model, British finance backed Brazil, Argentina, and Uruguay in the devastating 1864 to 1870 **War of the Triple Alliance**, which killed over half of Paraguay's population and forced the sell-off of public lands to foreign corporations.

From 1954 to 1989, General **Alfredo Stroessner** ran South America's longest Cold War military dictatorship under **Operation Condor**, brutally repressing the **Paraguayan Communist Party (PCP)** and peasant leagues while handing land to regime cronies. Today, Paraguay suffers extreme land inequality driven by foreign-dominated soy plantations, even as rural campesino movements continue organizing.`,

  contradictions: [
    'Roughly two percent of landowners control over eighty percent of agricultural land, fueling violent evictions of Indigenous and campesino communities.',
    'Transnational soy and cattle agribusiness exports raw commodities tax-free while rural poverty and child malnutrition persist.',
    'Uninterrupted Colorado Party patronage since 1947 (except 2008 to 2012) shields oligarchic corruption and suppresses independent unionization.',
    'Paraguay\'s sovereign hydroelectric wealth at Itaipú and Yacyretá has historically been bound by unequal bilateral treaties.'
  ],

  quickFacts: [
    { label: 'Autonomous State Era (1814 to 1864)', value: 'Built South America\'s first state-owned ironworks and railways without British loans [1]' },
    { label: 'War of the Triple Alliance', value: '1864 to 1870 war destroyed Paraguay\'s state industry and killed over 60 percent of the population [1]' },
    { label: 'Stroessner Dictatorship (1954 to 1989)', value: 'US-backed Operation Condor regime crushed peasant leagues and jailed communists [2]' },
    { label: '2012 Curuguaty Parliamentary Coup', value: 'Land conflict massacre was used to impeach progressive President Fernando Lugo in 24 hours [3]' },
  ],

  timeline: [
    {
      id: 'paraguay-1811-autonomous-triple-alliance',
      title: '1. 1811 to 1870: Autonomous State Industry and the War of the Triple Alliance',
      period: '1811 to 1870',
      categoryTag: 'pre-revolution',
      summary: 'Francia and López build debt-free state industry; British-backed War of the Triple Alliance destroys it.',
      details: `Following independence in 1811, **José Gaspar Rodríguez de Francia** confiscated royal and church lands, promoted state farms, and sealed borders against predatory foreign merchants. Successors Carlos Antonio López and **Francisco Solano López** built South America's first state-owned telegraph, railway, and Ybycuí iron foundry without borrowing from London banks. [1]

British finance and regional oligarchies viewed autonomous Paraguay as a dangerous example. In the 1864 to 1870 **War of the Triple Alliance**, Brazil, Argentina, and Uruguay devastated the country, killing most of its male population, seizing territory, and forcing postwar regimes to sell off public lands to British and Argentine speculators. [1]`,
      keyFigures: ['José Gaspar Rodríguez de Francia', 'Francisco Solano López', 'Eliza Lynch'],
      citationIds: [1],
    },
    {
      id: 'paraguay-1928-pcp-chaco-war',
      title: '2. 1928 to 1953: Founding of the PCP, Chaco War, and 1947 Civil War',
      period: '1928 to 1953',
      categoryTag: 'revolution',
      summary: 'Founding of Paraguayan Communist Party (1928); Standard Oil vs. Royal Dutch Shell Chaco War; 1947 uprising.',
      details: `In 1928, militants founded the **Paraguayan Communist Party (PCP)** to organize yerba mate workers, tannin factory hands, and urban artisans. From 1932 to 1935, Paraguay and Bolivia were pushed into the bloody **Chaco War**, widely recognized as a proxy conflict between US Standard Oil and British-Dutch Royal Dutch Shell over suspected oil reserves. [2]

Demobilized soldiers and workers briefly sparked the 1936 Febrerista Revolution, winning labor reforms before right-wing coups restored oligarchic rule. In 1947, a civil war pitted the Colorado Party and conservative landlords against communists, Febreristas, and liberals, ending in mass exile and repression. [2]`,
      keyFigures: ['Obdulio Barthe', 'Rafael Franco'],
      citationIds: [2],
    },
    {
      id: 'paraguay-1954-stroessner-condor',
      title: '3. 1954 to 1989: The 35-Year Stroessner Dictatorship and Operation Condor',
      period: '1954 to 1989',
      categoryTag: 'challenges',
      summary: 'General Alfredo Stroessner rules 35 years with US backing, handing out stolen public lands and crushing unions.',
      details: `General **Alfredo Stroessner** seized power in 1954, ruling for 35 years as a staunch Cold War ally of Washington. His regime served as a key hub of **Operation Condor** and hosted fugitive Nazi war criminals alongside Latin American death squads. The secret police tortured and disappeared PCP organizers and members of the Christian Agrarian Leagues (Ligas Agrarias Cristianas). [2]

Stroessner distributed millions of hectares of public and Indigenous land (tierras malhabidas) to military officers, Colorado Party bosses, and foreign ranchers, laying the foundation for Paraguay's extreme land inequality. [3]`,
      keyFigures: ['Alfredo Stroessner', 'Antonio Maidana (PCP)'],
      citationIds: [2, 3],
    },
    {
      id: 'paraguay-1989-lugo-soy-oligarchy',
      title: '4. 1989 to Present: Fernando Lugo\'s 2012 Coup and Soy Monoculture Resistance',
      period: '1989 to Present',
      categoryTag: 'challenges',
      summary: '2008 election ends 61 years of Colorado rule; 2012 parliamentary coup ousts Lugo; campesinos fight soy evictions.',
      details: `After Stroessner's ouster in 1989, the Colorado Party retained power while foreign soy conglomerates (often Brazilian "brasiguayos") expanded mechanized monoculture across eastern Paraguay, spraying toxic pesticides and displacing peasant and Indigenous communities. [3]

In 2008, progressive former bishop **Fernando Lugo** won the presidency, expanding free healthcare and renegotiating Itaipú hydroelectric payments with Brazil. In June 2012, after a deadly police clash during a land occupation in Curuguaty, right-wing lawmakers impeached and removed Lugo in 24 hours in a parliamentary coup, restoring uninterrupted Colorado Party rule. [3]`,
      keyFigures: ['Fernando Lugo', 'Rubén Villalba'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Eduardo Galeano, Open Veins of Latin America (Paraguay and the Triple Alliance)',
      publisher: 'Monthly Review Press',
      year: '1971',
      excerpt: 'Analyzes nineteenth-century Paraguay\'s debt-free state development and its destruction by British-backed rivals.',
    },
    {
      id: 2,
      label: 'Nick Lambert, The Shadow of Operation Condor in Paraguay',
      publisher: 'Latin America Bureau',
      year: '2019',
      excerpt: 'Documents the Stroessner dictatorship, tierras malhabidas land grabs, and repression of the PCP.',
    },
    {
      id: 3,
      label: 'NACLA: The 2012 Parliamentary Coup in Paraguay and Soy Agribusiness',
      url: 'https://nacla.org/',
      publisher: 'NACLA',
      year: '2013',
      excerpt: 'Examines the Curuguaty massacre, Fernando Lugo\'s removal, and campesino land struggles.',
    },
  ],
};
