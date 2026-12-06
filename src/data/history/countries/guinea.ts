import type { CountryData } from '../types';

export const guineaData: CountryData = {
  id: 'guinea',
  name: 'Guinea',
  shortName: 'Guinea',
  flagEmoji: '🇬🇳',
  flagUrl: '/images/flags/guinea.svg',
  coverImage: '/images/history/guinea.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1958 to Present',
  capital: 'Conakry',
  keyLeaders: [
    'Ahmed Sékou Touré',
    'Diallo Telli',
    'Lansana Conté',
    'Mamady Doumbouya',
  ],
  governingParty: 'CNRD Transitional Government',
  governingIdeology: 'Capitalism (Resource-Dependent Republic)',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.gov.gn/',
  overviewText: `Guinea made anti-colonial history in 1958 when trade unionist **Ahmed Sékou Touré** led the country to cast the lone **"No"** vote against Charles de Gaulle's French Community, choosing immediate, unconditional independence: *"We prefer poverty in freedom to wealth in slavery."*

Furious at Conakry's defiance, France pulled out every administrator overnight, sabotaged government offices, and launched covert currency counterfeiting (**Operation Persil**) to collapse the economy. Sékou Touré's **Democratic Party of Guinea (PDG)** responded by leaving the CFA franc zone, nationalizing utilities and banks, launching mass literacy campaigns in local languages, and turning Conakry into the rear base for **Kwame Nkrumah** (in exile) and **Amílcar Cabral's PAIGC** liberation war in Guinea-Bissau.

In November 1970, Portuguese colonial forces and mercenaries invaded Conakry (Operation Green Sea) in a failed bid to overthrow Touré and assassinate Cabral. Following Touré's death in 1984, Lansana Conté's coup dismantled state planning under IMF structural adjustment, opening Guinea's vast bauxite and Simandou iron ore reserves to foreign mining cartels.`,

  contradictions: [
    'Guinea holds roughly a third of the world\'s bauxite reserves and massive Simandou iron ore, yet transnational mining firms export raw ore while electricity and clean water remain scarce.',
    'IMF structural adjustment after 1984 dismantled public enterprises and rural cooperatives, deepening youth unemployment.',
    'Repeated military coups (1984, 2008, and 2021) reflect ongoing elite struggles over mining royalties and state patronage.',
    'Mining dust, port expansions, and river pollution displace rural farming and fishing communities in Boké and Kindia.'
  ],

  quickFacts: [
    { label: '1958 "No" Vote to France', value: '95 percent of Guineans voted for immediate independence from French rule [1]' },
    { label: 'Operation Persil (1960)', value: 'French intelligence flooded Guinea with counterfeit Guinean francs to wreck its new currency [2]' },
    { label: 'Pan-African Sanctuary', value: 'Conakry hosted Kwame Nkrumah as co-president and Amílcar Cabral\'s PAIGC headquarters [1]' },
    { label: 'Global Bauxite Giant', value: 'Possesses the world\'s largest bauxite reserves, heavily extracted by foreign aluminum cartels [3]' },
  ],

  timeline: [
    {
      id: 'guinea-1958-no-vote-sabotage',
      title: '1. 1958 to 1969: The Historic "No" Vote and Pan-African Solidarity',
      period: '1958 to 1969',
      categoryTag: 'revolution',
      summary: 'Sékou Touré rejects French Community; France sabotages infrastructure; Guinea exits CFA franc and allies with Ghana and USSR.',
      details: `On September 28, 1958, led by former postal union organizer **Ahmed Sékou Touré** and the **PDG**, Guinea became the only French African colony to vote "No" in de Gaulle's referendum, winning independence on October 2, 1958. France retaliated immediately, cutting off aid, ripping out telephones, and deploying the SDECE intelligence agency to flood Guinea with counterfeit banknotes in **Operation Persil**. [1][2]

Guinea exited the CFA franc in 1960, formed the Ghana-Guinea-Mali Union with Kwame Nkrumah and Modibo Keïta, nationalized banks and electricity, and welcomed Soviet, Chinese, and Cuban technical advisors. When Nkrumah was ousted in 1966, Sékou Touré named him honorary co-president of Guinea. [1]`,
      keyFigures: ['Ahmed Sékou Touré', 'Kwame Nkrumah', 'Diallo Telli'],
      citationIds: [1, 2],
    },
    {
      id: 'guinea-1970-green-sea-authoritarianism',
      title: '2. 1970 to 1984: Portuguese Invasion Repelled and Late-Era Repression',
      period: '1970 to 1984',
      categoryTag: 'challenges',
      summary: '1970 Portuguese Operation Green Sea fails in Conakry; internal purges and Camp Boiro repress opposition.',
      details: `Because Conakry hosted **Amílcar Cabral's PAIGC** liberation headquarters, Portuguese colonial troops and Guinean exiles launched **Operation Green Sea** in November 1970, landing in Conakry to free Portuguese POWs and topple Touré. Guinean militias, workers, and PAIGC fighters repelled the invaders. [1]

However, economic blockade, smuggling, and paranoia over real and imagined Western coup plots drove severe internal repression at Camp Boiro prison (including the tragic execution of OAU founder Diallo Telli in 1977), eroding popular support before Touré's death in 1984. [2]`,
      keyFigures: ['Ahmed Sékou Touré', 'Amílcar Cabral', 'Diallo Telli'],
      citationIds: [1, 2],
    },
    {
      id: 'guinea-1984-imf-bauxite-present',
      title: '3. 1984 to Present: IMF Privatization, Bauxite Extraction, and 2021 Coup',
      period: '1984 to Present',
      categoryTag: 'challenges',
      summary: 'Lansana Conté dismantles state enterprises under IMF rules; mining cartels extract bauxite and Simandou iron.',
      details: `Days after Touré's death in 1984, Colonel **Lansana Conté** seized power, privatized state companies, and signed sweeping IMF structural adjustment agreements while opening Guinea's vast bauxite deposits in Boké to transnational mining consortia. [3]

In 2007, massive general strikes shook Conté's regime over soaring rice and fuel prices. Following Alpha Condé's 2010 election and controversial 2020 third-term bid, Colonel **Mamady Doumbouya** seized power in September 2021, seeking higher domestic refining commitments from foreign mining companies developing the giant **Simandou** iron ore project. [3]`,
      keyFigures: ['Lansana Conté', 'Alpha Condé', 'Mamady Doumbouya'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Elizabeth Schmidt, Cold War and Decolonization in Guinea, 1946 to 1958',
      publisher: 'Ohio University Press',
      year: '2007',
      excerpt: 'Documents the union-led PDG mass movement, the 1958 "No" vote, and anti-colonial mobilization.',
    },
    {
      id: 2,
      label: 'Martin Meredith, The Fate of Africa (Guinea, Operation Persil, and Camp Boiro)',
      publisher: 'PublicAffairs',
      year: '2005',
      excerpt: 'Covers French sabotage after 1958, Operation Green Sea, and Sékou Touré\'s later years.',
    },
    {
      id: 3,
      label: 'Human Rights Watch and ROAPE: Bauxite Mining and Popular Strikes in Guinea',
      url: 'https://roape.net/',
      publisher: 'ROAPE / HRW',
      year: '2023',
      excerpt: 'Examines transnational bauxite extraction, Simandou iron ore, and labor struggles in Guinea.',
    },
  ],
};
