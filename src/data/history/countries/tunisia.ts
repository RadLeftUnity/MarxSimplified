import type { CountryData } from '../types';

export const tunisiaData: CountryData = {
  id: 'tunisia',
  name: 'Tunisia',
  shortName: 'Tunisia',
  flagEmoji: '🇹🇳',
  flagUrl: '/images/flags/tunisia.svg',
  coverImage: '/images/history/tunisia.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1956 to Present',
  capital: 'Tunis',
  keyLeaders: [
    'Farhat Hached',
    'Habib Bourguiba',
    'Ahmed Ben Salah',
    'Chokri Belaïd',
    'Kaïs Saïed',
  ],
  governingParty: 'Presidential Republic',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.carthage.tn/',
  overviewText: `Tunisia's modern history is anchored by one of Africa's oldest independent trade union federations (**UGTT**), a 1960s experiment in cooperative state socialism, and the **2010 to 2011 Tunisian Revolution** that ignited the Arab Spring.

Under French colonial protectorate rule (1881 to 1956), Tunisian dockers, phosphate miners, and farmworkers organized the **Tunisian General Labour Union (UGTT)** in 1946 under **Farhat Hached**. Assassinated by the French colonial Red Hand death squad in 1952, Hached's union movement won independence in 1956 alongside Habib Bourguiba. During the 1960s, Planning Minister **Ahmed Ben Salah** launched state-led cooperatives and public industrialization before landlord and Western pressure reversed the policy in 1969.

Under US- and EU-backed dictator Zine El Abidine Ben Ali (1987 to 2011), IMF privatization enriched ruling-family cronies while starving interior phosphate regions such as Gafsa. When street vendor Mohamed Bouazizi self-immolated in December 2010, the **UGTT**, unemployed youth, and leftists overthrew Ben Ali in January 2011, followed by the 2013 assassinations of Marxist leaders **Chokri Belaïd** and **Mohamed Brahmi** and ongoing battles against IMF austerity.`,

  contradictions: [
    'Severe economic divide pits coastal tourism and export hubs against impoverished interior phosphate and agricultural regions.',
    'Crushing sovereign debt and IMF demands for subsidy cuts and public wage freezes collide with UGTT union resistance.',
    'EU externalized border agreements pay Tunis to police sub-Saharan African migrants while Tunisian youth face high unemployment.',
    'Post-2021 presidential concentration of power has sidelined parliamentary parties while failing to resolve inflation and food shortages.'
  ],

  quickFacts: [
    { label: 'Farhat Hached and UGTT (1946)', value: 'Anti-colonial labor federation spearheaded independence before French assassins killed Hached in 1952 [1]' },
    { label: '1960s Cooperative Socialism', value: 'Ahmed Ben Salah expanded state farms, factories, and universal education until 1969 reversal [2]' },
    { label: '2011 Tunisian Revolution', value: 'UGTT strikes and youth uprisings toppled Ben Ali\'s 23-year neoliberal police state [3]' },
    { label: 'Chokri Belaïd (2013)', value: 'Marxist Popular Front leader assassinated during post-revolution counter-revolutionary turmoil [3]' },
  ],

  timeline: [
    {
      id: 'tunisia-1946-hached-cooperatives',
      title: '1. 1946 to 1969: Farhat Hached, Independence, and Ben Salah\'s Cooperatives',
      period: '1946 to 1969',
      categoryTag: 'revolution',
      summary: 'UGTT leads anti-colonial strikes; 1956 independence; 1960s cooperative industrialization and women\'s rights.',
      details: `Founded in 1946 by **Farhat Hached**, the **UGTT** turned Tunisian workers into the backbone of the independence movement against French settler plantations and mines. French colonial operatives assassinated Hached in December 1952, fueling mass strikes that forced independence in 1956. [1]

President **Habib Bourguiba** enacted progressive family law reforms (abolishing polygamy and expanding women's education), while Planning Minister **Ahmed Ben Salah** launched a 1960s socialist-oriented drive for agricultural cooperatives and public factories before conservative landlords and World Bank pressure halted the experiment in 1969. [2]`,
      keyFigures: ['Farhat Hached', 'Habib Bourguiba', 'Ahmed Ben Salah'],
      citationIds: [1, 2],
    },
    {
      id: 'tunisia-1978-black-thursday-ben-ali',
      title: '2. 1978 to 2010: Black Thursday, IMF Austerity, and the Gafsa Mining Revolt',
      period: '1978 to 2010',
      categoryTag: 'challenges',
      summary: '1978 general strike crushed; Ben Ali deepens IMF privatization; 2008 Gafsa phosphate basin uprising.',
      details: `As Bourguiba's regime turned toward market liberalization, the UGTT called a January 1978 general strike ("Black Thursday"), which the army crushed with dozens killed, followed by 1984 IMF bread riots. After seizing power in 1987, **Ben Ali** privatized public assets to his Trabelsi clan while Washington and Paris praised Tunisia as a neoliberal "miracle." [2]

In 2008, unemployed youth and miners in the **Gafsa** phosphate basin staged a six-month uprising against corrupt hiring and state neglect, foreshadowing the 2010 revolution. [3]`,
      keyFigures: ['Habib Achour', 'Zine El Abidine Ben Ali'],
      citationIds: [2, 3],
    },
    {
      id: 'tunisia-2011-revolution-present',
      title: '3. 2011 to Present: The Tunisian Revolution, Left Assassinations, and IMF Deadlock',
      period: '2011 to Present',
      categoryTag: 'challenges',
      summary: '2011 uprising ousts Ben Ali; 2013 murders of Chokri Belaïd and Mohamed Brahmi; ongoing anti-IMF resistance.',
      details: `Ignited in Sidi Bouzid in December 2010, regional **UGTT** general strikes and mass youth marches forced Ben Ali to flee in January 2011. Leftists united in the **Popular Front** under Marxist lawyer **Chokri Belaïd** and Arab nationalist **Mohamed Brahmi**, both of whom were assassinated by reactionary extremists in 2013, triggering massive protests. [3]

Despite winning a democratic constitution, post-2011 governments implemented IMF austerity and debt accumulation. In 2021, President **Kaïs Saïed** suspended parliament and concentrated executive power while rejecting an IMF bailout over subsidy cuts, leaving Tunisia caught between sovereign debt pressure and EU migration deals. [3]`,
      keyFigures: ['Chokri Belaïd', 'Mohamed Brahmi', 'Kaïs Saïed'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Kenneth Perkins, A History of Modern Tunisia (Farhat Hached and UGTT)',
      publisher: 'Cambridge University Press',
      year: '2014',
      excerpt: 'Covers Tunisian labor militancy, Farhat Hached\'s 1952 assassination, and independence.',
    },
    {
      id: 2,
      label: 'Christopher Alexander, Tunisia: From Stability to Revolution in the Maghreb',
      publisher: 'Routledge',
      year: '2016',
      excerpt: 'Analyzes Ahmed Ben Salah\'s 1960s cooperatives, 1978 Black Thursday, and Ben Ali\'s crony neoliberalism.',
    },
    {
      id: 3,
      label: 'MERIP and ROAPE: Tunisia\'s Revolution, Chokri Belaïd, and the IMF Crisis',
      url: 'https://merip.org/',
      publisher: 'MERIP / ROAPE',
      year: '2024',
      excerpt: 'Examines the 2011 revolution, 2013 left assassinations, and ongoing UGTT resistance to austerity.',
    },
  ],
};
