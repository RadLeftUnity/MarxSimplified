import type { CountryData } from '../types';

export const azerbaijanData: CountryData = {
  id: 'azerbaijan',
  name: 'Azerbaijan',
  shortName: 'Azerbaijan',
  flagEmoji: '🇦🇿',
  flagUrl: '/images/flags/azerbaijan.svg',
  coverImage: '/images/history/azerbaijan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1991 to Present',
  capital: 'Baku',
  keyLeaders: [
    'Nariman Narimanov (Historic 1920 Baku Commune / AzSSR)',
    'Heydar Aliyev',
    'Ilham Aliyev',
  ],
  governingParty: 'New Azerbaijan Party (YAP)',
  governingIdeology: 'Capitalism (Petro-Dynasty)',
  isHistoricState: false,
  officialGovUrl: 'https://president.az/',
  counterpartInfo: {
    id: 'ussr',
    name: 'Soviet Union (1922 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1994 BP-led Caspian oil privatization and the Aliyev dynasty with the Azerbaijan SSR (1920 to 1991), whose Baku oil workers powered Soviet anti-fascist victory in WWII and pioneered Muslim women\'s emancipation.',
  },
  overviewText: `Azerbaijan's modern history connects the revolutionary legacy of Baku's oil proletariat (including the **1918 Baku Commune** led by Stepan Shaumian and the **1920 Congress of the Peoples of the East**) with post-1991 **BP-led Caspian oil privatization**, the **Aliyev family dynasty**, and decades of tragic **Nagorno-Karabakh** conflict with neighboring Armenia.

Inside the **Azerbaijan SSR** (1920 to 1991), Baku's oilfields supplied the vast majority of Soviet fuel during World War II against Nazi Germany, while **Nariman Narimanov** and Soviet policies built universal education, secular rights, and Baku's metro. In March 1991, 93.3 percent of Azerbaijani voters backed preserving the USSR.

Following Soviet dissolution and the first Nagorno-Karabakh War (1988 to 1994), former Soviet Politburo member **Heydar Aliyev** took power in 1993 and signed the 1994 **"Contract of the Century"** handing major Caspian oil shares to **BP**, Amoco, and Western majors. Passing power to his son **Ilham Aliyev** in 2003, Baku used petrodollar billions to build modern weapons (partnering closely with Turkey and Israel) and retook all of Nagorno-Karabakh in 2020 to 2023, displacing over 100,000 ethnic Armenians while suppressing domestic dissent.`,

  contradictions: [
    'BP-led Caspian oil and gas pipelines enrich the ruling Aliyev family and foreign energy shareholders while non-oil regions face poverty and low wages.',
    'Absolute political repression jails independent journalists, anti-war activists, and trade unionists.',
    'Heavy reliance on fossil fuel exports (including hosting COP29 while expanding gas exports to Europe) undermines green transition.',
    'Nationalist militarization over Nagorno-Karabakh displaced both Azerbaijani (1990s) and Armenian (2023) working people.'
  ],

  quickFacts: [
    { label: '1920 Baku Congress', value: 'Historic anti-imperialist Congress of the Peoples of the East held in Soviet Baku [1]' },
    { label: '1994 Contract of the Century', value: 'Heydar Aliyev opened Caspian oilfields to BP and Western energy consortia [2]' },
    { label: 'Aliyev Family Dynasty', value: 'Heydar Aliyev (1993 to 2003) and son Ilham Aliyev (2003 to present) consolidated petro-rule [2]' },
    { label: '2020 and 2023 Karabakh Wars', value: 'Turkish- and Israeli-armed Baku recaptured Nagorno-Karabakh, displacing 100,000+ Armenians [3]' },
  ],

  timeline: [
    {
      id: 'azerbaijan-1991-karabakh-bp-contract',
      title: '1. 1991 to 2003: First Karabakh War, Heydar Aliyev, and BP Oil',
      period: '1991 to 2003',
      categoryTag: 'collapse-or-transition',
      summary: '93.3% back USSR (1991); First Karabakh War displaces 600,000+ Azerbaijanis; 1994 BP Contract of the Century.',
      details: `Following the 1991 Soviet breakup, the **First Nagorno-Karabakh War** with Armenia ended in a 1994 ceasefire leaving Armenian forces holding Karabakh and seven surrounding districts, displacing over 600,000 Azerbaijanis. [2]

Taking power in 1993, **Heydar Aliyev** stabilized the state and signed the 1994 **Contract of the Century** with **BP** and US/European oil companies to build the Baku-Tbilisi-Ceyhan pipeline, locking Azerbaijan into Western energy supply chains while consolidating family control. [2]`,
      keyFigures: ['Heydar Aliyev', 'Abulfaz Elchibey'],
      citationIds: [1, 2],
    },
    {
      id: 'azerbaijan-2003-ilham-aliyev-2023-present',
      title: '2. 2003 to Present: Dynastic Petro-State, 2020 to 2023 Wars, and Crackdowns',
      period: '2003 to Present',
      categoryTag: 'challenges',
      summary: 'Ilham Aliyev inherits power (2003); retakes Karabakh (2020 to 2023); jails critics ahead of COP29.',
      details: `Inheriting the presidency in 2003, **Ilham Aliyev** abolished term limits and cracked down on independent media and labor protests. Using oil revenues to buy advanced drones and arms from Turkey and Israel (supplying roughly 40 percent of Israel's crude oil), Azerbaijan defeated Armenian forces in the 2020 Second Karabakh War and a September 2023 offensive that emptied Karabakh of over 100,000 ethnic Armenians. [3]

Ahead of hosting the 2024 UN COP29 climate summit in Baku, authorities escalated arrests of journalists, researchers, and anti-war activists while signing expanded gas-export deals with the European Union. [3]`,
      keyFigures: ['Ilham Aliyev', 'Gubad Ibadoghlu'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Ronald Grigor Suny, The Baku Commune, 1917 to 1918: Class and Nationality in the Russian Revolution',
      publisher: 'Princeton University Press',
      year: '1972',
      excerpt: 'Classic Marxist history of Baku\'s multi-ethnic oil workers and the 1918 Baku Commune.',
    },
    {
      id: 2,
      label: 'Thomas de Waal, Black Garden: Armenia and Azerbaijan Through Peace and War',
      publisher: 'NYU Press',
      year: '2013',
      excerpt: 'Covers the 1988 to 1994 Nagorno-Karabakh conflict, Heydar Aliyev, and the 1994 BP oil deal.',
    },
    {
      id: 3,
      label: 'Human Rights Watch and Eurasianet: Azerbaijan\'s 2023 Karabakh Offensive and Domestic Repression',
      url: 'https://www.hrw.org/',
      publisher: 'HRW / Eurasianet',
      year: '2024',
      excerpt: 'Documents the 2020 to 2023 Karabakh wars, gas deals with the EU, and pre-COP29 arrests.',
    },
  ],
};
