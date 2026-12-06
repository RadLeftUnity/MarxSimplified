import type { CountryData } from '../types';

export const iraqData: CountryData = {
  id: 'iraq',
  name: 'Iraq',
  shortName: 'Iraq',
  flagEmoji: '🇮🇶',
  flagUrl: '/images/flags/iraq.svg',
  coverImage: '/images/history/iraq.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1921 to Present',
  capital: 'Baghdad',
  keyLeaders: [
    'Yusuf Salman Yusuf (Fahd)',
    'Abd al-Karim Qasim',
    'Saddam Hussein',
    'Nouri al-Maliki',
  ],
  governingParty: 'Coordination Framework Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://gds.gov.iq/',
  overviewText: `Iraq's modern history has been defined by imperialist oil extraction, a heroic mid-century working-class and communist revolution in 1958, oil nationalization in 1972, catastrophic US-led sanctions, and the illegal 2003 US-UK invasion that destroyed the nation's public infrastructure.

Carved out of Ottoman provinces by British imperialism after World War I to control Kirkuk and Mosul oilfields under the British Iraq Petroleum Company (IPC), Iraq was ruled by a British-backed Hashemite monarchy until July 14, 1958. General **Abd al-Karim Qasim**, backed by the massive **Iraqi Communist Party (ICP)** and urban workers, overthrew the monarchy, pulled Iraq out of the imperialist Baghdad Pact, enacted land reform, and restricted IPC concessions.

After CIA-assisted 1963 purges of communists and later Ba'athist oil nationalization in 1972, Washington armed Baghdad during the 1980 to 1988 Iran-Iraq War before turning on Iraq in the 1991 Gulf War, imposing genocidal UN sanctions that killed hundreds of thousands of children, and launching the 2003 invasion based on fabricated WMD claims.`,

  contradictions: [
    'Foreign oil corporations and US Coalition Provisional Authority decrees locked in production-sharing contracts while Iraq\'s oil wealth struggles to rebuild bombed electricity and water grids.',
    'US-imposed sectarian quota politics (muhasasa) after 2003 fractured national working-class solidarity along confessional lines.',
    'Foreign US military bases remain on Iraqi soil despite repeated parliamentary votes demanding full troop withdrawal.',
    'Severe youth unemployment, privatization of services, and climate water scarcity in the Tigris-Euphrates basin fuel ongoing anti-corruption protests.'
  ],

  quickFacts: [
    { label: '1958 July 14 Revolution', value: 'Abd al-Karim Qasim and ICP mass movement overthrew the British-installed monarchy [1]' },
    { label: '1972 Oil Nationalization', value: 'Iraq reclaimed the British-US-French Iraq Petroleum Company (IPC) into national hands [1]' },
    { label: '1990 to 2003 Sanctions Siege', value: 'US-enforced embargo devastated Iraqi healthcare and water systems, killing 500,000+ children [2]' },
    { label: '2003 Illegal Invasion', value: 'US and UK invaded on fabricated WMD lies, killing hundreds of thousands and privatizing state assets [3]' },
  ],

  timeline: [
    {
      id: 'iraq-1920-british-ipc-fahd',
      title: '1. 1920 to 1957: British Mandate, Oil Monopolies, and Founding of the ICP',
      period: '1920 to 1957',
      categoryTag: 'pre-revolution',
      summary: '1920 anti-British revolt; IPC controls oil; Yusuf Salman Yusuf (Fahd) builds the Iraqi Communist Party (1934).',
      details: `Following the 1920 Great Iraqi Revolution against British occupation, London installed a compliant monarchy and secured a 75-year monopoly for the **Iraq Petroleum Company (IPC)**, stripping Iraq of oil sovereignty. [1]

In 1934, workers and intellectuals founded the **Iraqi Communist Party (ICP)**, led by **Yusuf Salman Yusuf (Comrade Fahd)**, organizing Kirkuk oil workers, Basra port dockers, and railwaymen. During the 1948 Al-Wathbah uprising against a neo-colonial British treaty, hundreds of workers marched in Baghdad; Fahd and fellow communist leaders were executed by the monarchy in 1949. [1]`,
      keyFigures: ['Yusuf Salman Yusuf (Fahd)', 'Naziha al-Dulaimi'],
      citationIds: [1],
    },
    {
      id: 'iraq-1958-qasim-revolution-1963-coup',
      title: '2. 1958 to 1979: July 14 Revolution, Land Reform, and Oil Nationalization',
      period: '1958 to 1979',
      categoryTag: 'revolution',
      summary: '1958 revolution topples monarchy and quits Baghdad Pact; 1963 CIA-backed anti-communist purge; 1972 oil nationalization.',
      details: `On July 14, 1958, Free Officers led by **Abd al-Karim Qasim** overthrew the monarchy with overwhelming support from the ICP and peasants. Qasim withdrew Iraq from the US-British Baghdad Pact, legalized unions, enacted agrarian reform, appointed Iraq's first female cabinet minister (**Naziha al-Dulaimi**), and passed Law 80 reclaiming 99.5 percent of unexploited IPC oil concessions. [1]

In February 1963, a right-wing Ba'athist coup aided by CIA intelligence lists massacred thousands of Iraqi communists and executed Qasim. Later, in 1972, Iraq fully nationalized the IPC with Soviet technical support, funding universal free education and healthcare before Saddam Hussein consolidated one-party rule and purged the ICP in 1978 to 1979. [1][2]`,
      keyFigures: ['Abd al-Karim Qasim', 'Naziha al-Dulaimi', 'Saddam Hussein'],
      citationIds: [1, 2],
    },
    {
      id: 'iraq-1990-sanctions-2003-invasion',
      title: '3. 1990 to 2011: Gulf War, Genocidal Sanctions, and the 2003 US-UK Invasion',
      period: '1990 to 2011',
      categoryTag: 'challenges',
      summary: '1991 bombing destroys power and water plants; 13-year embargo kills 500,000+ children; 2003 US invasion.',
      details: `Following the 1991 Gulf War bombing of Iraq's civilian electrical grid, bridges, and water-treatment plants, Washington enforced comprehensive UN sanctions that blocked chlorine, medicines, and spare parts for thirteen years, causing catastrophic child mortality. [2]

In March 2003, the United States and Britain invaded and occupied Iraq on fabricated claims of weapons of mass destruction. US occupation chief Paul Bremer dissolved the Iraqi state, fired hundreds of thousands of public workers, and issued Order 39 opening state enterprises to 100 percent foreign ownership, unleashing years of resistance, sectarian civil war, and massive civilian casualties. [3]`,
      keyFigures: ['Hans von Sponeck', 'Denis Halliday'],
      citationIds: [2, 3],
    },
    {
      id: 'iraq-2014-isis-tishreen-present',
      title: '4. 2014 to Present: Anti-Sectarian Protests and Struggle for Full Sovereignty',
      period: '2014 to Present',
      categoryTag: 'challenges',
      summary: 'Iraqis defeat ISIS; 2019 Tishreen youth movement demands jobs and an end to foreign interference and corruption.',
      details: `After defeating ISIS between 2014 and 2017 at immense human cost, Iraqi youth, unemployed graduates, and unionists erupted in the October 2019 **Tishreen Revolution**, demanding public jobs, clean water, and an end to both the post-2003 sectarian *muhasasa* system and foreign interference. [3]

Today, Iraq seeks balanced infrastructure reconstruction and regional diplomacy while Parliament and popular movements continue demanding the complete withdrawal of remaining US military forces from Iraqi territory. [3]`,
      keyFigures: ['Nouri al-Maliki', 'Mohammed Shia\' al-Sudani'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Hanna Batatu, The Old Social Classes and the Revolutionary Movements of Iraq',
      publisher: 'Princeton University Press',
      year: '1978',
      excerpt: 'Monumental social history of the Iraqi Communist Party, Fahd, and the 1958 July 14 Revolution.',
    },
    {
      id: 2,
      label: 'Joy Gordon, Invisible War: The United States and the Iraq Sanctions',
      publisher: 'Harvard University Press',
      year: '2010',
      excerpt: 'Documents the devastating human toll of the 1990 to 2003 sanctions blockade on Iraqi civilians.',
    },
    {
      id: 3,
      label: 'Naomi Klein, The Shock Doctrine (Baghdad Year Zero: 2003 Invasion and Bremer\'s Privatization Orders)',
      publisher: 'Metropolitan Books',
      year: '2007',
      excerpt: 'Analyzes the 2003 invasion, Order 39 corporate privatization, and destruction of Iraq\'s public sector.',
    },
  ],
};
