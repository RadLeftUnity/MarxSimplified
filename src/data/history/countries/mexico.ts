import type { CountryData } from '../types';

export const mexicoData: CountryData = {
  id: 'mexico',
  name: 'Mexico',
  shortName: 'Mexico',
  flagEmoji: '🇲🇽',
  flagUrl: '/images/flags/mexico.svg',
  coverImage: '/images/history/mexico.jpg',
  category: 'global-south',
  continent: 'North America',
  era: '1810 to Present',
  capital: 'Mexico City',
  keyLeaders: [
    'Emiliano Zapata',
    'Pancho Villa',
    'Lázaro Cárdenas',
    'Subcomandante Marcos (EZLN)',
    'Andrés Manuel López Obrador',
    'Claudia Sheinbaum',
  ],
  governingParty: 'MORENA (National Regeneration Movement)',
  governingIdeology: 'Social Democracy (Fourth Transformation)',
  isHistoricState: false,
  officialGovUrl: 'https://www.gob.mx/',
  overviewText: `Mexico's history is shaped by the **1910 Mexican Revolution** (one of the twentieth century's first great agrarian and anti-imperialist upheavals), the 1938 nationalization of foreign oil by **Lázaro Cárdenas**, the 1994 **Zapatista (EZLN)** Indigenous uprising against NAFTA, and the contemporary **Fourth Transformation (4T)** under MORENA.

After US imperialism annexed half of Mexico's territory in 1848, the 1876 to 1911 Porfirio Díaz dictatorship handed railroads, mines, and oilfields to US and British capital while enclosing peasant villages into giant haciendas. In 1910, peasant armies led by **Emiliano Zapata** (*"Tierra y Libertad"*) and **Pancho Villa** shattered the Díaz regime, forcing the radical **1917 Constitution** that recognized communal *ejido* land, the eight-hour workday, and national subsoil ownership.

In 1938, President **Lázaro Cárdenas** expropriated US and British oil companies to create **PEMEX**, expanded *ejido* land reform, and hosted anti-fascist exiles. Decades later, 1994 **NAFTA** privatizations dismantled *ejidos* and sparked the Zapatista revolt in Chiapas. Since 2018, **MORENA** (led by AMLO and **Claudia Sheinbaum**) has raised minimum wages, restored public energy sovereignty, and expanded universal pensions while navigating US trade and border pressure.`,

  contradictions: [
    'Economic integration under USMCA (formerly NAFTA) locks Mexican maquiladora assembly workers into low-wage supply chains serving US transnational corporations.',
    'Neoliberal privatizations of the 1980s to 2010s handed telecommunications, railways, and mining concessions to billionaires and foreign firms.',
    'US arms trafficking and Prohibition-style drug war policies fuel severe cartel violence across working-class and rural communities.',
    'Indigenous communities in Chiapas and Oaxaca continue defending communal territory and autonomy against mega-infrastructure and extractive projects.'
  ],

  quickFacts: [
    { label: '1910 Mexican Revolution', value: 'Emiliano Zapata and Pancho Villa\'s peasant armies won the 1917 Constitution and ejido land reform [1]' },
    { label: '1938 Oil Expropriation', value: 'Lázaro Cárdenas nationalized US and British oil monopolies, founding PEMEX [2]' },
    { label: '1994 Zapatista Uprising', value: 'EZLN Indigenous rebels rose in Chiapas on the day NAFTA took effect [3]' },
    { label: 'MORENA Fourth Transformation', value: 'Doubled the real minimum wage, nationalized lithium, and lifted millions out of poverty since 2018 [4]' },
  ],

  timeline: [
    {
      id: 'mexico-1910-revolution-1917-constitution',
      title: '1. 1910 to 1920: The Mexican Revolution, Zapata, and the 1917 Constitution',
      period: '1910 to 1920',
      categoryTag: 'revolution',
      summary: 'Peasant armies of Zapata and Villa overthrow Porfirio Díaz, winning Article 27 subsoil rights and Article 123 labor protections.',
      details: `Under dictator Porfirio Díaz, foreign corporations controlled Mexican mines, railways, and oil while peasants lost communal lands to haciendas. In 1910, armed revolution erupted nationwide. In Morelos, **Emiliano Zapata's** Liberation Army of the South seized estates under the Plan de Ayala (*"Land and Freedom"*), while **Pancho Villa's** Division of the North defeated federal armies. [1]

Although bourgeois constitutionalists sidelined Zapata and Villa, mass pressure compelled the **1917 Constitution** to enshrine Article 27 (national ownership of land and subsoil minerals plus communal *ejido* restoration) and Article 123 (the eight-hour day, right to strike, and minimum wage). In 1919, internationalists founded the **Mexican Communist Party (PCM)**, later joined by artists Frida Kahlo and Diego Rivera. [1]`,
      keyFigures: ['Emiliano Zapata', 'Pancho Villa', 'Ricardo Flores Magón', 'Frida Kahlo'],
      citationIds: [1],
    },
    {
      id: 'mexico-1934-cardenas-pemex',
      title: '2. 1934 to 1940: Lázaro Cárdenas, Ejido Reform, and the 1938 Oil Nationalization',
      period: '1934 to 1940',
      categoryTag: 'successes',
      summary: 'Cárdenas redistributes 18 million hectares to communal ejidos and expropriates US and British oil companies (PEMEX).',
      details: `President **Lázaro Cárdenas** fulfilled key pledges of the revolution, distributing 18 million hectares of land to communal peasant *ejidos*, supporting railway nationalization, and backing the Confederation of Mexican Workers (CTM). [2]

When US and British oil giants defied a Mexican Supreme Court wage ruling in March 1938, Cárdenas issued the historic **Oil Expropriation Decree**, reclaiming all foreign oil fields and creating the state oil company **PEMEX**. Ordinary Mexicans donated jewelry, livestock, and savings at the Palace of Fine Arts to pay the compensation fund, turning March 18 into a lasting symbol of anti-imperialist sovereignty. [2]`,
      keyFigures: ['Lázaro Cárdenas', 'Vicente Lombardo Toledano'],
      citationIds: [2],
    },
    {
      id: 'mexico-1968-tlatelolco-nafta-ezln',
      title: '3. 1968 to 2017: Tlatelolco Massacre, Neoliberal NAFTA, and the 1994 Zapatista Revolt',
      period: '1968 to 2017',
      categoryTag: 'challenges',
      summary: '1968 student massacre; 1980s IMF privatizations and 1994 NAFTA spark EZLN Zapatista uprising.',
      details: `As the ruling PRI grew increasingly conservative and authoritarian, troops massacred hundreds of striking students in Mexico City's **Tlatelolco** square in October 1968. Following the 1982 debt crisis, technocratic PRI governments reversed Article 27 *ejido* protections, privatized over a thousand public enterprises (including Telmex and state banks), and signed **NAFTA** with the US and Canada. [3]

On January 1, 1994, the day NAFTA took effect, the Indigenous **Zapatista Army of National Liberation (EZLN)** rose up in Chiapas, establishing autonomous self-governing municipalities with community clinics and schools while resisting US-subsidized corn dumping that ruined millions of small Mexican farmers. [3]`,
      keyFigures: ['Subcomandante Marcos', 'Cuauhtémoc Cárdenas'],
      citationIds: [3],
    },
    {
      id: 'mexico-2018-morena-4t-present',
      title: '4. 2018 to Present: MORENA, Fourth Transformation, and Claudia Sheinbaum',
      period: '2018 to Present',
      categoryTag: 'policies',
      summary: 'AMLO and Claudia Sheinbaum double real minimum wages, nationalize lithium, and rebuild PEMEX and public pensions.',
      details: `In 2018, **Andrés Manuel López Obrador (AMLO)** and the left-nationalist **MORENA** party won a landslide victory, launching the **Fourth Transformation (4T)** against neoliberalism. His administration more than doubled the real minimum wage, abolished outsourcing abuses, universalized senior pensions, nationalized **lithium** reserves, and invested heavily in PEMEX, CFE public electricity, and southern rail infrastructure, lifting millions out of poverty. [4]

In 2024, scientist **Claudia Sheinbaum** won a historic mandate as Mexico's first woman president, expanding public programs and judicial reform while defending Mexican sovereignty against US tariff threats and border coercion. [4]`,
      keyFigures: ['Andrés Manuel López Obrador', 'Claudia Sheinbaum'],
      citationIds: [4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'John Womack Jr., Zapata and the Mexican Revolution',
      publisher: 'Vintage Books',
      year: '1968',
      excerpt: 'Classic history of Emiliano Zapata\'s agrarian revolution and the Plan de Ayala.',
    },
    {
      id: 2,
      label: 'Lorenzo Meyer, Mexico and the United States in the Oil Controversy, 1917 to 1942',
      publisher: 'University of Texas Press',
      year: '1977',
      excerpt: 'Documents the 1938 oil expropriation under Lázaro Cárdenas and imperialist retaliation.',
    },
    {
      id: 3,
      label: 'Laura Carlsen, Under NAFTA, Mexico Suffered, and the United States Felt Its Pain',
      publisher: 'Center for International Policy / NACLA',
      year: '2013',
      excerpt: 'Analyzes NAFTA\'s destruction of Mexican smallholder farming and the 1994 Zapatista uprising.',
    },
    {
      id: 4,
      label: 'CEPR: Wage Gains, Poverty Reduction, and Energy Sovereignty Under MORENA (2018 to 2024)',
      url: 'https://cepr.net/',
      publisher: 'Center for Economic and Policy Research',
      year: '2024',
      excerpt: 'Reviews minimum wage increases, social programs, and public enterprise policy in Mexico.',
    },
  ],
};
