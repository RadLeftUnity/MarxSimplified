import type { CountryData } from '../types';

export const armeniaData: CountryData = {
  id: 'armenia',
  name: 'Armenia',
  shortName: 'Armenia',
  flagEmoji: '🇦🇲',
  flagUrl: '/images/flags/armenia.svg',
  coverImage: '/images/history/armenia.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1991 to Present',
  capital: 'Yerevan',
  keyLeaders: [
    'Levon Ter-Petrosyan',
    'Robert Kocharyan',
    'Serzh Sargsyan',
    'Nikol Pashinyan',
  ],
  governingParty: 'Civil Contract',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.am/',
  counterpartInfo: {
    id: 'ussr',
    name: 'Soviet Union (1922 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1991 deindustrialization, mining oligarchs, and emigration with the Armenian SSR (1920 to 1991), which shielded survivors of the 1915 Ottoman Genocide and built Yerevan\'s electronics, chemistry, and scientific institutes.',
  },
  overviewText: `Armenia's modern history reflects the survival and Soviet-era industrialization of a people scarred by the **1915 Ottoman Armenian Genocide**, followed after 1991 by shock-therapy deindustrialization, oligarchic privatization, the **2018 Velvet Revolution**, and the tragic 2020 to 2023 loss of **Nagorno-Karabakh**.

Joining the Soviet Union in 1920 after Ottoman genocide and war had left Eastern Armenia devastated and starving, the **Armenian SSR** transformed Yerevan into a major center of electronics, scientific computing, metallurgy, and culture while welcoming diaspora repatriates. Following the 1988 Spitak earthquake and the 1991 breakup of the USSR, Armenia fell into severe economic blockade during the First Nagorno-Karabakh War (1988 to 1994), losing most of its Soviet-era factories to predatory privatization and scrap sales.

Under post-Soviet oligarchic governments (1998 to 2018), Russian state firms acquired Armenia's power grid, railways, and gas network in debt-for-equity swaps, while domestic elites monopolized copper mines and imports. In April 2018, mass peaceful street protests led by **Nikol Pashinyan** toppled Serzh Sargsyan's regime; however, after Azerbaijan's Turkish-backed 2020 victory and 2023 takeover of Karabakh, Armenia faces deep security shifts, refugee resettlement, and Western vs. Russian geopolitical pressures.`,

  contradictions: [
    'Post-1991 privatization stripped Armenia\'s high-tech Soviet industrial base, leaving heavy reliance on copper mining, remittances, and IT outsourcing.',
    'After Azerbaijan\'s September 2023 offensive, over 100,000 ethnic Armenians from Nagorno-Karabakh became refugees needing housing and jobs.',
    'Strategic isolation between closed Turkish and Azerbaijani borders and shifting Russian vs. Western security ties constrains trade.',
    'Mining pollution and ecological struggles (such as Amulsar gold mine protests) pit corporate investors against rural communities.'
  ],

  quickFacts: [
    { label: 'Soviet Industrialization (1920 to 1991)', value: 'Armenian SSR built Yerevan\'s electronics, science institutes, and Metsamor nuclear plant [1]' },
    { label: '1990s Deindustrialization', value: 'Shock-therapy privatization and energy blockades devastated Soviet factories [2]' },
    { label: '2018 Velvet Revolution', value: 'Mass worker, student, and citizen general strikes forced Prime Minister Serzh Sargsyan to resign [3]' },
    { label: '2023 Karabakh Exodus', value: 'Over 100,000 ethnic Armenians fled Nagorno-Karabakh to Armenia after Baku\'s offensive [3]' },
  ],

  timeline: [
    {
      id: 'armenia-1991-blockade-oligarchy',
      title: '1. 1991 to 2017: Post-Soviet Blockade, Oligarchs, and Electric Yerevan',
      period: '1991 to 2017',
      categoryTag: 'collapse-or-transition',
      summary: '1990s deindustrialization and Karabakh war; Russian debt-for-equity swaps; 2015 Electric Yerevan protests.',
      details: `Exiting the Soviet Union amid the 1988 earthquake ruins and the First Nagorno-Karabakh War, Armenia suffered freezing winters without fuel as Turkey and Azerbaijan imposed land blockades. Rapid privatization under Levon Ter-Petrosyan and later **Robert Kocharyan** and **Serzh Sargsyan** concentrated mines, imports, and banks in oligarchic hands while handing energy utilities to Russian firms. [1][2]

In June 2015, thousands occupied Yerevan's Baghramyan Avenue in the **"Electric Yerevan"** protests against electricity price hikes imposed by the privatized power monopoly. [3]`,
      keyFigures: ['Levon Ter-Petrosyan', 'Robert Kocharyan', 'Serzh Sargsyan'],
      citationIds: [1, 2, 3],
    },
    {
      id: 'armenia-2018-velvet-karabakh-present',
      title: '2. 2018 to Present: Velvet Revolution, 2020 to 2023 Karabakh Loss, and Resettlement',
      period: '2018 to Present',
      categoryTag: 'challenges',
      summary: '2018 Velvet Revolution brings Nikol Pashinyan to power; 2020 and 2023 Karabakh defeats displace 100,000+.',
      details: `In April 2018, **Nikol Pashinyan** led nationwide road blockades and strikes in the **Velvet Revolution**, forcing Sargsyan out and curbing overt oligarchic monopolies while preserving a capitalist market framework. [3]

In autumn 2020, Azerbaijan launched a major Turkish-backed offensive, capturing much of Nagorno-Karabakh, followed in September 2023 by a blockade and assault that drove over 100,000 Karabakh Armenians into Armenia. Amid shifting security ties away from Moscow's CSTO toward Europe and India, Yerevan faces urgent housing, social welfare, and border-peace challenges. [3]`,
      keyFigures: ['Nikol Pashinyan'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Ronald Grigor Suny, Looking Toward Ararat: Armenia in Modern History',
      publisher: 'Indiana University Press',
      year: '1993',
      excerpt: 'Covers the 1915 Genocide, Soviet Armenian industrialization, and the 1991 transition.',
    },
    {
      id: 2,
      label: 'Thomas de Waal, Black Garden: Armenia and Azerbaijan Through Peace and War',
      publisher: 'NYU Press',
      year: '2013',
      excerpt: 'Documents the 1988 to 1994 Karabakh war and post-Soviet economic blockade.',
    },
    {
      id: 3,
      label: 'Eurasianet and OpenDemocracy: Electric Yerevan, the 2018 Velvet Revolution, and 2023 Karabakh Exodus',
      url: 'https://eurasianet.org/',
      publisher: 'Eurasianet',
      year: '2024',
      excerpt: 'Analyzes utility protests, oligarchic politics, and post-2023 refugee resettlement.',
    },
  ],
};
