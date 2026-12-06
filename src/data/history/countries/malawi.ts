import type { CountryData } from '../types';

export const malawiData: CountryData = {
  id: 'malawi',
  name: 'Malawi',
  shortName: 'Malawi',
  flagEmoji: '🇲🇼',
  flagUrl: '/images/flags/malawi.svg',
  coverImage: '/images/history/malawi.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1964 to Present',
  capital: 'Lilongwe',
  keyLeaders: [
    'John Chilembwe',
    'Masauko Chipembere',
    'Hastings Kamuzu Banda',
    'Lazarus Chakwera',
  ],
  governingParty: 'Malawi Congress Party (MCP)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.malawi.gov.mw/',
  overviewText: `Malawi's history features one of Southern Africa's earliest anti-colonial rebellions (**John Chilembwe's 1915 Uprising** against British plantation forced labor (*thangata*)), followed by thirty years of Western-backed dictatorship under **Hastings Kamuzu Banda**, who notoriously allied with apartheid South Africa and Portuguese Mozambique while turning Malawi into a low-wage tobacco estate economy.

Colonized as British Nyasaland in 1891, Malawian peasants were forced onto European tea and tobacco estates under the brutal *thangata* labor-tenancy system or exported as migrant miners to Rhodesia and South Africa. In January 1915, Baptist educator **John Chilembwe** led an armed uprising against colonial war conscription and plantation abuse, inspiring later independence leaders.

When independence arrived in 1964, **Hastings Kamuzu Banda** swiftly purged socialist-leaning cabinet ministers (such as Masauko Chipembere and Kanyama Chiume) in the 1964 Cabinet Crisis, declared himself Life President, jailed leftists, and maintained diplomatic ties with apartheid Pretoria. Since 1994, multiparty Malawi has remained trapped in IMF structural adjustment, tobacco export dependency, and climate cyclones.`,

  contradictions: [
    'Global tobacco cartels extract leaf from Malawian tenant farmers and child laborers at depressed auction prices while controlling international cigarette profits.',
    'Repeated IMF currency devaluations and agricultural subsidy cuts spike fertilizer and maize prices for smallholder families.',
    'Extreme climate cyclones (such as Cyclone Freddy in 2023) devastate southern farms and roads despite negligible domestic emissions.',
    'High external debt service drains public budgets needed for rural clinics, clean water, and secondary schools.'
  ],

  quickFacts: [
    { label: '1915 Chilembwe Uprising', value: 'John Chilembwe led an armed revolt against British thangata forced labor and WWI conscription [1]' },
    { label: '1964 Cabinet Crisis', value: 'Kamuzu Banda purged anti-imperialist ministers who opposed ties with apartheid South Africa [2]' },
    { label: 'Apartheid Alignment', value: 'Banda\'s Malawi was the only independent African state to maintain formal ties with apartheid Pretoria [2]' },
    { label: 'Tobacco Estate Dependency', value: 'Tobacco accounts for roughly half of export earnings, enriching foreign leaf buyers [3]' },
  ],

  timeline: [
    {
      id: 'malawi-1891-thangata-chilembwe',
      title: '1. 1891 to 1963: British Nyasaland, Thangata Labor, and the 1915 Chilembwe Uprising',
      period: '1891 to 1963',
      categoryTag: 'pre-revolution',
      summary: 'European tea and tobacco estates impose thangata; John Chilembwe leads 1915 revolt; 1959 anti-federation strikes.',
      details: `Under British rule in Nyasaland, Scottish and British planters seized Shire Highlands land, forcing local tenants to work unpaid weeks under the *thangata* system. In January 1915, **John Chilembwe** led an armed insurrection attacking the notorious A.L. Bruce plantation and protesting African conscription into Britain's World War I campaign against German East Africa before being killed by colonial troops. [1]

In the 1950s, mass boycotts and strikes organized by the Nyasaland African Congress broke the white-settler Central African Federation, forcing Britain to concede independence in July 1964. [1]`,
      keyFigures: ['John Chilembwe', 'Masauko Chipembere', 'Dunduzu Chisiza'],
      citationIds: [1],
    },
    {
      id: 'malawi-1964-banda-apartheid-alliance',
      title: '2. 1964 to 1993: Kamuzu Banda\'s Dictatorship and Apartheid Alignment',
      period: '1964 to 1993',
      categoryTag: 'challenges',
      summary: '1964 Cabinet Crisis purges leftists; Banda allies with apartheid South Africa and builds Press Holdings monopoly.',
      details: `Just weeks after independence in 1964, Prime Minister **Hastings Kamuzu Banda** clashed with progressive cabinet ministers over his refusal to recognize Maoist China, his defense of colonial civil-service pay, and his friendliness toward Portuguese Mozambique and apartheid South Africa. Banda forced Chipembere, Chiume, and **Attati Mpakati** (who later founded the socialist LESOMA movement in exile and was assassinated in 1983) to flee. [2]

Backed by Washington and London as an anti-communist ally, Banda built a personal estate monopoly (Press Holdings), supplied cheap labor to South African mines, and jailed thousands until 1992 to 1993 general strikes forced multiparty elections. [2]`,
      keyFigures: ['Hastings Kamuzu Banda', 'Masauko Chipembere', 'Attati Mpakati'],
      citationIds: [2],
    },
    {
      id: 'malawi-1994-imf-tobacco-present',
      title: '3. 1994 to Present: IMF Structural Adjustment, Tobacco Cartels, and Climate Shocks',
      period: '1994 to Present',
      categoryTag: 'challenges',
      summary: '1990s IMF privatization abolishes ADMARC protections; 2023 Cyclone Freddy and currency devaluations.',
      details: `Following 1994 elections, IMF and World Bank conditions dismantled state agricultural marketing boards (ADMARC) and privatized public enterprises. When Bingu wa Mutharika defied IMF advice in 2005 with public fertilizer subsidies that temporarily ended famine, Western donors later pressed for subsidy cuts and kwacha devaluations. [3]

Today, foreign tobacco leaf buyers keep smallholder prices low while severe climate disasters such as 2023 Cyclone Freddy and acute foreign-exchange shortages drive high food inflation for Malawian workers. [3]`,
      keyFigures: ['Bingu wa Mutharika', 'Joyce Banda', 'Lazarus Chakwera'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'George Shepperson and Thomas Price, Independent African: John Chilembwe and the Origins of the 1915 Nyasaland Native Rising',
      publisher: 'Edinburgh University Press',
      year: '1958',
      excerpt: 'Classic historical study of John Chilembwe\'s 1915 anti-colonial rebellion against thangata.',
    },
    {
      id: 2,
      label: 'Joey Power, Political Culture and Nationalism in Malawi (1964 Cabinet Crisis and Banda Dictatorship)',
      publisher: 'University of Rochester Press',
      year: '2010',
      excerpt: 'Documents the 1964 Cabinet Crisis, LESOMA socialist exile opposition, and Banda\'s apartheid ties.',
    },
    {
      id: 3,
      label: 'ROAPE: Malawi\'s Fertilizer Subsidies, IMF Conditionality, and Tobacco Dependency',
      url: 'https://roape.net/',
      publisher: 'Review of African Political Economy',
      year: '2024',
      excerpt: 'Analyzes IMF structural adjustment, tobacco tenant exploitation, and climate shocks.',
    },
  ],
};
