import type { CountryData } from '../types';

export const peruData: CountryData = {
  id: 'peru',
  name: 'Peru',
  shortName: 'Peru',
  flagEmoji: '🇵🇪',
  flagUrl: '/images/flags/peru.svg',
  coverImage: '/images/history/peru.jpg',
  category: 'global-south',
  continent: 'South America',
  era: '1821 to Present',
  capital: 'Lima',
  keyLeaders: [
    'Túpac Amaru II',
    'José Carlos Mariátegui',
    'Juan Velasco Alvarado',
    'Pedro Castillo',
  ],
  governingParty: 'Right-Wing Congressional Coalition',
  governingIdeology: 'Neoliberal Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gob.pe/',
  overviewText: `Peru is home to one of Latin America's deepest Indigenous anti-colonial traditions and the foundational Marxist thought of **José Carlos Mariátegui**, alongside decades of foreign mining extraction, the 1968 to 1975 nationalist agrarian reform, Fujimori's neoliberal shock, and the 2022 coup against **Pedro Castillo**.

Before Spanish conquest, the **Inca Empire (Tawantinsuyu)** organized collective agrarian storage and communal *ayllu* labor. In 1780, **Túpac Amaru II** led a massive Indigenous uprising against colonial forced mine labor (*mita*). After independence in 1821, coastal elites and foreign firms dominated guano, sugar, and copper exports while Andean peasants remained bound to *gamonal* landlords.

In 1928, Marxist theorist **José Carlos Mariátegui** authored *Seven Interpretive Essays on Peruvian Reality* and founded the **Socialist Party of Peru** (later the Peruvian Communist Party), arguing that Peru's socialist revolution must be rooted in the Indigenous peasantry and communal *ayllu* traditions. Following Alberto Fujimori's 1990s neoliberal constitution and years of political crisis, rural teacher **Pedro Castillo** won the presidency in 2021 before being ousted by Lima's right-wing Congress in December 2022.`,

  contradictions: [
    'Foreign mining corporations extract copper, gold, and silver across the Andes while leaving nearby Indigenous communities polluted and impoverished.',
    'Alberto Fujimori\'s 1993 Constitution locks in privatization, weak labor rights, and an extreme Lima-centric oligarchy over the Andean and Amazonian interior.',
    'Repeated congressional coups and lawfare overturned elected mandates, culminating in the 2022 removal of Pedro Castillo and lethal repression of southern protesters.',
    'Roughly seventy percent of Peru\'s workforce survives in precarious informal labor without social security or union protections.'
  ],

  quickFacts: [
    { label: 'José Carlos Mariátegui (1928)', value: 'Foundational Latin American Marxist who linked socialism to Indigenous communal land struggles [1]' },
    { label: '1969 Agrarian Reform', value: 'Juan Velasco Alvarado\'s nationalist military government broke up coastal plantations and highland haciendas [2]' },
    { label: '1993 Fujimori Constitution', value: 'Imposed after a 1992 self-coup to lock in neoliberal mining privatizations and crush unions [3]' },
    { label: '2022 Coup Against Castillo', value: 'Right-wing Congress ousted rural teacher President Pedro Castillo; 50+ protesters killed in crackdown [4]' },
  ],

  timeline: [
    {
      id: 'peru-1780-tupac-amaru-mariategui',
      title: '1. 1780 to 1930: Túpac Amaru II, Guano Imperialism, and Mariátegui\'s Marxism',
      period: '1780 to 1930',
      categoryTag: 'pre-revolution',
      summary: '1780 Indigenous rebellion; British guano debt; José Carlos Mariátegui founds Peru\'s Marxist movement in 1928.',
      details: `In 1780, Quechua leader **Túpac Amaru II** led a sweeping anti-colonial rebellion across the Andes against Spanish tribute and forced Potosí silver mine labor. After independence in 1821, British finance capital controlled Peru's guano fertilizer boom and railways, leaving Andean communities subjugated under semi-feudal *gamonal* landlords. [1]

In the 1920s, **José Carlos Mariátegui** transformed Latin American Marxism by publishing *Seven Interpretive Essays on Peruvian Reality* (1928) and founding the **Peruvian Communist Party** and the **CGTP** trade union federation, demonstrating that the "Indian question" was fundamentally a question of land and feudal property. [1]`,
      keyFigures: ['Túpac Amaru II', 'Micaela Bastidas', 'José Carlos Mariátegui'],
      citationIds: [1],
    },
    {
      id: 'peru-1968-velasco-agrarian-reform',
      title: '2. 1968 to 1989: Velasco\'s Agrarian Reform, Internal Conflict, and Debt Crisis',
      period: '1968 to 1989',
      categoryTag: 'policies',
      summary: 'General Juan Velasco nationalizes oil and breaks up haciendas (1969); 1980s internal conflict devastates Andes.',
      details: `In 1968, left-nationalist General **Juan Velasco Alvarado** nationalized US-owned International Petroleum Company (IPC) assets, enacted sweeping agrarian reform that transferred giant estates to peasant cooperatives, and recognized Quechua as an official language. [2]

Conservative officers rolled back Velasco's reforms after 1975 amid IMF debt pressure. In the 1980s, hyperinflation coincided with a brutal internal armed conflict between the state military and Maoist Shining Path (Sendero Luminoso) and MRTA guerrillas, leaving nearly 70,000 people dead, disproportionately Indigenous peasants caught in military and insurgent violence. [2]`,
      keyFigures: ['Juan Velasco Alvarado', 'Hugo Blanco', 'Alfonso Barrantes'],
      citationIds: [2],
    },
    {
      id: 'peru-1990-fujimori-neoliberal-shock',
      title: '3. 1990 to 2020: Fujimori\'s Self-Coup, 1993 Constitution, and Mining Boom',
      period: '1990 to 2020',
      categoryTag: 'challenges',
      summary: '1992 Fujishock and self-coup privatize state enterprises and impose the 1993 neoliberal constitution.',
      details: `In 1990, **Alberto Fujimori** imposed "Fujishock" IMF austerity overnight, followed by a 1992 military-backed self-coup dissolving Congress and installing the **1993 Constitution**. Public telecommunications, electricity, mines, and airlines were sold off to transnational capital, while forced sterilization targeted hundreds of thousands of Indigenous women. [3]

Mining exports surged in the 2000s, yet communities in Cajamarca, Apurímac, and Cusco waged constant environmental strikes against foreign mining pollution while successive neoliberal presidents fell to Odebrecht corruption scandals. [3]`,
      keyFigures: ['Alberto Fujimori', 'Máxima Acuña', 'Verónika Mendoza'],
      citationIds: [3],
    },
    {
      id: 'peru-2021-castillo-congressional-coup',
      title: '4. 2021 to Present: Election and Ouster of Pedro Castillo and Southern Uprisings',
      period: '2021 to Present',
      categoryTag: 'challenges',
      summary: 'Rural teacher Pedro Castillo wins on constitutional reform pledge; 2022 ouster sparks mass southern protests.',
      details: `In 2021, rural schoolteacher and union organizer **Pedro Castillo** won the presidency with overwhelming support from the Andean south on a platform to rewrite the 1993 Constitution and renegotiate mining royalties. Lima's corporate media and right-wing Congress blocked his cabinet from day one. [4]

On December 7, 2022, after Castillo attempted to dissolve Congress, lawmakers impeached and jailed him, installing Dina Boluarte with right-wing backing. Mass demonstrations erupted across Puno, Cusco, and Ayacucho demanding Castillo's release, Boluarte's resignation, and a Constituent Assembly; security forces responded with live ammunition, killing over fifty unarmed protesters. [4]`,
      keyFigures: ['Pedro Castillo', 'Dina Boluarte'],
      citationIds: [4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'José Carlos Mariátegui, Seven Interpretive Essays on Peruvian Reality (1928)',
      url: 'https://www.marxists.org/archive/mariateg/works/7-interpretive-essays/index.htm',
      publisher: 'Marxists Internet Archive',
      year: '1928',
      excerpt: 'Classic Marxist analysis of Peru\'s semi-feudal land system, imperialism, and Indigenous communalism.',
    },
    {
      id: 2,
      label: 'Abraham Lowenthal, The Peruvian Experiment: Continuity and Change under Military Rule',
      publisher: 'Princeton University Press',
      year: '1975',
      excerpt: 'Examines the 1968 to 1975 Velasco Alvarado oil nationalization and agrarian reform.',
    },
    {
      id: 3,
      label: 'Jo-Marie Burt, Political Violence and the Authoritarian State in Peru',
      publisher: 'Palgrave Macmillan',
      year: '2007',
      excerpt: 'Analyzes Fujimori\'s 1992 self-coup, neoliberal restructuring, and popular resistance.',
    },
    {
      id: 4,
      label: 'NACLA: Peru\'s Crisis After the 2022 Ouster of Pedro Castillo',
      url: 'https://nacla.org/',
      publisher: 'NACLA',
      year: '2023',
      excerpt: 'Documents congressional obstruction, southern Andean protests, and state repression.',
    },
  ],
};
