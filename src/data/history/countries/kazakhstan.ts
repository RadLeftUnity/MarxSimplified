import type { CountryData } from '../types';

export const kazakhstanData: CountryData = {
  id: 'kazakhstan',
  name: 'Kazakhstan',
  shortName: 'Kazakhstan',
  flagEmoji: '🇰🇿',
  flagUrl: '/images/flags/kazakhstan.svg',
  coverImage: '/images/history/kazakhstan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1991 to Present',
  capital: 'Astana',
  keyLeaders: [
    'Nursultan Nazarbayev',
    'Kassym-Jomart Tokayev',
  ],
  governingParty: 'Amanat (formerly Nur Otan)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  counterpartInfo: {
    id: 'ussr',
    name: 'Soviet Union (1922 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1991 oil and uranium privatization under Western energy majors with the Kazakh SSR (1920 to 1991), which industrialized Karaganda coal, Baikonur spaceports, and universal literacy.',
  },
  officialGovUrl: 'https://www.akorda.kz/',
  overviewText: `Kazakhstan emerged as an independent capitalist state in December 1991 (the very last republic to leave the **Soviet Union**), rapidly privatizing vast Caspian oilfields, Karaganda coal, and uranium mines into a family-oligarchic petro-state partnered with Chevron, ExxonMobil, and European energy majors.

During the **Kazakh SSR** era (1920 to 1991), Soviet industrialization built Karaganda metallurgy, the Turksib railway, universal literacy, and the Baikonur Cosmodrome, alongside severe contradictions including the tragic 1930s collectivization famine and Cold War nuclear testing at Semipalatinsk. In the March 1991 USSR preservation referendum, over 94 percent of Kazakh voters backed keeping the Soviet Union intact.

After 1991, former Soviet republic leader **Nursultan Nazarbayev** pivoted to neoliberal privatization, handing Tengiz and Kashagan oilfields to US and European oil consortia while concentrating banking and media wealth in ruling-family hands. Fierce oil-worker strikes in **Zhanaozen** (2011) and nationwide **January 2022 ("Bloody January")** protests against LPG fuel-price liberalization exposed deep working-class anger over inequality.`,

  contradictions: [
    'Western oil majors (Chevron, ExxonMobil, Shell, Eni) control giant Caspian oilfields via production-sharing agreements while oil workers face low wages and union bans.',
    'Neoliberal privatization after 1991 concentrated banking, copper, and coal mines among politically connected oligarchs.',
    'The December 2011 Zhanaozen oil-worker massacre and January 2022 fuel-price uprising revealed sharp class polarization.',
    'Astana balances energy and Belt and Road rail corridors with China alongside Russian security ties and Western investment.'
  ],

  quickFacts: [
    { label: '1991 USSR Referendum', value: '94.1 percent of Kazakh voters supported preserving a renewed Soviet Union in March 1991 [1]' },
    { label: 'Western Oil Enclaves', value: 'Chevron and ExxonMobil lead giant Tengiz and Kashagan oil consortia formed in the 1990s [2]' },
    { label: '2011 Zhanaozen Strike', value: 'Police fired on striking oil workers in Mangystau, killing at least 16 protesters [2]' },
    { label: '2022 Bloody January', value: 'LPG fuel-price hikes sparked nationwide worker protests, forcing Nazarbayev\'s circle out [3]' },
  ],

  timeline: [
    {
      id: 'kazakhstan-1991-privatization-oil',
      title: '1. 1991 to 2010: Soviet Dissolution and Western Oil Privatization',
      period: '1991 to 2010',
      categoryTag: 'collapse-or-transition',
      summary: '94% vote to keep USSR (1991); Nazarbayev privatizes state industry and hands Tengiz oil to Chevron.',
      details: `Following the December 1991 dissolution of the USSR (despite 94 percent of Kazakh voters backing Union preservation in March 1991), **Nursultan Nazarbayev** launched rapid shock-therapy privatization, selling public mines, power grids, and factories at steep discounts. [1]

In 1993, Astana signed a 40-year deal with US oil giant **Chevron** over the giant Tengiz oilfield, followed by European and US consortia at Kashagan and Karachaganak, creating massive oligarchic fortunes while rural regions and industrial towns declined. [2]`,
      keyFigures: ['Nursultan Nazarbayev'],
      citationIds: [1, 2],
    },
    {
      id: 'kazakhstan-2011-zhanaozen-2022-uprising',
      title: '2. 2011 to Present: Zhanaozen Strikes, Bloody January 2022, and Multipolar Transit',
      period: '2011 to Present',
      categoryTag: 'challenges',
      summary: '2011 Zhanaozen oil strike shooting; January 2022 fuel uprising ends Nazarbayev\'s behind-the-scenes grip.',
      details: `In December 2011, after months of strikes for living wages in **Zhanaozen**, police opened fire on oil workers, killing over a dozen and imprisoning union organizers. In January 2022, sudden liberalization of LPG fuel prices in Mangystau ignited nationwide strikes and mass protests across Almaty, forcing **Kassym-Jomart Tokayev** to deploy CSTO peacekeepers while stripping Nazarbayev's family of key assets. [2][3]

Today, Kazakhstan holds the world's largest uranium output (Kazatomprom) and serves as a central **Belt and Road** rail bridge between China and Europe while workers continue fighting for independent unions. [3]`,
      keyFigures: ['Kassym-Jomart Tokayev', 'Nursultan Nazarbayev'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Martha Brill Olcott, Kazakhstan: Unfulfilled Promise (1991 Referendum and Privatization)',
      publisher: 'Carnegie Endowment',
      year: '2010',
      excerpt: 'Covers the March 1991 Soviet referendum, post-1991 asset privatization, and Nazarbayev\'s state.',
    },
    {
      id: 2,
      label: 'Human Rights Watch: Striking Oil, Striking Workers (2011 Zhanaozen Massacre in Kazakhstan)',
      url: 'https://www.hrw.org/',
      publisher: 'HRW',
      year: '2012',
      excerpt: 'Documents oil-worker strikes, Western oil consortia, and police shootings in Zhanaozen.',
    },
    {
      id: 3,
      label: 'Eurasianet and Jacobin: Kazakhstan\'s January 2022 Uprising and Fuel-Price Shock',
      url: 'https://jacobin.com/',
      publisher: 'Jacobin',
      year: '2022',
      excerpt: 'Analyzes working-class origins of the January 2022 protests and oligarchic wealth concentration.',
    },
  ],
};
