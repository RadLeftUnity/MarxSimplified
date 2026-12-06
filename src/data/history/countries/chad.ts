import type { CountryData } from '../types';

export const chadData: CountryData = {
  id: 'chad',
  name: 'Chad',
  shortName: 'Chad',
  flagEmoji: '🇹🇩',
  flagUrl: '/images/flags/chad.svg',
  coverImage: '/images/history/chad.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: "N'Djamena",
  keyLeaders: [
    'François Tombalbaye',
    'Ibrahim Abatcha (FROLINAT)',
    'Goukouni Oueddei',
    'Idriss Déby',
    'Mahamat Idriss Déby',
  ],
  governingParty: 'Patriotic Salvation Movement (MPS)',
  governingIdeology: 'Capitalism (Military-Backed Republic)',
  isHistoricState: false,
  officialGovUrl: 'https://presidence.td/',
  overviewText: `Chad has served for over sixty years as France's central **Françafrique** military garrison in Central Africa, where Paris repeatedly intervened with airstrikes and troops to install or rescue compliant strongmen while ExxonMobil and foreign oil firms extracted Doba basin crude.

Colonized as part of French Equatorial Africa, Chad was subjected to forced cotton cultivation (*Cotonfran*) and conscripted labor for the deadly Congo-Ocean Railway. After independence in 1960, François Tombalbaye's southern-dominated regime taxed northern pastoralists heavily, sparking the 1966 founding of **FROLINAT** (National Liberation Front of Chad) in Sudan by socialist organizer **Ibrahim Abatcha**.

France intervened militarily in 1968, 1978, 1983 (Operation Manta), and 1986 (Operation Épervier) to block Libyan-backed factions, installing Hissène Habré (a CIA- and French-backed dictator convicted of crimes against humanity) and later **Idriss Déby** (1990 to 2021). Despite Doba oil exports starting in 2003, Chad remains one of the world's most impoverished nations; in November 2024, N'Djamena abruptly terminated its defense pact with France, signaling a major shift away from French military basing.`,

  contradictions: [
    'ExxonMobil, Petronas, and later Chinese and regional oil consortia extracted Doba basin petroleum while over 80 percent of Chadians lack electricity.',
    'Membership in the Central African CFA franc zone ties Chadian monetary reserves to the French Treasury.',
    'Decades of French-backed military regimes funneled oil revenues into weapons and patronage rather than rural clinics and schools.',
    'Lake Chad\'s shrinkage and Sahel climate droughts severely threaten fishing, herding, and farming livelihoods.'
  ],

  quickFacts: [
    { label: 'FROLINAT Insurgency (1966)', value: 'Ibrahim Abatcha launched anti-colonial and anti-tax rebellion in northern and central Chad [1]' },
    { label: 'Operation Épervier (1986 to 2014)', value: 'Permanent French air and troop base in N\'Djamena shielded Habré and Idriss Déby [2]' },
    { label: 'Doba Oil Pipeline (2003)', value: 'World Bank-backed ExxonMobil pipeline exported crude via Cameroon without alleviating poverty [2]' },
    { label: '2024 French Pact Termination', value: 'Chad ended its military defense agreement with France in November 2024 [3]' },
  ],

  timeline: [
    {
      id: 'chad-1900-cotton-frolinat',
      title: '1. 1900 to 1979: Forced Cotton, French Bases, and FROLINAT',
      period: '1900 to 1979',
      categoryTag: 'pre-revolution',
      summary: 'French Cotonfran forced cotton; 1966 FROLINAT uprising; French military interventions defend N\'Djamena.',
      details: `Under French Equatorial Africa, southern Chad was turned into a forced cotton monocrop zone (*Cotonfran*), while thousands of Chadians were conscripted to build the Congo-Ocean Railway or fight in French colonial wars. After 1960 independence, heavy livestock taxes triggered northern revolts led by **Ibrahim Abatcha's FROLINAT** (1966). [1]

France deployed paratroopers repeatedly from 1968 onward to prop up Tombalbaye and later governments, turning Chad into a cold-war proxy battlefield involving French, US, and Libyan forces. [1]`,
      keyFigures: ['François Tombalbaye', 'Ibrahim Abatcha', 'Goukouni Oueddei'],
      citationIds: [1],
    },
    {
      id: 'chad-1982-habre-deby-oil',
      title: '2. 1982 to 2020: Habré\'s Terror, Idriss Déby, and Doba Oil Extraction',
      period: '1982 to 2020',
      categoryTag: 'challenges',
      summary: 'CIA and France back Hissène Habré; Idriss Déby takes power (1990); ExxonMobil exports Doba oil.',
      details: `Backed by CIA funds and French weapons against Libya, **Hissène Habré** seized power in 1982 and murdered an estimated 40,000 political opponents before Paris shifted support to **Idriss Déby** in 1990. [2]

When ExxonMobil and the World Bank opened the Doba oilfields and Chad-Cameroon pipeline in 2003, promised poverty-reduction funds were quickly diverted into weapons purchases to crush rebellions, while French **Operation Épervier** jets saved Déby's palace in 2008. [2]`,
      keyFigures: ['Hissène Habré', 'Idriss Déby'],
      citationIds: [2],
    },
    {
      id: 'chad-2021-dynasty-french-exit',
      title: '3. 2021 to Present: Dynastic Succession and Ending French Defense Pacts',
      period: '2021 to Present',
      categoryTag: 'challenges',
      summary: 'Mahamat Déby succeeds slain father in 2021 coup; protests crushed (2022); 2024 end of French military pact.',
      details: `After Idriss Déby was killed at the front in April 2021, his son **Mahamat Idriss Déby** dissolved parliament with French diplomatic backing and later crushed October 2022 pro-democracy protests with lethal force. [3]

Yet amid growing regional anti-French sentiment across the Sahel, N'Djamena surprised Paris in November 2024 by terminating its colonial-era defense cooperation agreement and demanding the withdrawal of French military forces from Chad. [3]`,
      keyFigures: ['Mahamat Idriss Déby', 'Succès Masra'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Robert Buijtenhuijs, Le Frolinat et les révoltes populaires du Tchad, 1965 to 1976',
      publisher: 'Mouton',
      year: '1978',
      excerpt: 'Historical study of FROLINAT, Ibrahim Abatcha, and northern anti-colonial resistance.',
    },
    {
      id: 2,
      label: 'Human Rights Watch and Celestine N. Musembi: Hissène Habré, Operation Épervier, and Doba Oil',
      publisher: 'HRW / ROAPE',
      year: '2016',
      excerpt: 'Documents US/French backing of Habré, Idriss Déby\'s regime, and oil-revenue diversion.',
    },
    {
      id: 3,
      label: 'Africanews and ROAPE: Chad Terminates French Defense Pact (2024)',
      url: 'https://roape.net/',
      publisher: 'ROAPE',
      year: '2024',
      excerpt: 'Analyzes Chad\'s post-2021 transition and the November 2024 end of French military basing.',
    },
  ],
};
