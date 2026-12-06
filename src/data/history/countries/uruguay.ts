import type { CountryData } from '../types';

export const uruguayData: CountryData = {
  id: 'uruguay',
  name: 'Uruguay',
  shortName: 'Uruguay',
  flagEmoji: '🇺🇾',
  flagUrl: '/images/flags/uruguay.svg',
  coverImage: '/images/history/uruguay.jpg',
  category: 'global-south',
  continent: 'South America',
  era: '1828 to Present',
  capital: 'Montevideo',
  keyLeaders: [
    'José Gervasio Artigas',
    'Rodney Arismendi',
    'Raúl Sendic',
    'Tabaré Vázquez',
    'José "Pepe" Mujica',
  ],
  governingParty: 'Broad Front (Frente Amplio)',
  governingIdeology: 'Social Democracy',
  isHistoricState: false,
  officialGovUrl: 'https://www.gub.uy/',
  overviewText: `Uruguay's history combines early radical anti-colonial land reform under **José Gervasio Artigas**, a strong twentieth-century welfare state and unified labor movement (**PIT-CNT**), fierce resistance against the 1973 to 1985 **Operation Condor** dictatorship, and progressive **Broad Front (Frente Amplio)** governance.

During the 1810s independence struggle, **José Gervasio Artigas** issued the 1815 Agrarian Regulation redistributing royalist estates to Indigenous, Afro-Uruguayan, and landless rural poor before Portuguese and Buenos Aires elites defeated him. In the early twentieth century, President José Batlle y Ordóñez built state monopolies in electricity, insurance, and banking alongside the eight-hour workday.

In 1920, workers founded the **Communist Party of Uruguay (PCU)**, later led by Marxist theorist **Rodney Arismendi**. When economic crisis hit in the 1960s, the **Tupamaros (MLN-T)** urban guerrillas and unified unions confronted state repression, leading to the 1973 military coup. Since 2005, the **Broad Front** coalition (uniting Socialists, Communists, and former Tupamaros) has expanded collective bargaining and social protections while navigating agro-export dependency.`,

  contradictions: [
    'Large foreign-owned forestry and pulp mill enclaves (such as UPM) receive generous tax-free zone subsidies while straining rural water resources.',
    'Export dependency on beef, soy, and cellulose leaves Uruguay\'s domestic economy vulnerable to global commodity price swings.',
    'Cost-of-living pressures in Montevideo contrast with stagnant rural wages in the interior.',
    'Debates persist between defending state enterprises (ANTEL, ANCAP, UTE) and right-wing pressures for market privatization.'
  ],

  quickFacts: [
    { label: '1815 Artigas Land Reform', value: 'Issued South America\'s earliest radical agrarian reform favoring Afro-Uruguayans, Indigenous, and poor peasants [1]' },
    { label: '1973 General Strike', value: 'Unified CNT labor federation held a 15-day general strike occupying factories against the military coup [2]' },
    { label: 'Operation Condor Terror', value: 'Uruguay suffered the highest per-capita rate of political imprisonment in Latin America (1973 to 1985) [2]' },
    { label: 'Broad Front Governance', value: 'Coalition including the PCU and former Tupamaros restored wage councils and cut poverty by two-thirds [3]' },
  ],

  timeline: [
    {
      id: 'uruguay-1815-artigas-batllismo',
      title: '1. 1815 to 1954: Artigas\'s Land Reform, Batllismo, and Communist Organizing',
      period: '1815 to 1954',
      categoryTag: 'pre-revolution',
      summary: 'Artigas redistributes land in 1815; Batlle builds state utilities; 1920 founding of the Communist Party.',
      details: `In 1815, independence leader **José Gervasio Artigas** enacted the Provisional Regulation of the Eastern Province, declaring that "the most unhappy shall be the most privileged" and distributing confiscated estates to landless rural workers, Indigenous Guaraní, and freed Afro-Uruguayans before Luso-Brazilian invasion crushed his League of Free Peoples. [1]

In the early 1900s, Uruguay's export boom funded Batllismo: public utilities (UTE, ANCAP), free university education, women's suffrage, and the eight-hour workday. Workers organized the **Communist Party of Uruguay (PCU)** in 1920, building deep roots in meatpacking, dock, and textile unions. [2]`,
      keyFigures: ['José Gervasio Artigas', 'José Batlle y Ordóñez', 'Emilio Frugoni'],
      citationIds: [1, 2],
    },
    {
      id: 'uruguay-1955-cnt-tupamaros-coup',
      title: '2. 1955 to 1973: Unified Labor, Tupamaros, and the 1973 General Strike',
      period: '1955 to 1973',
      categoryTag: 'revolution',
      summary: 'Stagnation sparks CNT union unity (1964), Tupamaros urban guerrillas, Broad Front (1971), and anti-coup strike.',
      details: `As wool and beef export prices fell in the late 1950s, inflation eroded wages and right-wing governments turned to IMF austerity. Unions united in 1964 to form the **National Workers' Convention (CNT)**, while sugarcane organizer **Raúl Sendic** helped launch the **Tupamaros (MLN-T)** urban guerrilla movement. [2]

In 1971, Communists, Socialists, and leftists formed the **Broad Front (Frente Amplio)**. When President Juan María Bordaberry dissolved parliament in a June 1973 military coup, the **CNT** launched an immediate 15-day general strike occupying factories across Montevideo before military repression forced it underground. [2]`,
      keyFigures: ['Rodney Arismendi', 'Raúl Sendic', 'Líber Seregni'],
      citationIds: [2],
    },
    {
      id: 'uruguay-1973-condor-dictatorship',
      title: '3. 1973 to 1985: Civic-Military Dictatorship and Operation Condor',
      period: '1973 to 1985',
      categoryTag: 'challenges',
      summary: 'Highest per-capita rate of political prisoners in South America; 1980 plebiscite rejects military constitution.',
      details: `Backed by Washington under **Operation Condor**, Uruguay's civic-military dictatorship banned unions and left parties, firing thousands of public workers and imprisoning one in every fifty citizens for interrogation and torture. Prominent leftists including **José Mujica** were held as military hostages for over a decade. [2]

Despite extreme terror, Uruguayans stunned the regime in 1980 by voting down the junta's proposed authoritarian constitution in a national plebiscite, paving the way for the **PIT-CNT** labor revival and return to civilian rule in 1985. [3]`,
      keyFigures: ['José "Pepe" Mujica', 'Wilson Ferreira Aldunate', 'Elena Quinteros'],
      citationIds: [2, 3],
    },
    {
      id: 'uruguay-2005-broad-front-present',
      title: '4. 2005 to Present: Broad Front Governments, Wage Councils, and Referendum Defenses',
      period: '2005 to Present',
      categoryTag: 'successes',
      summary: 'Broad Front restores tripartite wage councils, cuts poverty, and defends state utilities; returns to office in 2024.',
      details: `In 2005, **Tabaré Vázquez** and the **Broad Front** took office, breaking two centuries of traditional party rule. Over three consecutive terms (including **José Mujica's** 2010 to 2015 presidency), the government reinstated tripartite Salary Councils, legalized domestic worker unions, slashed poverty from 39 percent to under 10 percent, expanded renewable energy, and passed pioneering social rights. [3]

When a right-wing coalition took power in 2020 and pushed neoliberal austerity and pension age hikes, the PIT-CNT and Broad Front led mass petition drives, winning back the presidency in the 2024 elections under Yamandú Orsi. [4]`,
      keyFigures: ['Tabaré Vázquez', 'José "Pepe" Mujica', 'Yamandú Orsi'],
      citationIds: [3, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'John Street, Artigas and the Emancipation of Uruguay',
      publisher: 'Cambridge University Press',
      year: '1959',
      excerpt: 'Covers José Gervasio Artigas\'s 1815 Agrarian Regulation and anti-colonial federalism.',
    },
    {
      id: 2,
      label: 'Martin Weinstein, Uruguay: Democracy at the Crossroads',
      publisher: 'Westview Press',
      year: '1988',
      excerpt: 'Documents the CNT 1973 general strike, Tupamaros, and Operation Condor military dictatorship.',
    },
    {
      id: 3,
      label: 'CEPR: Uruguay\'s Economic and Social Progress Under the Frente Amplio',
      url: 'https://cepr.net/',
      publisher: 'Center for Economic and Policy Research',
      year: '2019',
      excerpt: 'Analyzes wage councils, poverty reduction, and public enterprise performance from 2005 to 2019.',
    },
    {
      id: 4,
      label: 'Progressive International: Uruguay\'s PIT-CNT and Broad Front Revival',
      url: 'https://progressive.international/',
      publisher: 'Progressive International',
      year: '2024',
      excerpt: 'Covers trade union pension referendums and the 2024 Broad Front electoral victory.',
    },
  ],
};
