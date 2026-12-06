import type { CountryData } from '../types';

export const brazilData: CountryData = {
  id: 'brazil',
  name: 'Brazil',
  shortName: 'Brazil',
  flagEmoji: '🇧🇷',
  flagUrl: '/images/flags/brazil.svg',
  coverImage: '/images/history/brazil.jpg',
  category: 'global-south',
  continent: 'South America',
  era: '1822 to Present',
  capital: 'Brasília',
  keyLeaders: [
    'Zumbi dos Palmares',
    'Luís Carlos Prestes',
    'João Goulart',
    'Carlos Marighella',
    'Luiz Inácio Lula da Silva',
  ],
  governingParty: 'Workers\' Party (PT) Coalition',
  governingIdeology: 'Social Democracy',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.br/',
  overviewText: `Brazil is South America's largest economy and a founding member of **BRICS**, shaped by centuries of plantation slavery, Indigenous resistance, militant communist and trade union organizing, a 21-year US-backed military dictatorship, and ongoing struggles against latifundio land concentration.

Colonized by Portugal in 1500, Brazil imported more enslaved Africans than any other territory in the Americas, sparking heroic maroon resistance such as the **Quilombo dos Palmares**. Following nominal independence in 1822 and abolition in 1888, landed coffee barons and foreign banks dominated the republic. In 1922, workers and intellectuals founded the **Brazilian Communist Party (PCB)**, later led by **Luís Carlos Prestes**.

When reformist President **João Goulart** moved to enact agrarian reform and limit foreign profit remittances in 1964, Washington backed a military coup (Operation Brother Sam) that ruled until 1985. Today, Brazil's **Landless Workers' Movement (MST)** organizes hundreds of thousands of rural families while Brazil advances South-South multipolar trade through BRICS.`,

  contradictions: [
    'Extreme concentration of agricultural land in giant latifundios leaves millions of rural workers landless while agribusiness drives Amazon deforestation.',
    'High central bank interest rates set under financial monopoly pressure siphon vast public tax revenues into domestic and foreign bondholders.',
    'Deep racialized class inequality rooted in slavery persists in favela policing, informal labor, and wage disparities.',
    'Brazil balances US imperialist pressure and domestic comprador elites against multipolar BRICS+ industrial and trade partnerships with China.'
  ],

  quickFacts: [
    { label: 'Quilombo dos Palmares', value: 'Self-governing Afro-Brazilian maroon republic that resisted Portuguese and Dutch colonizers for nearly a century [1]' },
    { label: '1964 US-Backed Coup', value: 'Washington\'s Operation Brother Sam backed military overthrow of President João Goulart [2]' },
    { label: 'MST Landless Movement', value: 'Organizes 400,000+ families occupying unproductive latifundios for agroecological cooperatives [3]' },
    { label: 'BRICS Founding Member', value: 'Brazil co-founded the BRICS bloc and New Development Bank to reduce dollar dependency [4]' },
  ],

  timeline: [
    {
      id: 'brazil-1500-slavery-palmares',
      title: '1. 1500 to 1921: Plantation Slavery, Palmares, and Early Industrial Labor',
      period: '1500 to 1921',
      categoryTag: 'pre-revolution',
      summary: 'Sugar and coffee slavery builds colonial wealth; Quilombo dos Palmares; 1917 São Paulo General Strike.',
      details: `Portuguese colonization transformed Brazil into a massive sugar and gold extraction colony built on Indigenous enslavement and the forced transport of nearly five million Africans. Enslaved people resisted continuously, creating free maroon communities such as **Quilombo dos Palmares**, led by **Zumbi dos Palmares** until 1695. [1]

Brazil was the last country in the Americas to abolish slavery in 1888, leaving freed Afro-Brazilians without land or compensation. As factories grew in São Paulo and Rio de Janeiro, immigrant and Brazilian workers launched major strikes, culminating in the 1917 São Paulo General Strike. [1]`,
      keyFigures: ['Zumbi dos Palmares', 'Dandara', 'Astrojildo Pereira'],
      citationIds: [1],
    },
    {
      id: 'brazil-1922-pcb-vargas-goulart',
      title: '2. 1922 to 1964: Founding of the PCB, Vargas Era, and Goulart\'s Reforms',
      period: '1922 to 1964',
      categoryTag: 'policies',
      summary: '1922 founding of PCB; Petrobras state oil monopoly (1953); Goulart proposes land reform before 1964 coup.',
      details: `In March 1922, Brazilian Marxists founded the **Brazilian Communist Party (PCB)**, later joined by **Luís Carlos Prestes** after his famed revolutionary column marched 25,000 kilometers across the interior. Under Getúlio Vargas, the state industrialized while alternating between labor concessions and fierce anti-communist repression, yet mass pressure won the creation of **Petrobras** as a state oil company in 1953. [2]

In the early 1960s, President **João Goulart** aligned with peasant leagues and unions to propose sweeping Basic Reforms: redistributing idle estates, expanding literacy (led by Paulo Freire), and capping foreign corporate profit outflows. [2]`,
      keyFigures: ['Luís Carlos Prestes', 'Getúlio Vargas', 'João Goulart', 'Paulo Freire'],
      citationIds: [2],
    },
    {
      id: 'brazil-1964-military-dictatorship',
      title: '3. 1964 to 1985: US-Backed Military Dictatorship and Working-Class Resistance',
      period: '1964 to 1985',
      categoryTag: 'challenges',
      summary: 'Operation Brother Sam backs 1964 coup; 21 years of torture, censorship, and debt-driven inequality.',
      details: `On March 31, 1964, Brazilian generals overthrew Goulart while a US Navy carrier task force stood offshore under **Operation Brother Sam**. The military dictatorship outlawed opposition parties, intervened in hundreds of trade unions, tortured militants, and murdered urban guerrilla leaders such as **Carlos Marighella**. [2]

While the regime boasted of an "economic miracle" financed by foreign loans, real minimum wages plummeted by half and wealth concentrated sharply. In the late 1970s, massive ABC metalworkers' strikes led by **Luiz Inácio Lula da Silva** and the 1984 founding of the **Landless Workers' Movement (MST)** broke the dictatorship's grip. [3]`,
      keyFigures: ['Carlos Marighella', 'Luiz Inácio Lula da Silva', 'João Pedro Stédile'],
      citationIds: [2, 3],
    },
    {
      id: 'brazil-2003-pt-mst-brics',
      title: '4. 2003 to Present: Social Programs, Lava Jato Lawfare, and BRICS Multipolarity',
      period: '2003 to Present',
      categoryTag: 'successes',
      summary: 'PT governments lift millions from extreme poverty and co-found BRICS; 2016 coup and Lula\'s 2022 return.',
      details: `Elected in 2002, **Lula** and the **Workers' Party (PT)** expanded public universities, raised the real minimum wage, and lifted tens of millions out of extreme hunger through Bolsa Família while co-founding **BRICS** and UNASUR. However, PT governments avoided structural agrarian reform and left banking monopolies intact. [3]

In 2016, right-wing elites ousted President Dilma Rousseff via a parliamentary coup, followed by the US-assisted **Lava Jato** lawfare campaign that jailed Lula to clear the way for Jair Bolsonaro's far-right privatizations. Returning to office in 2023, Lula restored environmental protections, rejoined CELAC, and championed BRICS+ local-currency trade while the MST and unions push for deeper structural change. [4]`,
      keyFigures: ['Luiz Inácio Lula da Silva', 'Dilma Rousseff', 'Marielle Franco'],
      citationIds: [3, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Clóvis Moura, Rebeliões da Senzala (Rebellions of the Slave Quarters)',
      publisher: 'Editora Anita Garibaldi',
      year: '1959',
      excerpt: 'Pioneering Brazilian Marxist analysis of enslaved Afro-Brazilian resistance and Quilombo struggles.',
    },
    {
      id: 2,
      label: 'National Security Archive: Brazil Marks 50th Anniversary of 1964 Military Coup (Operation Brother Sam)',
      url: 'https://nsarchive.gwu.edu/',
      publisher: 'George Washington University',
      year: '2014',
      excerpt: 'Declassified White House tapes and Pentagon records detailing US logistical support for the 1964 coup.',
    },
    {
      id: 3,
      label: 'Sue Branford and Jan Rocha, Cutting the Wire: The Story of the Landless Movement in Brazil',
      publisher: 'Latin America Bureau',
      year: '2002',
      excerpt: 'Documents the MST\'s land occupations, cooperative agriculture, and struggle against latifundio monopolies.',
    },
    {
      id: 4,
      label: 'New Development Bank (BRICS): Brazil Founding Membership and Multipolar Finance',
      url: 'https://www.ndb.int/',
      publisher: 'New Development Bank',
      year: '2024',
      excerpt: 'Overview of Brazil\'s role in building alternative Global South development finance.',
    },
  ],
};
