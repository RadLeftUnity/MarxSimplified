import type { CountryData } from '../types';

export const portugalData: CountryData = {
  id: 'portugal',
  name: 'Portugal',
  shortName: 'Portugal',
  flagEmoji: '🇵🇹',
  flagUrl: '/images/flags/portugal.svg',
  coverImage: '/images/history/portugal.jpg',
  category: 'global-north',
  continent: 'Europe',
  era: '1974 to Present',
  capital: 'Lisbon',
  keyLeaders: [
    'Bento Gonçalves (PCP)',
    'Álvaro Cunhal',
    'Otelo Saraiva de Carvalho',
    'Mário Soares',
    'António Costa',
  ],
  governingParty: 'Democratic Alliance (AD)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.portugal.gov.pt/',
  overviewText: `Portugal holds an unforgettable place in twentieth-century working-class history through the **1974 Carnation Revolution**, which overthrew Europe's longest fascist dictatorship (**Salazar's Estado Novo**), ended bloody colonial wars in **Angola, Mozambique, and Guinea-Bissau**, and launched a dramatic 1974 to 1975 revolutionary wave of factory occupations, bank nationalizations, and Alentejo land reform.

Under António de Oliveira Salazar's fascist **Estado Novo** (1932 to 1974), PIDE secret police tortured **Portuguese Communist Party (PCP)** militants in the Tarrafal concentration camp while conscripting hundreds of thousands of Portuguese workers to fight losing colonial wars in Africa. On April 25, 1974, radicalized junior officers of the **Armed Forces Movement (MFA)** toppled the regime as Lisbon workers flooded the streets placing carnations in soldiers' rifles.

During the **PREC (Ongoing Revolutionary Process)** of 1974 to 1975, led by workers' commissions, the **PCP** under **Álvaro Cunhal**, and farmworkers in Alentejo, Portugal nationalized major banks, steelworks, and latifundio estates, enshrining a commitment to *"transition to socialism"* in the **1976 Constitution**. Backed by CIA, West German, and Socialist International funding, conservative forces halted the revolution in November 1975, entering the **EEC (1986)** and imposing harsh **2011 Troika** privatization and austerity.`,

  contradictions: [
    'Speculative foreign real estate investment, Golden Visas, and Airbnb tourism have priced working-class Lisboetas and Porto residents out of housing.',
    'Membership in the Eurozone and 2011 to 2014 Troika bailout privatizations stripped public control over energy (EDP), postal services (CTT), and infrastructure.',
    'Low wages relative to Western European living costs drive heavy youth emigration abroad.',
    'Portugal remains a founding NATO member despite strong domestic communist and peace-movement traditions.'
  ],

  quickFacts: [
    { label: 'Estado Novo Fascism (1932 to 1974)', value: 'Salazar\'s PIDE secret police jailed PCP militants in Tarrafal and waged African colonial wars [1]' },
    { label: '1974 Carnation Revolution', value: 'MFA officers and mass workers\' strikes toppled fascism and freed Angola, Mozambique, and Guinea-Bissau [2]' },
    { label: '1974 to 1975 PREC Nationalizations', value: 'Workers occupied Alentejo estates and nationalized 60 percent of the economy, including all banks [2]' },
    { label: '2011 Troika Austerity', value: 'EU/ECB/IMF bailout slashed pensions and privatized public utilities before 2015 left Geringonça coalition [3]' },
  ],

  timeline: [
    {
      id: 'portugal-1932-salazar-colonial-wars',
      title: '1. 1932 to 1973: Estado Novo Fascism and African Colonial Wars',
      period: '1932 to 1973',
      categoryTag: 'pre-revolution',
      summary: 'Salazar\'s PIDE crushes PCP and unions; 1961 to 1974 colonial wars in Angola, Mozambique, and Guinea-Bissau.',
      details: `Establishing the corporate-fascist **Estado Novo** in 1932, **António de Oliveira Salazar** outlawed strikes and independent unions while protecting giant family monopolies (CUF, Champalimaud, Espírito Santo). The underground **Portuguese Communist Party (PCP)** led by **Bento Gonçalves** (killed in Tarrafal camp) and **Álvaro Cunhal** organized clandestine resistance in factories and Alentejo fields. [1]

From 1961 to 1974, Lisbon spent nearly half its budget fighting liberation wars against **PAIGC**, **FRELIMO**, and **MPLA** in Africa, radicalizing conscripted soldiers and young officers. [1]`,
      keyFigures: ['António de Oliveira Salazar', 'Bento Gonçalves', 'Álvaro Cunhal'],
      citationIds: [1],
    },
    {
      id: 'portugal-1974-carnation-revolution-prec',
      title: '2. 1974 to 1976: The Carnation Revolution and Workers\' Control',
      period: '1974 to 1976',
      categoryTag: 'revolution',
      summary: 'April 25, 1974 revolution ends fascism and colonialism; PREC nationalizes banks and Alentejo latifundios.',
      details: `On April 25, 1974, the **MFA** overthrew Marcelo Caetano's fascist regime, immediately freeing political prisoners and recognizing independence for Guinea-Bissau, Mozambique, Angola, Cabo Verde, and São Tomé. Across Portugal, workers seized factories, founded neighborhood housing commissions, and **landless Alentejo farmworkers occupied over a million hectares of aristocratic estates** as collective farms. [2]

After defeating a right-wing Spinola coup in March 1975, the revolutionary government nationalized domestic banks, insurance, railways, and steel. Alarmed by "another Cuba in NATO," Washington and Bonn poured millions into Mário Soares' Socialist Party and right-wing networks, culminating in the November 25, 1975 counter-coup that halted revolutionary dual power while leaving social gains in the **1976 Constitution**. [2]`,
      keyFigures: ['Álvaro Cunhal', 'Otelo Saraiva de Carvalho', 'Vasco Gonçalves'],
      citationIds: [2],
    },
    {
      id: 'portugal-1986-eec-troika-housing-present',
      title: '3. 1986 to Present: Eurozone Privatization, 2011 Troika, and the Housing Crisis',
      period: '1986 to Present',
      categoryTag: 'challenges',
      summary: '1986 EEC entry reverses land reform; 2011 Troika austerity; 2015 to 2021 Geringonça; acute housing crisis.',
      details: `Joining the **EEC** in 1986, successive governments amended the 1976 Constitution to remove its socialist clause and privatized nationalized banks and industries. During the 2011 Eurozone crisis, the **EU-ECB-IMF Troika** imposed harsh wage cuts, pension freezes, and utility sell-offs (EDP, REN, CTT). [3]

From 2015 to 2021, a historic parliamentary agreement (*Geringonça*) between the Socialist Party, the **PCP**, and the **Left Bloc** reversed Troika wage cuts and expanded free school textbooks and public transit passes, yet speculative foreign Golden Visas and tourism short-term rentals have fueled a severe working-class housing crisis in Lisbon and Porto. [3]`,
      keyFigures: ['Mário Soares', 'António Costa', 'Jerónimo de Sousa'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Kenneth Maxwell, The Making of Portuguese Democracy (Estado Novo and Colonial Wars)',
      publisher: 'Cambridge University Press',
      year: '1995',
      excerpt: 'Covers Salazar\'s dictatorship, PIDE repression, and the African colonial wars.',
    },
    {
      id: 2,
      label: 'Raquel Varela, A People\'s History of the Portuguese Revolution (1974 to 1975 PREC)',
      publisher: 'Pluto Press',
      year: '2019',
      excerpt: 'Marxist people\'s history of factory commissions, Alentejo land occupations, and the November 1975 halt.',
    },
    {
      id: 3,
      label: 'New Left Review and Jacobin: Portugal\'s Troika Austerity, Geringonça, and Housing Crisis',
      url: 'https://jacobin.com/',
      publisher: 'Jacobin / NLR',
      year: '2024',
      excerpt: 'Analyzes Eurozone privatization, the 2015 left parliamentary pact, and housing speculation.',
    },
  ],
};
