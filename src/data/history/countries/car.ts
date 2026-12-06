import type { CountryData } from '../types';

export const carData: CountryData = {
  id: 'car',
  name: 'Central African Republic',
  shortName: 'Central African Rep.',
  flagEmoji: '🇨🇫',
  flagUrl: '/images/flags/car.svg',
  coverImage: '/images/history/car.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Bangui',
  keyLeaders: [
    'Barthélemy Boganda',
    'David Dacko',
    'Jean-Bédel Bokassa',
    'Faustin-Archange Touadéra',
  ],
  governingParty: 'United Hearts Movement (MCU)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.cf/',
  overviewText: `The Central African Republic (CAR) endured some of the most ruthless concessionary-company atrocities of French colonialism in **Ubangi-Shari**, followed by post-independence **Françafrique** manipulation under **Jean-Bédel Bokassa**, France's 1979 **Operation Barracuda** regime change, and decades of resource conflict over diamonds and gold.

From 1899 onward, Paris handed huge swaths of Ubangi-Shari to private French concession companies (*Compagnie Forestière Sangha-Oubangui*), which used hostage-taking and forced labor to extract wild rubber and cotton, sparking the 1928 to 1931 **Kongo-Wara** ("War of the Hoe Handle") anti-colonial rebellion led by Karnu. Founding nationalist **Barthélemy Boganda** died in a mysterious 1959 plane crash just before 1960 independence.

In 1966, **Jean-Bédel Bokassa** seized power, later crowning himself "Emperor" with French President Giscard d'Estaing's backing in exchange for diamonds and Bakouma uranium, before French commandos overthrew him in **Operation Barracuda** (1979) when he leaned toward Libya. After repeated French interventions and a 2013 civil war, Bangui broke with French military basing and turned to Russian and Chinese security and mining partnerships.`,

  contradictions: [
    'Rich alluvial diamond, gold, and timber reserves are smuggled or extracted by foreign armed and corporate actors while public schools and roads barely exist outside Bangui.',
    'Membership in the Central African CFA franc zone ties currency reserves to Paris.',
    'Decades of French Françafrique coups and post-2013 militia fragmentation left most rural towns reliant on foreign security forces.',
    'Severe healthcare and literacy deficits persist across interior prefectures.'
  ],

  quickFacts: [
    { label: '1928 Kongo-Wara Rebellion', value: 'Largest anti-colonial uprising in French Equatorial Africa against forced rubber and cotton labor [1]' },
    { label: 'Barthélemy Boganda (1959)', value: 'Pan-Africanist founder of the Republic killed in a suspicious pre-independence plane crash [1]' },
    { label: 'Operation Barracuda (1979)', value: 'French paratroopers flew into Bangui to depose Bokassa and reinstall David Dacko [2]' },
    { label: 'French Troop Exit (2022)', value: 'Bangui ended French military presence while partnering with Russian and Chinese actors [3]' },
  ],

  timeline: [
    {
      id: 'car-1899-concession-kongo-wara',
      title: '1. 1899 to 1959: French Concessionary Terror, Kongo-Wara, and Boganda',
      period: '1899 to 1959',
      categoryTag: 'pre-revolution',
      summary: 'French rubber companies devastate Ubangi-Shari; 1928 Kongo-Wara revolt; 1959 death of Barthélemy Boganda.',
      details: `French colonialism divided Ubangi-Shari among private monopoly companies that forced villagers to harvest wild rubber and build the Congo-Ocean Railway, killing tens of thousands (documented by André Gide in *Voyage au Congo*). From 1928 to 1931, **Karnu** led the **Kongo-Wara** peasant insurrection across western Ubangi-Shari until French troops crushed it. [1]

In the 1950s, **Barthélemy Boganda** united workers and farmers in **MESAN** to demand independence and a united Central African republic, dying in an unexplained March 1959 plane crash one year before independence. [1]`,
      keyFigures: ['Karnu', 'Barthélemy Boganda'],
      citationIds: [1],
    },
    {
      id: 'car-1966-bokassa-barracuda',
      title: '2. 1966 to 2012: Bokassa, Operation Barracuda, and Françafrique Instability',
      period: '1966 to 2012',
      categoryTag: 'challenges',
      summary: 'Bokassa rules with French backing until 1979 Operation Barracuda; 1990s IMF austerity and coups.',
      details: `Colonel **Jean-Bédel Bokassa** seized power in 1966, staging a lavish 1977 imperial coronation largely financed by France while supplying diamonds to Paris elites. After Bokassa massacred protesting schoolchildren in 1979 and flirted with Libya, French troops launched **Operation Barracuda**, deposing him and reinstalling David Dacko. [2]

Repeated mutinies, IMF structural adjustment, and coups (Ange-Félix Patassé, François Bozizé) kept the state weak while French companies such as Areva eyed Bakouma uranium. [2]`,
      keyFigures: ['Jean-Bédel Bokassa', 'David Dacko', 'François Bozizé'],
      citationIds: [2],
    },
    {
      id: 'car-2013-civil-war-present',
      title: '3. 2013 to Present: Civil War, French Departure, and Multipolar Realignment',
      period: '2013 to Present',
      categoryTag: 'challenges',
      summary: '2013 Séléka-Anti-balaka war; French Sangaris fails to stabilize; Bangui turns to Russian and Chinese partners.',
      details: `In 2013, Séléka rebels ousted Bozizé, sparking brutal sectarian violence with Anti-balaka militias and displacing over a million people. France's Operation Sangaris intervened from 2013 to 2016 without disarming rural diamond-mining militias. [3]

Elected in 2016, **Faustin-Archange Touadéra** broke with Paris's security monopoly, securing UN arms-embargo exemptions and partnering with Russian security instructors and Chinese mining firms to retake major towns, leading the last French soldiers to depart in 2022. [3]`,
      keyFigures: ['Faustin-Archange Touadéra'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Pierre Kalck, Central African Republic: A Failure in De-Colonisation (Kongo-Wara and Boganda)',
      publisher: 'Pall Mall Press',
      year: '1971',
      excerpt: 'Covers French concessionary atrocities, the 1928 Kongo-Wara revolt, and Barthélemy Boganda.',
    },
    {
      id: 2,
      label: 'François-Xavier Verschave, La Françafrique (Bokassa and Operation Barracuda)',
      publisher: 'Stock',
      year: '1998',
      excerpt: 'Documents French diamond politics, Bokassa\'s rise, and the 1979 Operation Barracuda intervention.',
    },
    {
      id: 3,
      label: 'International Crisis Group and ROAPE: CAR\'s Post-2013 Conflict and French Withdrawal',
      url: 'https://roape.net/',
      publisher: 'ROAPE / ICG',
      year: '2024',
      excerpt: 'Analyzes diamond/gold militias, French departure, and Bangui\'s new security partnerships.',
    },
  ],
};
