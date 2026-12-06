import type { CountryData } from '../types';

export const sriLankaData: CountryData = {
  id: 'sri-lanka',
  name: 'Sri Lanka',
  shortName: 'Sri Lanka',
  flagEmoji: '🇱🇰',
  flagUrl: '/images/flags/sri-lanka.svg',
  coverImage: '/images/history/sri-lanka.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1948 to Present',
  capital: 'Colombo / Sri Jayawardenepura Kotte',
  keyLeaders: [
    'N.M. Perera (LSSP)',
    'Sirimavo Bandaranaike',
    'Rohana Wijeweera (JVP)',
    'Anura Kumara Dissanayake',
  ],
  governingParty: 'National People\'s Power (NPP / JVP)',
  governingIdeology: 'Democratic Socialism (Left Coalition)',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidentsoffice.gov.lk/',
  overviewText: `Sri Lanka boasts one of Asia's strongest socialist, trade-union, and welfare-state traditions (forged by plantation, port, and railway workers in the **1953 Hartal general strike**) alongside tragic decades of anti-Tamil ethnic polarization, civil war, IMF debt collapse, the **2022 Aragalaya** uprising, and the historic 2024 electoral victory of the left-wing **NPP/JVP** led by **Anura Kumara Dissanayake**.

Under British rule (1815 to 1948), London cleared central highlands for coffee, tea, and rubber plantations worked by disenfranchised South Indian Tamil estate laborers. Marxist organizers founded the **Lanka Sama Samaja Party (LSSP)** in 1935 and the Communist Party in 1943, winning universal free education, subsidized rice, and healthcare. When right-wing rulers tried to slash rice subsidies under World Bank pressure in August 1953, workers launched the historic **Hartal** general strike.

Following **Sirimavo Bandaranaike's** 1960 election (the world's first female prime minister) and 1970s plantation nationalizations, ruling elites' chauvinist Sinhala-Only policies and anti-Tamil pogroms (1983 Black July) ignited a brutal 26-year civil war with the LTTE, while the Marxist-nationalist **JVP** led suppressed 1971 and 1987 youth insurrections. After predatory foreign Eurobond borrowing triggered the 2022 sovereign debt default and the **Aragalaya** protests ousted Gotabaya Rajapaksa, Sri Lankans elected left-wing **Anura Kumara Dissanayake** in September 2024.`,

  contradictions: [
    'Severe external debt to Western Eurobond holders and IMF Extended Fund Facility austerity conditions squeeze wages, electricity tariffs, and food prices.',
    'Up-country Malaiyaha Tamil tea estate workers continue fighting for living daily wages and land rights.',
    'Legacy trauma and militarization in northern and eastern Tamil provinces require deep democratic reconciliation.',
    'Foreign port concessions (Colombo and Hambantota) reflect Sri Lanka\'s location along Indian Ocean shipping lanes.'
  ],

  quickFacts: [
    { label: '1953 Hartal General Strike', value: 'Marxist unions paralyzed Sri Lanka to defeat World Bank rice subsidy cuts [1]' },
    { label: 'World\'s First Female PM (1960)', value: 'Sirimavo Bandaranaike nationalized foreign oil, insurance, and tea estates in 1970 to 1975 [2]' },
    { label: '2022 Aragalaya Uprising', value: 'Mass protests during fuel and medicine shortages ousted President Gotabaya Rajapaksa [3]' },
    { label: '2024 Left Electoral Sweep', value: 'NPP/JVP leader Anura Kumara Dissanayake won the presidency on an anti-corruption, pro-worker platform [3]' },
  ],

  timeline: [
    {
      id: 'sri-lanka-1935-hartal-bandaranaike',
      title: '1. 1935 to 1976: Plantation Labor, 1953 Hartal, and Socialist Nationalizations',
      period: '1935 to 1976',
      categoryTag: 'policies',
      summary: 'LSSP and unions win free education and healthcare; 1953 Hartal; Sirimavo Bandaranaike nationalizes estates.',
      details: `British tea and rubber estates imported Tamil *Malaiyaha* laborers under indentured poverty. Founded in 1935, the **LSSP** and **Communist Party** built militant port, transport, and estate unions, achieving universal free education (1945) and free healthcare. When the UNP government tried to abolish subsidized rice in August 1953, workers launched the **Hartal** general strike, shutting the island down. [1]

Under **Sirimavo Bandaranaike's** United Front (1970 to 1975, including LSSP and CP ministers), Sri Lanka nationalized foreign Shell/Esso oil, banks, and British tea plantations while suppressing **Rohana Wijeweera's** 1971 **JVP** youth uprising. [2]`,
      keyFigures: ['N.M. Perera', 'Sirimavo Bandaranaike', 'Rohana Wijeweera'],
      citationIds: [1, 2],
    },
    {
      id: 'sri-lanka-1977-neoliberalism-civil-war',
      title: '2. 1977 to 2021: Neoliberal Open Economy and the 26-Year Civil War',
      period: '1977 to 2021',
      categoryTag: 'challenges',
      summary: '1977 IMF liberalization; 1983 anti-Tamil pogrom sparks 26-year LTTE war; 1987 to 1989 JVP crackdown.',
      details: `In 1977, J.R. Jayewardene opened Sri Lanka to IMF neoliberalism, garment Free Trade Zones, and privatization. Escalating state chauvinism culminated in the 1983 Black July anti-Tamil pogroms, launching a devastating 26-year war with the **LTTE** that ended in 2009 with massive Tamil civilian casualties, alongside a brutal 1987 to 1989 counterinsurgency killing tens of thousands of southern youth during the second JVP revolt. [2]`,
      keyFigures: ['J.R. Jayewardene', 'Velupillai Prabhakaran', 'Mahinda Rajapaksa'],
      citationIds: [2],
    },
    {
      id: 'sri-lanka-2022-aragalaya-npp-present',
      title: '3. 2022 to Present: Sovereign Debt Default, Aragalaya, and 2024 Left Victory',
      period: '2022 to Present',
      categoryTag: 'revolution',
      summary: '2022 fuel/food crisis sparks Aragalaya uprising; 2024 election brings NPP/JVP leader Dissanayake to power.',
      details: `Years of high-interest commercial Eurobond borrowing and 2019 corporate tax cuts triggered Sri Lanka's April 2022 sovereign debt default, plunging working families into 12-hour power cuts and fuel queues. Mass **Aragalaya** protests occupied Galle Face and stormed the presidential palace, forcing Gotabaya Rajapaksa to resign. [3]

In September and November 2024, voters rejected traditional elite parties, electing **Anura Kumara Dissanayake** and giving the left-wing **National People's Power (NPP / JVP)** coalition a two-thirds parliamentary supermajority to fight corruption and renegotiate crushing IMF terms. [3]`,
      keyFigures: ['Anura Kumara Dissanayake', 'Harini Amarasuriya'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Kumari Jayawardena, The Rise of the Labor Movement in Ceylon (1953 Hartal and Plantation Unions)',
      publisher: 'Duke University Press',
      year: '1972',
      excerpt: 'Classic Marxist history of Sri Lankan trade unions, LSSP, and anti-colonial labor struggles.',
    },
    {
      id: 2,
      label: 'Nira Wickramasinghe, Sri Lanka in the Modern Age (Bandaranaike Nationalizations and Civil War)',
      publisher: 'Oxford University Press',
      year: '2014',
      excerpt: 'Covers 1970s nationalizations, 1977 neoliberalism, JVP uprisings, and the ethnic conflict.',
    },
    {
      id: 3,
      label: 'Devaka Gunawardena and Jacobin: Sri Lanka\'s 2022 Aragalaya, IMF Debt, and 2024 NPP Victory',
      url: 'https://jacobin.com/',
      publisher: 'Jacobin',
      year: '2024',
      excerpt: 'Analyzes the 2022 uprising, Eurobond debt trap, and Anura Kumara Dissanayake\'s 2024 election.',
    },
  ],
};
