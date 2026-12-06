import type { CountryData } from '../types';

export const chileData: CountryData = {
  id: 'chile',
  name: 'Chile',
  shortName: 'Chile',
  flagEmoji: '🇨🇱',
  flagUrl: '/images/flags/chile.svg',
  coverImage: '/images/history/chile.jpg',
  category: 'global-south',
  continent: 'South America',
  era: '1818 to Present',
  capital: 'Santiago',
  keyLeaders: [
    'Luis Emilio Recabarren',
    'Salvador Allende',
    'Víctor Jara',
    'Gladys Marín',
    'Gabriel Boric',
  ],
  governingParty: 'Broad Front and Communist Party Coalition',
  governingIdeology: 'Neoliberal Capitalism (with Social Reform Coalition)',
  isHistoricState: false,
  officialGovUrl: 'https://www.gob.cl/',
  overviewText: `Chile holds a pivotal place in twentieth-century Marxist history as the site of **Salvador Allende's** Popular Unity socialist government (1970 to 1973), its violent overthrow in the CIA-backed September 11, 1973 military coup, and its subsequent transformation into the world's first laboratory for **neoliberal shock therapy**.

In the late nineteenth and early twentieth centuries, nitrate and copper miners in northern Chile forged one of Latin America's strongest labor movements, led by **Luis Emilio Recabarren**, founder of the **Communist Party of Chile (PCCh)** in 1922. In 1970, the Popular Unity coalition elected **Salvador Allende**, who nationalized US-owned copper mines, redistributed estates, guaranteed daily milk for children, and pioneered **Project Cybersyn** for real-time economic planning.

Fearing the democratic road to socialism, Washington worked to "make the economy scream," backing General Augusto Pinochet's brutal 1973 coup. Pinochet's Chicago Boys privatized pensions, water, schools, and healthcare, creating deep inequality that sparked the massive 2019 **Estallido Social** uprising.`,

  contradictions: [
    'Pinochet-era privatizations turned basic rights including pensions (AFPs), water, higher education, and healthcare into profit-extracting monopolies.',
    'Foreign and private conglomerates dominate copper and lithium extraction in northern Chile, draining resource rents abroad.',
    'Pinochet\'s 1980 Constitution remains in force after two failed constitutional reform cycles, shielding corporate property rules from structural change.',
    'Mapuche Indigenous communities in Wallmapu face ongoing state militarization and forestry monopoly land seizures.'
  ],

  quickFacts: [
    { label: '1970 Popular Unity Victory', value: 'Salvador Allende became the first democratically elected Marxist president in Latin America [1]' },
    { label: '1971 Copper Nationalization', value: 'Unanimous Congress vote reclaimed US-owned Kennecott and Anaconda copper mines [1]' },
    { label: 'Sept 11, 1973 CIA-Backed Coup', value: 'Pinochet bombed La Moneda Palace, murdered thousands, and imposed Chicago School neoliberalism [2]' },
    { label: '2019 Estallido Social', value: 'Over a million Chileans marched in Santiago demanding an end to Pinochet\'s constitution and privatized pensions [3]' },
  ],

  timeline: [
    {
      id: 'chile-1890-nitrate-recabarren',
      title: '1. 1890 to 1969: Nitrate Miners, Recabarren, and the Popular Front',
      period: '1890 to 1969',
      categoryTag: 'pre-revolution',
      summary: '1907 Santa María Massacre; Recabarren founds Socialist Workers Party (1912) and Communist Party (1922).',
      details: `Following the War of the Pacific, British and US corporations seized control of Chile's nitrate and copper deserts. Harsh company-scrip exploitation sparked fierce strikes, including the 1907 Santa María de Iquique school massacre where troops gunned down thousands of striking miners and their families. [1]

Typographer **Luis Emilio Recabarren** organized northern miners and founded the Socialist Workers' Party in 1912, which became the **Communist Party of Chile (PCCh)** in 1922. Broad Popular Front coalitions in the 1930s and 1940s built state industrial development (CORFO), even as Cold War anti-communist bans briefly outlawed the PCCh in 1948. [1]`,
      keyFigures: ['Luis Emilio Recabarren', 'Pablo Neruda', 'Elías Lafertte'],
      citationIds: [1],
    },
    {
      id: 'chile-1970-allende-popular-unity',
      title: '2. 1970 to 1973: Salvador Allende, Copper Nationalization, and Popular Unity',
      period: '1970 to 1973',
      categoryTag: 'revolution',
      summary: 'Allende nationalizes copper, expands land reform and Cordones Industriales, and launches Project Cybersyn.',
      details: `In September 1970, **Salvador Allende** won the presidency at the head of the **Popular Unity (Unidad Popular)** coalition of Socialists, Communists, and allies. His government unanimously nationalized US-owned copper mines (Chile's "salary"), accelerated agrarian reform, froze basic food prices, distributed half a liter of free milk daily to every child, and built **Project Cybersyn**, an early computer network for democratic worker-assisted planning. [1]

Workers organized neighborhood supply committees (JAPs) and **Cordones Industriales** (worker-run industrial belts) to keep factories running when domestic capitalists and US-funded truck owners staged lockouts and hoarding sabotage. [2]`,
      keyFigures: ['Salvador Allende', 'Víctor Jara', 'Orlando Letelier', 'Miguel Enríquez'],
      citationIds: [1, 2],
    },
    {
      id: 'chile-1973-pinochet-neoliberal-shock',
      title: '3. 1973 to 1990: The September 11 Coup and the Neoliberal Laboratory',
      period: '1973 to 1990',
      categoryTag: 'challenges',
      summary: 'CIA destabilization and Pinochet\'s 1973 coup kill Allende; Chicago Boys privatize pensions, schools, and water.',
      details: `Declassified US records confirm President Richard Nixon ordered the CIA to "make the economy scream," funding opposition media (El Mercurio) and covertly backing coup plotters. On September 11, 1973, General Augusto Pinochet's forces bombed La Moneda Palace; Allende died inside defending the elected government, and thousands of workers, leftists, and folk singer **Víctor Jara** were tortured and murdered at the National Stadium. [2]

Under Pinochet's terror, University of Chicago-trained economists (the **Chicago Boys**) turned Chile into a test bed for extreme neoliberalism: privatizing social security into for-profit AFPs, selling off water rights and public utilities, breaking union bargaining, and locking market rules into the 1980 Constitution. [3]`,
      keyFigures: ['Augusto Pinochet', 'Gladys Marín', 'Michelle Bachelet'],
      citationIds: [2, 3],
    },
    {
      id: 'chile-2011-estallido-social-present',
      title: '4. 2011 to Present: Student Strikes, the 2019 Estallido Social, and Constitutional Battles',
      period: '2011 to Present',
      categoryTag: 'challenges',
      summary: 'Mass student protests and 2019 Estallido Social shake neoliberalism, yet corporate elites block new constitutions.',
      details: `Decades after Pinochet left office in 1990, the privatized pension, education, and health systems remained intact. In 2011, high school and university students led massive strikes demanding free public education. In October 2019, a metro fare hike ignited the **Estallido Social**, bringing millions into the streets under the slogan "It's not 30 pesos, it's 30 years." [3]

State police blinded hundreds of protesters with rubber bullets, yet mass mobilization forced a constitutional convention and elected a progressive coalition including Communist Party ministers in 2021. However, corporate media campaigns and political fragmentation led to the rejection of both the progressive 2022 draft constitution and a far-right 2023 draft, leaving Pinochet's 1980 framework still standing as workers continue fighting for pension and lithium sovereignty. [4]`,
      keyFigures: ['Camila Vallejo', 'Gabriel Boric', 'Daniel Jadue'],
      citationIds: [3, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Peter Winn, Weavers of Revolution: The Yarur Workers and Chile\'s Road to Socialism',
      publisher: 'Oxford University Press',
      year: '1986',
      excerpt: 'Classic history of factory takeovers, Cordones Industriales, and Popular Unity.',
    },
    {
      id: 2,
      label: 'National Security Archive: Pinochet and the CIA: Declassified Documents on the 1973 Chilean Coup',
      url: 'https://nsarchive.gwu.edu/',
      publisher: 'George Washington University',
      year: '2023',
      excerpt: 'Declassified Nixon, Kissinger, and CIA records detailing economic sabotage and coup support.',
    },
    {
      id: 3,
      label: 'Naomi Klein, The Shock Doctrine (Chile: The Chicago Boys Laboratory)',
      publisher: 'Metropolitan Books',
      year: '2007',
      excerpt: 'Analyzes how military terror was paired with radical privatization in 1970s Chile.',
    },
    {
      id: 4,
      label: 'NACLA Report on the Americas: Chile After the Estallido Social',
      url: 'https://nacla.org/',
      publisher: 'NACLA',
      year: '2024',
      excerpt: 'Examines the 2019 uprising, constitutional referendums, and lithium nationalization debates.',
    },
  ],
};
