import type { CountryData } from '../types';

export const guineaBissauData: CountryData = {
  id: 'guinea-bissau',
  name: 'Guinea-Bissau',
  shortName: 'Guinea-Bissau',
  flagEmoji: '🇬🇼',
  flagUrl: '/images/flags/guinea-bissau.svg',
  coverImage: '/images/history/guinea-bissau.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1973 to Present',
  capital: 'Bissau',
  keyLeaders: [
    'Amílcar Cabral',
    'Luís Cabral',
    'Titina Silá',
    'Carmen Pereira',
    'Umaro Sissoco Embaló',
  ],
  governingParty: 'PAIGC / Madem G15 Coalition',
  governingIdeology: 'Capitalism (Post-Socialist Republic)',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.gw/',
  overviewText: `Guinea-Bissau waged one of the twentieth century's most theoretically influential Marxist-inspired anti-colonial liberation wars, led by **Amílcar Cabral** and the **African Party for the Independence of Guinea and Cape Verde (PAIGC)**, whose victory in 1973 to 1974 helped trigger the fall of Portugal's fascist Salazar-Caetano dictatorship.

Portuguese colonialism neglected basic education and health while enforcing forced peanut cultivation and violent repression, culminating in the August 1959 **Pidjiguiti dockworkers' massacre** in Bissau. Recognizing that peaceful petitions failed, agronomist and Marxist theorist **Amílcar Cabral** launched protracted people's war from 1963 onward. In liberated zones, the PAIGC built People's Stores, clinics, and literacy schools, advancing women's equality through commanders such as **Titina Silá** and **Carmen Pereira**.

Although Portuguese agents assassinated Cabral in Conakry in January 1973, PAIGC forces armed with Soviet Strela anti-aircraft missiles broke Portuguese air supremacy and declared independence in September 1973, inspiring the April 1974 Carnation Revolution in Lisbon. Subsequent decades of IMF debt, cashew monoculture, and military coups eroded the PAIGC's early socialist project.`,

  contradictions: [
    'Over-reliance on raw cashew nut exports leaves peasant farmers vulnerable to global buyer price manipulation and imported rice inflation.',
    'Decades of IMF structural adjustment since the late 1980s and entry into the WAEMU CFA franc zone dismantled early PAIGC state cooperatives and clinics.',
    'Chronic military-political coups and transnational narcotics trafficking exploit weak state capacity and coastal islands.',
    'Climate sea-level rise threatens low-lying coastal rice paddies (bolanhas) essential to rural food security.'
  ],

  quickFacts: [
    { label: '1959 Pidjiguiti Massacre', value: 'Portuguese police shot 50 striking Bissau dockworkers, sparking the PAIGC armed struggle [1]' },
    { label: 'Amílcar Cabral\'s Theory', value: 'Pioneered Marxist analysis of "class suicide" and "return to the source" in liberation war [1]' },
    { label: '1973 Independence Declaration', value: 'PAIGC liberated two-thirds of the country with Cuban and Soviet solidarity, triggering Portugal\'s 1974 revolution [2]' },
    { label: 'Women in Liberation', value: 'Carmen Pereira and Titina Silá led armed units and rural health and literacy councils [2]' },
  ],

  timeline: [
    {
      id: 'guinea-bissau-1956-pidjiguiti-cabral',
      title: '1. 1956 to 1974: Pidjiguiti Massacre, Amílcar Cabral, and People\'s Liberation War',
      period: '1956 to 1974',
      categoryTag: 'revolution',
      summary: '1959 dock strike massacre; PAIGC launches guerrilla war (1963), builds liberated-zone schools, and wins independence.',
      details: `Founded in 1956 by **Amílcar Cabral** and comrades, the **PAIGC** initially organized urban port and river workers. On August 3, 1959, Portuguese colonial police opened fire on striking Bissau dockworkers at **Pidjiguiti**, killing fifty. Concluding that fascism could only be defeated through armed struggle, Cabral mobilized rural peasants starting in 1963. [1]

Supported by **Sékou Touré's** Guinea, Cuba (with Cuban doctors and artillery instructors serving alongside PAIGC units), and the Soviet Union, the PAIGC liberated over two-thirds of the countryside, replacing colonial taxation with **People's Stores**, rural clinics, and democratic village committees. Though Portuguese agents assassinated Cabral in January 1973, the PAIGC declared independence in Madina do Boé in September 1973, hastening the collapse of Lisbon's empire in 1974. [2]`,
      keyFigures: ['Amílcar Cabral', 'Titina Silá', 'Carmen Pereira', 'Luís Cabral'],
      citationIds: [1, 2],
    },
    {
      id: 'guinea-bissau-1974-socialist-reconstruction-coup',
      title: '2. 1974 to 1998: Post-Independence Reconstruction, 1980 Coup, and IMF Shift',
      period: '1974 to 1998',
      categoryTag: 'challenges',
      summary: '1980 João Bernardo Vieira coup ends union with Cape Verde; 1986 IMF structural adjustment privatizes state trade.',
      details: `Following independence, President **Luís Cabral** prioritized rural rice self-sufficiency and mass education despite inheriting near-total illiteracy and ruined infrastructure. However, tensions between Cape Verdean and mainland cadres, drought, and economic strain led Prime Minister **João Bernardo Vieira** to stage a coup in 1980, ending plans for unification with Cape Verde. [2]

By 1986, Vieira abandoned socialist planning for IMF structural adjustment, privatizing People's Stores, cutting public payrolls, and joining the West African **CFA franc** zone in 1997—locking farmers into raw cashew exports. [3]`,
      keyFigures: ['Luís Cabral', 'João Bernardo Vieira'],
      citationIds: [2, 3],
    },
    {
      id: 'guinea-bissau-1998-instability-present',
      title: '3. 1998 to Present: Civil War, Coup Cycles, and Cashew Economy Struggles',
      period: '1998 to Present',
      categoryTag: 'challenges',
      summary: '1998 to 1999 civil war, recurring coups, and peasant struggles over cashew prices and public services.',
      details: `A 1998 to 1999 civil war ousted Vieira, ushering in decades of fragile coalitions, recurring military interventions (2003, 2012), and foreign cartel exploitation of Guinea-Bissau's unguarded coastline for transatlantic drug trafficking. [3]

Despite chronic political turbulence in Bissau, rural communities and teachers' unions continue organizing for fair cashew farmgate prices, reliable electricity, and the unfulfilled egalitarian promise of Amílcar Cabral's liberation struggle. [3]`,
      keyFigures: ['Domingos Simões Pereira', 'Umaro Sissoco Embaló'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Amílcar Cabral, Unity and Struggle: Speeches and Writings (and "The Weapon of Theory", 1966)',
      publisher: 'Monthly Review Press',
      year: '1979',
      excerpt: 'Primary Marxist theoretical writings of Amílcar Cabral on national liberation and class suicide.',
    },
    {
      id: 2,
      label: 'Patrick Chabal, Amílcar Cabral: Revolutionary Leadership and People\'s War',
      publisher: 'Cambridge University Press',
      year: '1983',
      excerpt: 'Detailed account of PAIGC\'s guerrilla war, liberated-zone institutions, and 1973 independence.',
    },
    {
      id: 3,
      label: 'Joshua B. Forrest, Lineages of State Fragility: Rural Civil Society in Guinea-Bissau',
      publisher: 'Ohio University Press',
      year: '2003',
      excerpt: 'Analyzes IMF liberalization, cashew monoculture, and post-1980 state crisis in Guinea-Bissau.',
    },
  ],
};
