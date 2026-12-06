import type { CountryData } from '../types';

export const newCaledoniaData: CountryData = {
  id: 'new-caledonia',
  name: 'New Caledonia (Kanaky)',
  shortName: 'New Caledonia (Kanaky)',
  flagEmoji: '🇳🇨',
  flagUrl: '/images/flags/new-caledonia.svg',
  coverImage: '/images/history/new-caledonia.jpg',
  category: 'global-south',
  continent: 'Oceania',
  era: '1853 to Present',
  capital: 'Nouméa',
  keyLeaders: [
    'Chief Ataï (1878 Revolt)',
    'Louise Michel (Communard Exile)',
    'Jean-Marie Tjibaou (FLNKS)',
    'Éloi Machoro',
  ],
  governingParty: 'French Colonial Territory (FLNKS Independence Movement)',
  governingIdeology: 'French Colonial Administration vs. Kanak Liberation',
  isHistoricState: false,
  officialGovUrl: 'https://gouv.nc/',
  overviewText: `New Caledonia (**Kanaky**) remains a French colonial territory in the South Pacific, marked by **nickel-mining extraction** (one of the world's largest reserves), the 1871 exile of **Paris Commune** revolutionaries including **Louise Michel**, and the ongoing **Kanak** struggle for decolonization led by the **FLNKS**.

Annexed by Napoleon III in 1853 as a French penal colony, New Caledonia became the forced exile destination for 4,000 **Paris Communards** after 1871. Unlike other French settlers, **Louise Michel** and fellow Communards stood in solidarity with Chief **Ataï's** massive **1878 Kanak anti-colonial insurrection** against French cattle-rancher land theft and forced labor (*indigénat*).

As Paris turned the island into a strategic Indo-Pacific outpost and nickel extraction base (via **Société Le Nickel / Eramet**), French governments deliberately encouraged European and loyalist immigration to outnumber the Indigenous Kanak population. In the 1980s, **Jean-Marie Tjibaou** and **Éloi Machoro** led the socialist-aligned **FLNKS** liberation movement, leading to the 1988 Matignon and 1998 Nouméa Accords. When Paris moved in May 2024 to unfreeze voter rolls and dilute the Kanak vote permanently, historic anti-colonial protests erupted across Nouméa.`,

  contradictions: [
    'France maintains New Caledonia as a colonial territory for Indo-Pacific military projection and global nickel reserves, rejecting UN decolonization timetables.',
    'Paris\'s 2024 attempt to expand colonial settler voting rolls sparked mass Kanak insurrection and French military deployment.',
    'Transnational and French mining conglomerates (SLN/Eramet, Glencore, Trafigura) extract nickel ore while Kanak rural tribes face sharp wealth and educational gaps.',
    'Global nickel oversupply from Indonesia plunged local New Caledonian nickel plants into severe financial crisis.'
  ],

  quickFacts: [
    { label: '1878 Kanak Revolt and Louise Michel', value: 'Paris Commune hero Louise Michel backed Chief Ataï\'s 1878 uprising against French land theft [1]' },
    { label: 'Global Nickel Reserve', value: 'Holds roughly 20 to 25 percent of global nickel deposits, extracted by French SLN/Eramet [2]' },
    { label: '1988 Ouvéa Cave Massacre', value: 'French commandos stormed Ouvéa cave killing 19 Kanak FLNKS militants before the Matignon Accords [2]' },
    { label: '2024 Kanaky Uprising', value: 'Kanak youth and CCAT protested Paris\'s bill to dilute Indigenous voting power [3]' },
  ],

  timeline: [
    {
      id: 'kanaky-1853-commune-atai-revolt',
      title: '1. 1853 to 1946: Penal Colony, Paris Communards, and the 1878 Kanak Revolt',
      period: '1853 to 1946',
      categoryTag: 'pre-revolution',
      summary: 'French annexation; 4,000 Paris Communards exiled; Louise Michel backs Chief Ataï\'s 1878 insurrection.',
      details: `France seized Kanaky in 1853 to dump convicts and extract nickel, confining Kanak tribes to tiny reservations under the racist *Code de l'indigénat*. Following the fall of the 1871 **Paris Commune**, 4,000 Communard prisoners were deported to New Caledonia. [1]

When Kanak Chief **Ataï** launched a sweeping 1878 armed uprising against settler land theft, **Louise Michel** famously tore her red scarf in solidarity with Kanak fighters and taught Kanak students while French troops brutally crushed the revolt and shipped Ataï's skull to Paris. [1]`,
      keyFigures: ['Chief Ataï', 'Louise Michel'],
      citationIds: [1],
    },
    {
      id: 'kanaky-1984-flnks-ouvea-noumea',
      title: '2. 1984 to 2021: FLNKS Struggle, Ouvéa Massacre, and Stalled Referendums',
      period: '1984 to 2021',
      categoryTag: 'revolution',
      summary: 'FLNKS boycotts colonial elections; 1988 Ouvéa crisis; Nouméa Accord promises three independence votes.',
      details: `In 1984, **Jean-Marie Tjibaou** and militant leader **Éloi Machoro** (who famously smashed a colonial ballot box with an axe) founded the **FLNKS** to fight for socialist-leaning Kanak independence. French snipers assassinated Machoro in 1985, and in May 1988 French commandos stormed a cave on Ouvéa, killing 19 Kanak militants. [2]

The 1988 Matignon and 1998 Nouméa Accords restricted voting rolls to long-term residents and scheduled three self-determination referendums (2018, 2020, 2021). After narrow "No" votes in 2018 and 2020, the FLNKS boycotted the December 2021 vote held amid COVID-19 mourning rituals, rejecting its legitimacy. [2]`,
      keyFigures: ['Jean-Marie Tjibaou', 'Éloi Machoro'],
      citationIds: [2],
    },
    {
      id: 'kanaky-2024-voter-roll-uprising',
      title: '3. 2024 to Present: Paris Voter-Roll Bill and the 2024 Kanaky Uprising',
      period: '2024 to Present',
      categoryTag: 'challenges',
      summary: 'Macron\'s 2024 electoral-roll expansion triggers mass Kanak protests, French state of emergency, and nickel crisis.',
      details: `In May 2024, France's National Assembly voted to unfreeze New Caledonia's electoral roll to enfranchise tens of thousands of recent French settlers, permanently blocking Kanak majority self-determination. Mass uprising led by Kanak youth and the **CCAT** rocked Nouméa; France declared a state of emergency, banned TikTok, and deployed thousands of riot police and troops, killing over a dozen people before suspending the bill. [3]`,
      keyFigures: ['Christian Tein (CCAT)', 'Roch Wamytan'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Louise Michel, The Red Virgin: Memoirs of Louise Michel (Exile in New Caledonia and the 1878 Revolt)',
      publisher: 'University of Alabama Press',
      year: '1981',
      excerpt: 'Primary eyewitness account of Paris Communard solidarity with Chief Ataï\'s 1878 Kanak uprising.',
    },
    {
      id: 2,
      label: 'David Chappell, The Kanak Awakening: The Rise of Nationalism in New Caledonia (FLNKS)',
      publisher: 'University of Hawaii Press',
      year: '2013',
      excerpt: 'Covers the rise of the FLNKS, Éloi Machoro, Jean-Marie Tjibaou, and the Nouméa Accord.',
    },
    {
      id: 3,
      label: 'Jacobin and Pacific Islands Report: France\'s 2024 Electoral Coup Attempt and the Kanaky Uprising',
      url: 'https://jacobin.com/',
      publisher: 'Jacobin',
      year: '2024',
      excerpt: 'Analyzes Macron\'s voter-roll bill, nickel mining crisis, and the May 2024 Kanak uprising.',
    },
  ],
};
