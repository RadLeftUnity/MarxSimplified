import type { CountryData } from '../types';

export const capeVerdeData: CountryData = {
  id: 'cape-verde',
  name: 'Cabo Verde (Cape Verde)',
  shortName: 'Cabo Verde',
  flagEmoji: '🇨🇻',
  flagUrl: '/images/flags/cape-verde.svg',
  coverImage: '/images/history/cape-verde.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1975 to Present',
  capital: 'Praia',
  keyLeaders: [
    'Amílcar Cabral',
    'Aristides Pereira',
    'Pedro Pires',
    'José Maria Neves',
  ],
  governingParty: 'Movement for Democracy (MpD)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.governo.cv/',
  overviewText: `Cabo Verde shares its anti-colonial liberation heritage directly with Guinea-Bissau through **Amílcar Cabral** and the **PAIGC**, winning independence from Portuguese fascism in July 1975 before building strong literacy and healthcare indicators while confronting severe island drought and tourism/remittance dependency.

Populated through the Portuguese transatlantic slave trade as a maritime slave depot, Cabo Verde suffered centuries of colonial neglect and catastrophic famines (killing tens of thousands in the 1940s while Lisbon shipped agricultural exports abroad). Cape Verdean cadres alongside **Amílcar Cabral** co-founded the **PAIGC** in 1956, mobilizing both mainland Guinea-Bissau and the archipelago against Portuguese rule until the 1974 Carnation Revolution forced decolonization.

Under President **Aristides Pereira** and Prime Minister **Pedro Pires** (1975 to 1991), the PAICV carried out land-tenancy reform (*parceria* abolition), reforestation, universal literacy drives, and primary healthcare expansion. Following multiparty transition and market liberalization in 1991, Cabo Verde became reliant on European tourism, diaspora remittances, and EU security partnerships.`,

  contradictions: [
    'Heavy dependence on European beach tourism and diaspora remittances leaves island workers vulnerable to global travel downturns and imported food inflation.',
    'Arid volcanic terrain and severe droughts force Cabo Verde to import over 80 percent of its food and desalinate seawater at high energy cost.',
    'High youth unemployment on outer islands drives ongoing emigration to Europe and the United States.',
    'Rising foreign real estate investment in Sal and Boa Vista resorts inflates coastal land prices for local workers.'
  ],

  quickFacts: [
    { label: 'Colonial Famines (1940s)', value: 'Portuguese neglect during droughts killed tens of thousands while Lisbon taxed islanders [1]' },
    { label: 'PAIGC Joint Liberation', value: 'Amílcar Cabral united Cabo Verde and Guinea-Bissau in a shared anti-colonial struggle [1]' },
    { label: 'Post-1975 Social Gains', value: 'Abolished sharecropping, planted millions of drought-resistant trees, and raised literacy [2]' },
    { label: 'Remittance and Tourism Economy', value: 'More Cape Verdeans live in the diaspora than on the islands, powering remittances [2]' },
  ],

  timeline: [
    {
      id: 'cape-verde-1462-slave-depot-paigc',
      title: '1. 1462 to 1975: Slave Entrepôt, Colonial Famines, and the PAIGC',
      period: '1462 to 1975',
      categoryTag: 'pre-revolution',
      summary: 'Portuguese slave depot; 1940s colonial famines; Amílcar Cabral organizes PAIGC toward 1975 independence.',
      details: `Settled by Portugal in the 1460s as a hub of the enslaved African trade, Cabo Verde endured rigid plantation hierarchy and devastating droughts. In the 1940s, Salazar's fascist regime left tens of thousands to starve rather than organize famine relief. [1]

Born of Cape Verdean heritage, **Amílcar Cabral** co-founded the **PAIGC** in 1956, organizing underground cells in Praia and Mindelo while leading the mainland guerrilla war in Guinea-Bissau that toppled Portuguese colonialism in 1974 to 1975. [1]`,
      keyFigures: ['Amílcar Cabral', 'Aristides Pereira'],
      citationIds: [1],
    },
    {
      id: 'cape-verde-1975-paicv-social-reforms',
      title: '2. 1975 to 1990: One-Party Reconstruction, Land Reform, and Literacy',
      period: '1975 to 1990',
      categoryTag: 'policies',
      summary: 'Aristides Pereira and Pedro Pires abolish sharecropping, build clinics, and expand schooling.',
      details: `Achieving independence in July 1975, President **Aristides Pereira** and Prime Minister **Pedro Pires** (forming the **PAICV** after the 1980 Guinea-Bissau coup split the bi-national party) abolished feudal *parceria* sharecropping, launched soil-conservation and reforestation brigades, and dramatically lowered infant mortality and illiteracy with Cuban and Nordic solidarity. [2]`,
      keyFigures: ['Aristides Pereira', 'Pedro Pires'],
      citationIds: [2],
    },
    {
      id: 'cape-verde-1991-tourism-remittances-present',
      title: '3. 1991 to Present: Market Liberalization, Resort Tourism, and Diaspora Reliance',
      period: '1991 to Present',
      categoryTag: 'challenges',
      summary: '1991 multiparty privatization; European resort enclaves expand alongside youth unemployment.',
      details: `In 1991, the Movement for Democracy (MpD) won multiparty elections and privatized public shipping, banks, and telecoms while courting European all-inclusive resort chains. Though Cabo Verde achieved strong human-development indicators relative to regional peers, reliance on foreign tourism and imported food keeps local workers exposed to global crises. [2]`,
      keyFigures: ['Carlos Veiga', 'José Maria Neves'],
      citationIds: [2],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Basil Davidson, The Fortunate Isles: A Study in African Transformation (Cabo Verde)',
      publisher: 'Africa World Press',
      year: '1989',
      excerpt: 'Documents colonial famines, PAIGC liberation politics, and post-1975 land and literacy reforms.',
    },
    {
      id: 2,
      label: 'Richard Lobban, Cape Verde: Crioulo Colony to Independent Nation',
      publisher: 'Westview Press',
      year: '1995',
      excerpt: 'Analyzes PAICV social programs, 1991 liberalization, and diaspora remittance economy.',
    },
  ],
};
