import type { CountryData } from '../types';

export const gabonData: CountryData = {
  id: 'gabon',
  name: 'Gabon',
  shortName: 'Gabon',
  flagEmoji: '🇬🇦',
  flagUrl: '/images/flags/gabon.svg',
  coverImage: '/images/history/gabon.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Libreville',
  keyLeaders: [
    'Léon M\'ba',
    'Omar Bongo',
    'Ali Bongo Ondimba',
    'Brice Oligui Nguema',
  ],
  governingParty: 'CTRI Transitional Government',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://presidence.ga/',
  overviewText: `Gabon served for nearly sixty years as the crown jewel of France's **Françafrique** system: a tiny, oil-, manganese-, and timber-rich equatorial nation where French paratroopers rescued a compliant regime in 1964 and French oil giant **Elf Aquitaine** effectively handpicked and funded the **Bongo family dynasty (1967 to 2023)**.

Colonized by France in the late nineteenth century, Gabon was exploited for okoumé timber and later vast offshore oil, Comilog manganese, and Mounana uranium. When nationalist military officers briefly overthrew French-aligned President Léon M'ba in February 1964, French paratroopers flew in within hours under President de Gaulle's orders to crush the coup and reinstall M'ba.

In 1967, Paris installed **Omar Bongo**, who ruled for 42 years, turning Gabon into the main cash cow for French political parties via Elf Aquitaine slush funds while hosting a permanent French military base in Libreville. When Omar Bongo died in 2009, his son **Ali Bongo** inherited the presidency, facing fierce 2016 protests before the military ousted the Bongo dynasty in August 2023.`,

  contradictions: [
    'Despite high nominal per-capita oil and manganese GDP, roughly a third of Gabonese live in poverty with high youth unemployment and crumbling rural clinics.',
    'French corporations (TotalEnergies, Eramet/Comilog) dominated oil and manganese extraction for decades while repatriating super-profits.',
    'Membership in the Central African CFA franc zone binds Gabon\'s monetary policy to Paris.',
    'Over-reliance on raw oil, manganese, and timber exports leaves Libreville dependent on imported food.'
  ],

  quickFacts: [
    { label: '1964 French Intervention', value: 'French paratroopers crushed a 1964 coup in Libreville to keep Léon M\'ba in power [1]' },
    { label: 'Elf Aquitaine Slush Funds', value: 'French state oil giant funded Omar Bongo and secretly recycled petrodollars to French politicians [2]' },
    { label: '56-Year Bongo Dynasty', value: 'Omar Bongo (1967 to 2009) and Ali Bongo (2009 to 2023) ruled Gabon with French support [2]' },
    { label: 'August 2023 Coup', value: 'General Brice Oligui Nguema ended Bongo family rule amid disputed election protests [3]' },
  ],

  timeline: [
    {
      id: 'gabon-1960-1964-french-paratroopers',
      title: '1. 1960 to 1967: Timber, Uranium, and the 1964 French Military Intervention',
      period: '1960 to 1967',
      categoryTag: 'pre-revolution',
      summary: '1960 independence; 1964 French paratroopers crush coup against Léon M\'ba; Omar Bongo installed (1967).',
      details: `At independence in 1960, French firms retained tight control over Gabon's okoumé forests, Moanda manganese, and Mounana uranium (crucial to France's new nuclear weapons program). When reformist officers briefly deposed authoritarian President **Léon M'ba** in February 1964, French paratroopers stormed Libreville to restore M'ba and install a permanent French garrison. [1]

After M'ba's death in 1967, French intelligence chief Jacques Foccart backed young **Omar Bongo** as president. [1]`,
      keyFigures: ['Léon M\'ba', 'Jean-Hilaire Aubame', 'Omar Bongo'],
      citationIds: [1],
    },
    {
      id: 'gabon-1967-elf-aquitaine-bongo',
      title: '2. 1967 to 2022: Elf Aquitaine, Françafrique, and the Bongo Dynasty',
      period: '1967 to 2022',
      categoryTag: 'challenges',
      summary: 'Omar Bongo and Elf Aquitaine siphon oil billions; 2009 Ali Bongo succession and 2016 crackdown.',
      details: `For four decades, **Omar Bongo** presided over a classic neo-colonial petro-state: French oil giant **Elf Aquitaine** (later TotalEnergies) pumped offshore crude while channeling secret commissions into Bongo's Paris real estate empire and French election campaigns. [2]

When Omar Bongo died in 2009, his son **Ali Bongo** took power amid widespread fraud allegations, and after disputed 2016 elections, security forces stormed opposition headquarters in Libreville, killing dozens while Paris looked away. [2]`,
      keyFigures: ['Omar Bongo', 'Ali Bongo Ondimba', 'Jean Ping'],
      citationIds: [2],
    },
    {
      id: 'gabon-2023-coup-present',
      title: '3. 2023 to Present: Fall of the Bongo Dynasty and Resource Renegotiation',
      period: '2023 to Present',
      categoryTag: 'policies',
      summary: 'August 2023 military takeover ends 56-year Bongo rule; state buys back Assala oil assets.',
      details: `In August 2023, minutes after Ali Bongo was declared winner of a flawed election, Republican Guard commander **Brice Oligui Nguema** led a bloodless military takeover cheered by crowds in Libreville, ending 56 years of Bongo family rule. [3]

Unlike the Sahel states, Libreville maintained diplomatic ties with Paris while moving to purchase Carlyle's Assala Energy oil assets into the national Gabon Oil Company and pledging constitutional elections and public infrastructure repairs. [3]`,
      keyFigures: ['Brice Oligui Nguema', 'Raymond Ndong Sima'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Douglas Yates, The Rentier State in Africa: Oil Rent Dependency and Neocolonialism in the Republic of Gabon',
      publisher: 'Africa World Press',
      year: '1996',
      excerpt: 'Analyzes the 1964 French intervention, Elf Aquitaine oil rents, and Omar Bongo\'s state.',
    },
    {
      id: 2,
      label: 'François-Xavier Verschave, Noir Silence (Elf Aquitaine and the Bongo Dynasty)',
      publisher: 'Les Arènes',
      year: '2000',
      excerpt: 'Exposes the Elf Aquitaine corruption trials and Françafrique networks in Gabon.',
    },
    {
      id: 3,
      label: 'ROAPE and Africanews: Gabon\'s 2023 Coup and Post-Bongo Political Economy',
      url: 'https://roape.net/',
      publisher: 'ROAPE',
      year: '2024',
      excerpt: 'Examines the fall of the Bongo dynasty and state buyback of oil assets.',
    },
  ],
};
