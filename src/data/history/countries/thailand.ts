import type { CountryData } from '../types';

export const thailandData: CountryData = {
  id: 'thailand',
  name: 'Thailand',
  shortName: 'Thailand',
  flagEmoji: '🇹🇭',
  flagUrl: '/images/flags/thailand.svg',
  coverImage: '/images/history/thailand.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1932 to Present',
  capital: 'Bangkok',
  keyLeaders: [
    'Pridi Banomyong',
    'Chit Phumisak',
    'Thaksin Shinawatra',
    'Pita Limjaroenrat',
  ],
  governingParty: 'Pheu Thai Coalition (Military-Monarchy Guarded)',
  governingIdeology: 'Capitalism (Monarchy-Military-Oligarchy)',
  isHistoricState: false,
  officialGovUrl: 'https://www.thaigov.go.th/',
  overviewText: `Never formally colonized by Europe yet subordinated to semi-colonial British trade treaties (the 1855 Bowring Treaty), Thailand developed a powerful **monarchy-military-conglomerate** ruling bloc backed closely by Washington during the Vietnam War, repeatedly crushing student, worker, and communist movements through coups and massacres.

Following the **1932 Siamese Revolution** led by **Pridi Banomyong**, which ended absolute monarchy, right-wing generals backed by the US Cold War apparatus ousted Pridi and turned Thailand into a massive **Pentagon airbase platform** (U-Tapao, Korat, Nakhon Phanom) used to carpet-bomb Vietnam, Laos, and Cambodia. When students and workers toppled the military junta in **October 1973**, strikes and peasant unions surged until fascist royalist militias and troops slaughtered students in the **1976 Thammasat University Massacre**, driving thousands of youth to join the **Communist Party of Thailand (CPT)** rural guerrilla struggle.

In the 1997 Asian Financial Crisis, IMF austerity ruined small firms while enabling **Thaksin Shinawatra** to win rural support via universal healthcare ("30-baht scheme") and village credit, only for royalist military coups in 2006 and 2014 and 2024 court dissolutions of the Move Forward Party to block structural democratic reform.`,

  contradictions: [
    'The military, royalist bureaucracy, and giant family conglomerates (CP Group, Red Bull, ThaiBev) preserve immense wealth and lèse-majesté censorship.',
    'Export-oriented auto, electronics, and tourism sectors rely on low-wage Thai and migrant Burmese/Cambodian workers with weak union rights.',
    'Repeated judicial coups and party dissolutions (including dissolving the election-winning Move Forward Party in 2024) overturn popular votes.',
    'Extreme wealth concentration in Bangkok contrasts with indebted Isan and northern rural farming households.'
  ],

  quickFacts: [
    { label: 'US Vietnam War Bases', value: 'Thailand hosted 50,000+ US troops and B-52 airbases bombing Indochina (1964 to 1975) [1]' },
    { label: '1976 Thammasat Massacre', value: 'Royalist militias and police lynched and shot protesting students in Bangkok, sparking CPT growth [2]' },
    { label: 'Thaksin\'s 30-Baht Healthcare', value: 'Universal healthcare and rural debt relief won massive working-class support before 2006/2014 coups [3]' },
    { label: '2020 Youth Movement', value: 'Mass student and worker protests challenged military rule and royal lèse-majesté laws [3]' },
  ],

  timeline: [
    {
      id: 'thailand-1932-us-bases-thammasat',
      title: '1. 1932 to 1980: 1932 Revolution, US Vietnam Bases, and the 1976 Thammasat Massacre',
      period: '1932 to 1980',
      categoryTag: 'pre-revolution',
      summary: '1932 end of absolute monarchy; Cold War US B-52 bases; 1973 uprising crushed by 1976 Thammasat massacre.',
      details: `In 1932, civilian reformer **Pridi Banomyong** and military officers ended absolute monarchy, though Pridi's socialist-leaning economic plan was quickly branded "communist" and blocked. After WWII, Washington poured billions into Field Marshal Sarit Thanarat and Thanom Kittikachorn, turning Thailand into a key **US airbase** for bombing Vietnam, Laos, and Cambodia while assassinating Marxist poet **Chit Phumisak** in 1966. [1]

In October 1973, half a million students and workers toppled the junta, unleashing three years of militant strikes and land-rent protests. On October 6, 1976, police and far-right Village Scouts stormed **Thammasat University**, lynching and burning students alive and driving thousands into the **Communist Party of Thailand (CPT)** until 1980s amnesties ended the insurgency. [2]`,
      keyFigures: ['Pridi Banomyong', 'Chit Phumisak', 'Thanom Kittikachorn'],
      citationIds: [1, 2],
    },
    {
      id: 'thailand-1997-thaksin-coups-2014',
      title: '2. 1997 to 2019: IMF Crisis, Thaksin\'s Rural Reforms, and Royalist Military Coups',
      period: '1997 to 2019',
      categoryTag: 'challenges',
      summary: '1997 financial crash sparks IMF austerity; Thaksin wins rural majority; 2006 and 2014 coups oust Pheu Thai.',
      details: `Triggered in Bangkok in July 1997, the Asian Financial Crisis brought harsh IMF austerity. Telecom billionaire **Thaksin Shinawatra** forged a cross-class populist coalition in 2001, introducing universal 30-baht healthcare and village microcredit that won overwhelming northern and northeastern **Red Shirt** loyalty. [3]

Fearing loss of royalist-military hegemony, Bangkok elites backed the 2006 military coup, the bloody 2010 crackdown on Red Shirt barricades in Bangkok (killing ~90), and General Prayut Chan-o-cha's **2014 coup**. [3]`,
      keyFigures: ['Thaksin Shinawatra', 'Yingluck Shinawatra', 'Prayut Chan-o-cha'],
      citationIds: [3],
    },
    {
      id: 'thailand-2020-youth-move-forward-present',
      title: '3. 2020 to Present: Youth Protests and Judicial Suppression of Move Forward',
      period: '2020 to Present',
      categoryTag: 'challenges',
      summary: '2020 youth protests break taboos on monarchy; 2024 court dissolves Move Forward Party.',
      details: `In 2020, hundreds of thousands of Thai youth and workers filled Bangkok streets demanding military exit, a new constitution, and reform of the monarchy's wealth and *lèse-majesté* Article 112 law, resulting in hundreds of prosecutions. [3]

In 2023, the reformist **Move Forward Party** won first place, only to be blocked by the military-appointed Senate and **dissolved by the Constitutional Court in August 2024**, leaving Pheu Thai governing in an uneasy compromise with old military-royalist elites. [3]`,
      keyFigures: ['Pita Limjaroenrat', 'Paetongtarn Shinawatra'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Chris Baker and Pasuk Phongpaichit, A History of Thailand (1932 Revolution and US Cold War Bases)',
      publisher: 'Cambridge University Press',
      year: '2022',
      excerpt: 'Covers Pridi Banomyong, US Vietnam-War military basing, and 1997 IMF crisis.',
    },
    {
      id: 2,
      label: 'Thongchai Winichakul, Moments of Silence: The Unforgetting of the October 6, 1976 Massacre in Bangkok',
      publisher: 'University of Hawaii Press',
      year: '2020',
      excerpt: 'Documents the 1976 Thammasat University massacre and the CPT rural insurgency.',
    },
    {
      id: 3,
      label: 'Giles Ji Ungpakorn and New Left Review: Thailand\'s Red Shirts, 2014 Coup, and 2020 Youth Protests',
      url: 'https://newleftreview.org/',
      publisher: 'New Left Review',
      year: '2024',
      excerpt: 'Marxist class analysis of Thai royalist-military coups, Thaksin, and Move Forward\'s 2024 dissolution.',
    },
  ],
};
