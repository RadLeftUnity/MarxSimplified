import type { CountryData } from '../types';

export const kenyaData: CountryData = {
  id: 'kenya',
  name: 'Kenya',
  shortName: 'Kenya',
  flagEmoji: '🇰🇪',
  flagUrl: '/images/flags/kenya.svg',
  coverImage: '/images/history/kenya.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1963 to Present',
  capital: 'Nairobi',
  keyLeaders: [
    'Dedan Kimathi',
    'Muthoni wa Kirima',
    'Jomo Kenyatta',
    'Pio Gama Pinto',
    'Oginga Odinga',
    'Ngũgĩ wa Thiong\'o',
  ],
  governingParty: 'Kenya Kwanza Coalition',
  governingIdeology: 'Neoliberal Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.president.go.ke/',
  overviewText: `Kenya's modern history is rooted in the heroic **Mau Mau (Kenya Land and Freedom Army)** armed anti-colonial uprising against British settler land theft, followed by neo-colonial containment under **Jomo Kenyatta** and Daniel arap Moi, and explosive working-class and youth resistance against IMF tax austerity in 2024.

British imperialism seized the fertile "White Highlands" in the early twentieth century, forcing Kikuyu, Maasai, Kalenjin, and Luo peasants onto overcrowded reserves and imposing the hated *kipande* pass system. In 1952, **Dedan Kimathi** and the **Kenya Land and Freedom Army (Mau Mau)** launched guerrilla warfare for *"Land and Freedom."* Britain responded with mass torture, aerial bombing, and concentration camps holding over 150,000 Kenyans.

Upon independence in 1963, conservative elites led by Jomo Kenyatta sidelined socialist leaders such as **Oginga Odinga** and assassinated Marxist organizer **Pio Gama Pinto** (1965), preserving British settler-era estates and welcoming US/UK military bases. Decades of IMF debt and privatization sparked the historic June 2024 youth-led **#RejectFinanceBill2024** uprising.`,

  contradictions: [
    'IMF-dictated tax hikes on bread, cooking oil, and digital payments directly clash with soaring youth unemployment and rising living costs.',
    'Large foreign-owned tea plantations (such as Unilever/Finlays) and flower farms extract export profits from fertile highland land seized during colonialism.',
    'Kenya hosts British army training bases (BATUK in Nanyuki) and US military cooperation, acting as a Western security partner in East Africa.',
    'Comprador political elites accumulate vast urban real estate and land fortunes while informal settlements such as Kibera and Mathare lack basic public utilities.'
  ],

  quickFacts: [
    { label: 'Mau Mau Liberation War (1952 to 1960)', value: 'Dedan Kimathi led the Land and Freedom Army; Britain interned 150,000+ Kenyans in camps [1]' },
    { label: 'Pio Gama Pinto (1965)', value: 'Marxist independence strategist and MP assassinated for opposing neo-colonial land deals [2]' },
    { label: 'Mwakenya and Ngũgĩ wa Thiong\'o', value: 'Underground socialist opposition resisted Daniel arap Moi\'s US-backed dictatorship [2]' },
    { label: '2024 Anti-IMF Uprising', value: 'Mass youth and worker protests forced President William Ruto to withdraw the IMF-backed Finance Bill [3]' },
  ],

  timeline: [
    {
      id: 'kenya-1895-white-highlands-mau-mau',
      title: '1. 1895 to 1960: British Land Theft and the Mau Mau Liberation War',
      period: '1895 to 1960',
      categoryTag: 'revolution',
      summary: 'Settlers seize White Highlands; Dedan Kimathi\'s Land and Freedom Army fights British concentration camps.',
      details: `Constructing the Uganda Railway, the British Empire expropriated millions of acres of fertile highland farmland for white settlers, forcing Africans into wage labor via hut taxes and the *kipande* passbook. Early worker organizer **Makhan Singh** built non-racial trade unions in the 1930s and 1940s. [1]

In 1952, peasants and urban workers launched the **Kenya Land and Freedom Army (Mau Mau)** under **Dedan Kimathi** and **Muthoni wa Kirima**. British forces declared a State of Emergency, bombing Mount Kenya forests, hanging over 1,000 freedom fighters (including Kimathi in 1957), and detaining 150,000+ Kenyans in brutal torture camps. [1]`,
      keyFigures: ['Dedan Kimathi', 'Muthoni wa Kirima', 'Makhan Singh'],
      citationIds: [1],
    },
    {
      id: 'kenya-1963-neocolonial-pinto-odinga',
      title: '2. 1963 to 1978: Independence and the Neo-Colonial Betrayal of "Land and Freedom"',
      period: '1963 to 1978',
      categoryTag: 'challenges',
      summary: 'Kenyatta sidelines Mau Mau fighters, assassinates Marxist Pio Gama Pinto (1965), and bans Odinga\'s KPU.',
      details: `At independence in December 1963, **Jomo Kenyatta** struck a deal with London to protect foreign capital and compensate departing white settlers rather than returning land freely to Mau Mau veterans. [2]

When socialist Vice President **Oginga Odinga** and Marxist strategist **Pio Gama Pinto** demanded free land redistribution and non-alignment, Pinto was assassinated in February 1965, Odinga's **Kenya People's Union (KPU)** was banned in 1969, and militant MP J.M. Kariuki was murdered in 1975. [2]`,
      keyFigures: ['Jomo Kenyatta', 'Pio Gama Pinto', 'Oginga Odinga'],
      citationIds: [2],
    },
    {
      id: 'kenya-1978-moi-imf-sap',
      title: '3. 1978 to 2002: Moi\'s Dictatorship, Mwakenya, and IMF Structural Adjustment',
      period: '1978 to 2002',
      categoryTag: 'challenges',
      summary: 'Daniel arap Moi jails socialists including Ngũgĩ wa Thiong\'o while IMF programs privatize public services.',
      details: `Backing US Cold War bases in Mombasa, **Daniel arap Moi** jailed trade unionists, students, and underground **Mwakenya** socialist organizers in Nyayo House torture chambers, forcing Marxist novelist **Ngũgĩ wa Thiong'o** into exile. [2]

In the 1980s and 1990s, World Bank and IMF structural adjustment forced Kenya to slash health and education budgets, introduce hospital user fees, and privatize parastatals, deepening urban poverty before mass democracy movements ended KANU's 40-year rule in 2002. [2]`,
      keyFigures: ['Daniel arap Moi', 'Ngũgĩ wa Thiong\'o', 'Wangari Maathai'],
      citationIds: [2],
    },
    {
      id: 'kenya-2023-anti-imf-uprising',
      title: '4. 2023 to Present: Sovereign Debt Crisis and the 2024 Anti-IMF Uprising',
      period: '2023 to Present',
      categoryTag: 'challenges',
      summary: 'Youth and workers reject IMF-driven Finance Bill 2024 tax hikes despite lethal police crackdowns.',
      details: `Squeezed by crushing external Eurobond and IMF debt payments consuming over half of tax revenue, President William Ruto's administration introduced the **Finance Bill 2024** to tax bread, sanitary pads, and mobile money transfers. [3]

In June 2024, Kenyan youth, doctors, and workers mobilized nationwide in historic non-tribal protests, storming Parliament despite dozens of protesters being killed by police. Mass pressure forced Ruto to withdraw the Finance Bill and dismiss his cabinet, sparking broader calls against IMF austerity and foreign military bases. [3]`,
      keyFigures: ['William Ruto', 'Boniface Mwangi'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Caroline Elkins, Imperial Reckoning: The Untold Story of Britain\'s Gulag in Kenya',
      publisher: 'Henry Holt',
      year: '2005',
      excerpt: 'Documents British detention camps, torture, and counterinsurgency during the Mau Mau uprising.',
    },
    {
      id: 2,
      label: 'Oginga Odinga, Not Yet Uhuru (and Ngũgĩ wa Thiong\'o, Detained)',
      publisher: 'Heinemann',
      year: '1967',
      excerpt: 'Classic critiques of neo-colonialism, land betrayal, and state repression in post-1963 Kenya.',
    },
    {
      id: 3,
      label: 'ROAPE (Review of African Political Economy): Kenya\'s 2024 Anti-IMF Youth Uprising',
      url: 'https://roape.net/',
      publisher: 'ROAPE',
      year: '2024',
      excerpt: 'Analyzes IMF debt conditionality, the Finance Bill 2024 protests, and class struggle in Kenya.',
    },
  ],
};
