import type { CountryData } from '../types';

export const liberiaData: CountryData = {
  id: 'liberia',
  name: 'Liberia',
  shortName: 'Liberia',
  flagEmoji: '🇱🇷',
  flagUrl: '/images/flags/liberia.svg',
  coverImage: '/images/history/liberia.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1847 to Present',
  capital: 'Monrovia',
  keyLeaders: [
    'Joseph Jenkins Roberts',
    'William Tubman',
    'Gabriel Baccus Matthews',
    'Samuel Doe',
    'Ellen Johnson Sirleaf',
    'Joseph Boakai',
  ],
  governingParty: 'Unity Party',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.emansion.gov.lr/',
  overviewText: `Liberia's political economy was shaped by an Americo-Liberian settler-colonial oligarchy tied closely to US finance and the **Firestone Tire and Rubber Company**, which turned the country into a virtual rubber plantation enclave alongside Cold War US military bases and shipping-registry tax havens.

Founded by the US American Colonization Society in 1822 and declaring independence in 1847, Liberia's coastal Americo-Liberian True Whig Party excluded indigenous Liberians from citizenship and land rights for over a century. In 1926, Wall Street loans bound Monrovia to a 99-year lease granting **Firestone** one million acres at six cents an acre, backed by state-enforced indigenous hut taxes and forced labor.

After the 1979 **Rice Riots** led by socialist-leaning **PAL** organizers shook the oligarchy, Master Sergeant **Samuel Doe** staged a 1980 US-backed coup, hosting CIA Voice of America transmitters and Omega navigation stations in exchange for hundreds of millions in US aid. Doe's collapse sparked brutal 1989 to 2003 civil wars; post-war reconstruction under Ellen Johnson Sirleaf returned Liberia to IMF programs and foreign iron ore and rubber concessions.`,

  contradictions: [
    'Foreign rubber plantations (Firestone/Bridgestone) and iron-ore concessions (ArcelorMittal) extract raw resources while local processing and industrial jobs remain scarce.',
    'Liberia\'s "flag of convenience" maritime registry enriches foreign shipowners while avoiding global labor and environmental standards.',
    'Extreme dependence on imported rice and US dollar circulation leaves working families vulnerable to food inflation.',
    'Deep infrastructure deficits in rural counties persist two decades after the end of the civil wars.'
  ],

  quickFacts: [
    { label: '1926 Firestone Concession', value: 'US rubber giant leased 1 million acres for 99 years at 6 cents per acre, using forced labor [1]' },
    { label: '1979 Rice Riots', value: 'Mass protests against elite rice price hikes sparked the fall of True Whig Party rule [2]' },
    { label: 'Cold War US Outpost', value: 'Hosted CIA Africa relays and US Robertsfield airbase while Samuel Doe jailed leftists [2]' },
    { label: 'Flag of Convenience', value: 'Operates one of the world\'s largest offshore maritime ship registries for global capital [3]' },
  ],

  timeline: [
    {
      id: 'liberia-1847-firestone-tubman',
      title: '1. 1847 to 1978: Settler Oligarchy and the Firestone Rubber Enclave',
      period: '1847 to 1978',
      categoryTag: 'pre-revolution',
      summary: 'True Whig Party excludes indigenous majority; 1926 Firestone million-acre rubber deal and forced labor.',
      details: `After declaring independence in 1847, the Americo-Liberian minority ruled indigenous Kpelle, Bassa, Grebo, and Kru communities through indirect chiefdom taxes and forced labor. In 1926, debt-strapped Monrovia signed a 99-year deal with **Firestone Tire and Rubber**, handing over one million acres (4 percent of Liberia's land) at six cents per acre alongside a US Finance Corporation loan. [1]

Under **William Tubman's** "Open Door" policy (1944 to 1971), foreign iron-ore and shipping-registry capital boomed, enriching coastal elites while indigenous plantation workers earned pennies a day. [1]`,
      keyFigures: ['Joseph Jenkins Roberts', 'William Tubman'],
      citationIds: [1],
    },
    {
      id: 'liberia-1979-rice-riots-doe-war',
      title: '2. 1979 to 2003: 1979 Rice Riots, Doe\'s US-Backed Coup, and Civil Wars',
      period: '1979 to 2003',
      categoryTag: 'challenges',
      summary: '1979 Rice Riots shake oligarchy; 1980 Samuel Doe coup; 1989 to 2003 civil wars kill 250,000.',
      details: `When President William Tolbert moved to raise rice prices in April 1979 (benefiting Tolbert family farms), **Gabriel Baccus Matthews** and progressive **PAL** activists led mass **Rice Riots**, met with lethal police fire. In April 1980, Master Sergeant **Samuel Doe** overthrew Tolbert, executing cabinet ministers and seizing power. [2]

Washington poured over 500 million dollars into Doe's regime to protect CIA transmitters and Firestone rubber during the Cold War while Doe suppressed students and leftists. As Cold War aid dried up, Charles Taylor launched a 1989 invasion, unleashing two devastating civil wars (1989 to 2003) that killed roughly 250,000 people and destroyed national infrastructure. [2]`,
      keyFigures: ['Gabriel Baccus Matthews', 'Samuel Doe', 'Charles Taylor'],
      citationIds: [2],
    },
    {
      id: 'liberia-2006-sirleaf-imf-present',
      title: '3. 2006 to Present: Post-War IMF Programs, Mining Concessions, and Mass Poverty',
      period: '2006 to Present',
      categoryTag: 'challenges',
      summary: 'Sirleaf signs IMF HIPC debt relief and ArcelorMittal concessions; 2014 Ebola crisis exposes collapsed health system.',
      details: `Elected in 2005, former World Bank economist **Ellen Johnson Sirleaf** secured HIPC debt relief in exchange for strict IMF fiscal rules and renewed multi-decade concessions to Firestone, ArcelorMittal, and palm oil firms. [3]

The 2014 Ebola outbreak exposed how decades of war and IMF public-health austerity had left Liberia with virtually no doctors or clinics. Following George Weah's term and **Joseph Boakai's** 2023 election, workers and students continue fighting for living wages, Firestone worker rights, and domestic rice production. [3]`,
      keyFigures: ['Ellen Johnson Sirleaf', 'George Weah', 'Joseph Boakai'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Robert Clower et al., Growth Without Development: An Economic Survey of Liberia (Firestone Enclave)',
      publisher: 'Northwestern University Press',
      year: '1966',
      excerpt: 'Documents how Firestone rubber and foreign iron concessions produced export growth without local development.',
    },
    {
      id: 2,
      label: 'Stephen Ellis, The Mask of Anarchy: Liberia\'s 1979 Rice Riots, Samuel Doe, and Civil War',
      publisher: 'New York University Press',
      year: '1999',
      excerpt: 'Analyzes the 1979 uprising, US Cold War backing of Doe, and the 1989 to 2003 wars.',
    },
    {
      id: 3,
      label: 'ProPublica and ROAPE: Firestone Labor Exploitation and Post-War Concessions in Liberia',
      url: 'https://roape.net/',
      publisher: 'ROAPE / ProPublica',
      year: '2023',
      excerpt: 'Examines Firestone plantation conditions, Ebola health collapse, and IMF austerity.',
    },
  ],
};
