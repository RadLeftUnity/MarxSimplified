import type { CountryData } from '../types';

export const drcData: CountryData = {
  id: 'drc',
  name: 'Democratic Republic of the Congo',
  shortName: 'DR Congo',
  flagEmoji: '🇨🇩',
  flagUrl: '/images/flags/drc.svg',
  coverImage: '/images/history/drc.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Kinshasa',
  keyLeaders: [
    'Patrice Lumumba',
    'Pierre Mulele',
    'Laurent-Désiré Kabila',
    'Félix Tshisekedi',
  ],
  governingParty: 'Sacred Union of the Nation Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.cd/',
  overviewText: `The Democratic Republic of the Congo (DRC) is one of the world's richest nations in cobalt, copper, coltan, and diamonds, yet its people have endured over a century of imperialist plunder, from King Leopold II's rubber genocide to the 1961 CIA-Belgian assassination of **Patrice Lumumba**.

Between 1885 and 1908, Belgian King Leopold II's private "Congo Free State" killed an estimated ten million Congolese through forced rubber quotas and mutilation, followed by Belgian colonial mining monopolies (Union Minière du Haut-Katanga) extracting copper and uranium (including uranium used in the 1945 US Hiroshima bomb). When **Patrice Lumumba** led the Congo to independence in June 1960 and sought true economic sovereignty, Belgian paratroopers and CIA-backed secessionists overthrew and murdered him in January 1961.

Washington installed dictator **Mobutu Sese Seko** (1965 to 1997), who suppressed Maoist-inspired Mulelist peasant rebellions and drained billions while Western mining cartels thrived. Today, eastern Congo suffers ongoing resource wars and artisanal cobalt and coltan exploitation feeding global electronics and electric-vehicle supply chains.`,

  contradictions: [
    'Transnational mining cartels extract over 70 percent of the world\'s cobalt and vast coltan reserves using hazardous artisanal and child labor while Congolese workers remain impoverished.',
    'Foreign-backed armed militias in North and South Kivu fuel resource smuggling across eastern borders, displacing millions of civilians.',
    'Decades of Mobutu-era kleptocracy and IMF structural adjustment hollowed out public roads, hospitals, and state-owned mining capacity (Gécamines).',
    'Imperialist corporations profit from green-energy mineral demand without funding sovereign Congolese industrial refining.'
  ],

  quickFacts: [
    { label: 'Leopold II Rubber Genocide', value: 'Belgian colonial forced labor killed roughly 10 million Congolese (1885 to 1908) [1]' },
    { label: '1961 Lumumba Assassination', value: 'CIA and Belgian intelligence backed the murder of Congo\'s first elected Prime Minister [2]' },
    { label: 'Mobutu Dictatorship (1965 to 1997)', value: 'US-backed Cold War autocrat crushed socialist rebellions and looted state coffers [2]' },
    { label: 'Global Cobalt Monopoly', value: 'DRC supplies over 70 percent of global cobalt mined for electronics and EV batteries [3]' },
  ],

  timeline: [
    {
      id: 'drc-1885-leopold-belgian-mining',
      title: '1. 1885 to 1959: Leopold II\'s Rubber Genocide and Belgian Colonial Mining',
      period: '1885 to 1959',
      categoryTag: 'pre-revolution',
      summary: 'Ten million killed under forced rubber quotas; Union Minière extracts Katanga copper and uranium.',
      details: `At the 1884 to 1885 Berlin Conference, European powers handed the Congo basin to Belgian King Leopold II as personal property. Force Publique mercenaries severed hands and burned villages to enforce wild rubber quotas, killing roughly ten million people. [1]

After Belgium annexed the colony in 1908, giant monopolies such as **Union Minière du Haut-Katanga** extracted copper, cobalt, diamonds, and Shinkolobwe uranium under racialized forced labor. By 1959, mass urban worker riots in Léopoldville forced Brussels to concede rapid political independence. [1]`,
      keyFigures: ['Simon Kimbangu', 'Patrice Lumumba'],
      citationIds: [1],
    },
    {
      id: 'drc-1960-lumumba-assassination-mulele',
      title: '2. 1960 to 1965: Patrice Lumumba, Katanga Secession, and Mulele\'s Revolt',
      period: '1960 to 1965',
      categoryTag: 'revolution',
      summary: 'Lumumba wins 1960 independence; CIA and Belgium back Katanga secession and murder Lumumba in 1961.',
      details: `In June 1960, **Patrice Lumumba** became Congo's first elected Prime Minister, denouncing Belgian colonial atrocities at the independence ceremony. Within days, Belgian troops intervened and Belgian mining interests backed Moïse Tshombe's secession in mineral-rich Katanga. When Lumumba requested Soviet aid against Western aggression, the CIA and Belgian officials orchestrated his arrest and execution in January 1961. [2]

Between 1963 and 1965, Lumumba's former minister **Pierre Mulele** led a rural revolutionary guerrilla uprising in Kwilu while **Che Guevara** joined **Laurent-Désiré Kabila's** eastern fighters in 1965 before Belgian, US, and white mercenary forces crushed the rebellion. [2]`,
      keyFigures: ['Patrice Lumumba', 'Pierre Mulele', 'Che Guevara', 'Laurent-Désiré Kabila'],
      citationIds: [2],
    },
    {
      id: 'drc-1965-mobutu-zaire-wars',
      title: '3. 1965 to 2003: Mobutu\'s Dictatorship and the Congo Wars',
      period: '1965 to 2003',
      categoryTag: 'challenges',
      summary: 'CIA-backed Mobutu rules Zaire 32 years; 1997 overthrow triggers regional resource wars killing millions.',
      details: `General **Mobutu Sese Seko** seized power in a 1965 CIA-backed coup, serving as Washington's Cold War proxy against MPLA Angola while embezzling billions in foreign loans and mining revenues. In 1997, **Laurent-Désiré Kabila** ousted Mobutu, renaming the country the Democratic Republic of the Congo. [2]

When Kabila moved to review foreign mining contracts, regional invasions backed by Western-allied neighbors triggered the Second Congo War (1998 to 2003), claiming millions of lives through combat, displacement, and famine while foreign firms plundered eastern coltan and gold. [3]`,
      keyFigures: ['Mobutu Sese Seko', 'Laurent-Désiré Kabila'],
      citationIds: [2, 3],
    },
    {
      id: 'drc-2003-cobalt-kivu-present',
      title: '4. 2003 to Present: Cobalt Extraction, Eastern Conflict, and Sovereignty Struggles',
      period: '2003 to Present',
      categoryTag: 'challenges',
      summary: 'Artisanal miners extract cobalt for global tech monopolies while eastern Kivu faces ongoing militia displacement.',
      details: `Today, the DRC sits at the center of global battery and semiconductor supply chains, producing most of the world's cobalt alongside copper and tantalum. Transnational mining corporations extract vast profits while tens of thousands of artisanal miners work in collapsed pits without basic safety protections. [3]

Meanwhile, renewed armed conflict in North and South Kivu has displaced over seven million people, underscoring the ongoing struggle to reclaim Congolese mineral sovereignty and build domestic industry. [3]`,
      keyFigures: ['Félix Tshisekedi', 'Denis Mukwege'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Adam Hochschild, King Leopold\'s Ghost: A Story of Greed, Terror, and Heroism in Colonial Africa',
      publisher: 'Houghton Mifflin',
      year: '1998',
      excerpt: 'Documents the Belgian rubber genocide and colonial forced labor across the Congo basin.',
    },
    {
      id: 2,
      label: 'Ludo De Witte, The Assassination of Lumumba',
      publisher: 'Verso Books',
      year: '2001',
      excerpt: 'Investigates Belgian and US CIA complicity in the 1961 murder of Patrice Lumumba.',
    },
    {
      id: 3,
      label: 'Siddharth Kara, Cobalt Red: How the Blood of the Congo Powers Our Lives',
      publisher: 'St. Martin\'s Press',
      year: '2023',
      excerpt: 'Documents imperialist mineral extraction and artisanal cobalt labor in southern DRC.',
    },
  ],
};
