import type { CountryData } from '../types';

export const madagascarData: CountryData = {
  id: 'madagascar',
  name: 'Madagascar',
  shortName: 'Madagascar',
  flagEmoji: '🇲🇬',
  flagUrl: '/images/flags/madagascar.svg',
  coverImage: '/images/history/madagascar.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Antananarivo',
  keyLeaders: [
    'Gisèle Rabesahala',
    'Didier Ratsiraka',
    'Monja Jaona',
    'Andry Rajoelina',
  ],
  governingParty: 'TGV (Young Malagasies Determined)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.gov.mg/',
  overviewText: `Madagascar's post-colonial history features the heroic **1947 Anti-Colonial Uprising** crushed with immense French brutality, the **1972 Rotaka** student-worker revolution, and the **1975 to 1991 Democratic Republic of Madagascar** (an African socialist experiment led by **Didier Ratsiraka** and supported by pioneering Marxist-feminist **Gisèle Rabesahala**) before IMF structural adjustment forced privatization.

After French colonial invasion in 1895 destroyed the Merina Kingdom, Paris imposed forced *SMOTIG* labor and drained vanilla, coffee, and graphite exports. When Malagasy nationalists rose up in **1947**, French colonial troops massacred tens of thousands of civilians. Although formal independence arrived in 1960, French monopolies and military bases remained until the **1972 Rotaka** general strikes ousted the neo-colonial regime.

In 1975, Didier Ratsiraka proclaimed the **Charter of the Malagasy Socialist Revolution**, nationalizing French banks, insurers, and shipping, closing French military bases, expanding rural literacy (under Culture Minister **Gisèle Rabesahala**), and backing Southern African liberation. However, 1980s debt shocks and IMF austerity dismantled socialist planning in 1991, leaving Madagascar today battling severe poverty, foreign mining enclaves, and climate famine in the south.`,

  contradictions: [
    'Foreign mining corporations (including QMM/Rio Tinto ilmenite and Ambatovy nickel-cobalt) extract mineral wealth while local rural communities face land loss and severe poverty.',
    'IMF and World Bank structural adjustment since the 1980s privatized state enterprises and starved rural roads, schools, and clinics.',
    'Frequent political coups and elite factional struggles in Antananarivo fail to address rural agrarian crisis.',
    'Acute climate droughts in southern Madagascar (the Kere famine) punish a population with negligible carbon emissions.'
  ],

  quickFacts: [
    { label: '1947 Anti-Colonial Uprising', value: 'French colonial forces killed tens of thousands crushing the MDRM liberation revolt [1]' },
    { label: '1972 Rotaka Revolution', value: 'Student and worker general strikes forced out French military bases and neo-colonial rule [2]' },
    { label: 'Democratic Republic (1975 to 1991)', value: 'Nationalized French banks and trading houses under the Charter of the Malagasy Socialist Revolution [2]' },
    { label: 'Gisèle Rabesahala', value: 'First Malagasy woman cabinet minister and Marxist-Leninist leader of the AKFM party [3]' },
  ],

  timeline: [
    {
      id: 'madagascar-1895-french-1947-revolt',
      title: '1. 1895 to 1960: French Colonization, Forced Labor, and the 1947 Uprising',
      period: '1895 to 1960',
      categoryTag: 'pre-revolution',
      summary: 'French conquest abolishes Merina sovereignty; 1947 anti-colonial insurrection brutally suppressed.',
      details: `France invaded Madagascar in 1895, exiling Queen Ranavalona III and imposing forced labor (*corvée* and *SMOTIG*) to build railways and ports for French trading houses. Malagasy dockers and peasants formed early anti-colonial networks, with **Gisèle Rabesahala** organizing workers and political prisoners' solidarity. [1]

In March 1947, patriots launched a nationwide armed uprising against French rule. Paris deployed colonial Senegalese and French troops in a ruthless counterinsurgency involving summary executions and villages burned from the air, killing tens of thousands before granting formal independence in 1960 under a French-aligned administration. [1]`,
      keyFigures: ['Jean Ralaimongo', 'Gisèle Rabesahala', 'Joseph Raseta'],
      citationIds: [1],
    },
    {
      id: 'madagascar-1972-rotaka-socialist-charter',
      title: '2. 1972 to 1990: The Rotaka Uprising and Socialist Republic (1975 to 1991)',
      period: '1972 to 1990',
      categoryTag: 'revolution',
      summary: '1972 strikes oust neo-colonial regime; Ratsiraka nationalizes French banks and pursues Malagasy socialism.',
      details: `In May 1972, students and workers launched the **Rotaka** general strike against French cultural and economic domination, forcing out pro-French President Philibert Tsiranana. By 1975, **Didier Ratsiraka** proclaimed the **Democratic Republic of Madagascar**, adopting the Charter of the Malagasy Socialist Revolution (*Boky Mena*). [2]

Allied with the Marxist-Leninist **AKFM** (led by **Gisèle Rabesahala**, who served as Minister of Culture and Revolutionary Art) and backed by Soviet and DPRK cooperation, the state expelled French military bases from Diego Suarez, nationalized French banks, insurance, and export houses, and dramatically expanded primary schools and Malagasy-language education. [2][3]`,
      keyFigures: ['Didier Ratsiraka', 'Gisèle Rabesahala', 'Monja Jaona'],
      citationIds: [2, 3],
    },
    {
      id: 'madagascar-1991-imf-mining-present',
      title: '3. 1991 to Present: IMF Structural Adjustment, Foreign Mining, and Climate Crisis',
      period: '1991 to Present',
      categoryTag: 'challenges',
      summary: 'Debt crisis forces 1991 market privatization; 2009 coup; foreign mining and southern climate droughts.',
      details: `Following 1980s global interest rate shocks and Western credit pressure, Madagascar entered IMF structural adjustment, culminating in 1991 protests that ended the socialist republic and ushered in sweeping privatization of state banks, Air Madagascar, and agricultural boards. [2]

Recurring political crises (including the 2009 military-backed ouster of Marc Ravalomanana) left rural infrastructure decaying while multinational conglomerates such as Rio Tinto (QMM) and Ambatovy secured lucrative mineral extraction zones. Today, over three-quarters of Malagasies live in extreme poverty while southern regions suffer acute climate-induced famine. [4]`,
      keyFigures: ['Marc Ravalomanana', 'Andry Rajoelina'],
      citationIds: [2, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Jennifer Cole, Forget Colonialism? Sacrifice and the Art of Memory in Madagascar (1947 Uprising)',
      publisher: 'University of California Press',
      year: '2001',
      excerpt: 'Documents the 1947 anti-colonial insurrection and French colonial massacres.',
    },
    {
      id: 2,
      label: 'Maureen Covell, Madagascar: Politics, Economics and Society (Marxist Regimes Series)',
      publisher: 'Frances Pinter',
      year: '1987',
      excerpt: 'Detailed study of the 1972 Rotaka, Didier Ratsiraka\'s Boky Mena, and socialist nationalizations.',
    },
    {
      id: 3,
      label: 'UNESCO: Women in African History: Gisèle Rabesahala',
      url: 'https://en.unesco.org/',
      publisher: 'UNESCO',
      year: '2014',
      excerpt: 'Biography of pioneering Malagasy Marxist-Leninist organizer and Culture Minister Gisèle Rabesahala.',
    },
    {
      id: 4,
      label: 'World Bank and Amnesty International: Madagascar Poverty, Mining, and Southern Climate Famine',
      url: 'https://www.amnesty.org/',
      publisher: 'Amnesty International',
      year: '2022',
      excerpt: 'Documents climate-driven hunger in southern Madagascar and foreign extractive pressures.',
    },
  ],
};
