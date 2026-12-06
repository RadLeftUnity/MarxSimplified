import type { CountryData } from '../types';

export const kyrgyzstanData: CountryData = {
  id: 'kyrgyzstan',
  name: 'Kyrgyzstan',
  shortName: 'Kyrgyzstan',
  flagEmoji: '🇰🇬',
  flagUrl: '/images/flags/kyrgyzstan.svg',
  coverImage: '/images/history/kyrgyzstan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1991 to Present',
  capital: 'Bishkek',
  keyLeaders: [
    'Askar Akayev',
    'Kurmanbek Bakiyev',
    'Almazbek Atambayev',
    'Sadyr Japarov',
  ],
  governingParty: 'Mekenchil (Presidential System)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  counterpartInfo: {
    id: 'ussr',
    name: 'Soviet Union (1922 to 1991)',
    label: 'Historic Socialist Counterpart',
    contrastText:
      'Contrast post-1991 shock-therapy deindustrialization and migrant remittance dependency with the Kirghiz SSR (1924 to 1991), which built hydroelectric dams, universal literacy, and collective farming.',
  },
  officialGovUrl: 'https://www.president.kg/',
  overviewText: `Kyrgyzstan underwent Central Asia's most rapid **IMF shock-therapy privatization** after the 1991 collapse of the **Soviet Union**, suffering severe deindustrialization and rural poverty that fueled three popular revolutions (2005, 2010, and 2020) against corrupt ruling clans.

During the **Kirghiz SSR** (1924 to 1991), Soviet development built the giant Toktogul hydroelectric cascade, Bishkek machine factories, universal public healthcare, and world-renowned literature (Chinghiz Aitmatov); in March 1991, 88.7 percent of voters backed preserving the USSR. After 1991, President **Askar Akayev** became an IMF "showcase" by dismantling collective farms overnight, adopting the som currency, and entering the WTO first in the former USSR, collapsing domestic manufacturing and handing the giant **Kumtor gold mine** to Canadian monopoly Cameco/Centerra on deeply unequal terms.

Mass protests over poverty, electricity privatization, and clan corruption toppled Akayev in 2005 (Tulip Revolution), Kurmanbek Bakiyev in 2010, and Sooronbay Jeenbekov in 2020. Under **Sadyr Japarov**, Bishkek reclaimed full state ownership of the **Kumtor gold mine** in 2022 while relying heavily on migrant worker remittances and Chinese Belt and Road trade.`,

  contradictions: [
    'Post-1991 IMF shock therapy destroyed Bishkek\'s Soviet-era industrial base, forcing up to a third of the labor force to migrate to Russia for remittances.',
    'Canadian gold monopoly Centerra extracted Kumtor gold for decades with minimal royalties and severe high-altitude glacier damage until 2022 state takeover.',
    'Deep north-south regional divides and oligarchic clan politics repeatedly destabilize governments.',
    'Energy shortages and aging Soviet-era power plants cause winter electricity crises.'
  ],

  quickFacts: [
    { label: '1991 IMF Shock Therapy', value: 'Rapidly liquidated collective farms and state factories, collapsing industrial GDP [1]' },
    { label: 'Three Popular Revolutions', value: 'Street uprisings toppled presidents in 2005, 2010, and 2020 over utility hikes and corruption [2]' },
    { label: '2022 Kumtor Gold Reclamation', value: 'State reclaimed 100 percent ownership of the giant Kumtor mine from Canadian Centerra Gold [3]' },
    { label: 'Migrant Remittance Reliance', value: 'Remittances from workers abroad make up roughly a quarter to a third of national GDP [3]' },
  ],

  timeline: [
    {
      id: 'kyrgyzstan-1991-shock-therapy-kumtor',
      title: '1. 1991 to 2010: IMF Shock Therapy, Kumtor Gold, and Two Revolutions',
      period: '1991 to 2010',
      categoryTag: 'collapse-or-transition',
      summary: 'Rapid privatization collapses industry; Canadian firm gets Kumtor gold; 2005 and 2010 uprisings.',
      details: `Becoming an early test bed for **IMF shock therapy** in 1992 to 1995, **Askar Akayev** liquidated collective farms and state factories, triggering steep poverty while awarding Canadian firm Cameco (later Centerra Gold) control of the **Kumtor** high-altitude gold mine. [1]

In 2005, protests ousted Akayev in the Tulip Revolution. When successor **Kurmanbek Bakiyev** privatized state power grids and doubled electricity tariffs in April 2010, mass working-class protests stormed government buildings in Bishkek, ousting Bakiyev amid heavy casualties and tragic June 2010 violence in Osh. [2]`,
      keyFigures: ['Askar Akayev', 'Kurmanbek Bakiyev', 'Roza Otunbayeva'],
      citationIds: [1, 2],
    },
    {
      id: 'kyrgyzstan-2020-japarov-kumtor-present',
      title: '2. 2020 to Present: October 2020 Uprising and Kumtor Nationalization',
      period: '2020 to Present',
      categoryTag: 'policies',
      summary: '2020 protests bring Sadyr Japarov to power; 2022 state reclamation of Kumtor gold mine.',
      details: `Following rigged parliamentary elections in October 2020, mass protests toppled Sooronbay Jeenbekov and brought populist **Sadyr Japarov** to power. In 2021 to 2022, Bishkek seized operational control of the **Kumtor gold mine** and reached a settlement ending Canadian Centerra Gold's ownership, redirecting gold revenues to the state budget. [3]

At the same time, Japarov consolidated presidential authority, tightened media restrictions, and partnered with China and Uzbekistan on the strategic **China-Kyrgyzstan-Uzbekistan railway** while migrant workers abroad continue sustaining household incomes. [3]`,
      keyFigures: ['Sadyr Japarov', 'Almazbek Atambayev'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Kathleen Collins, Clan Politics and Regime Transition in Central Asia (Kyrgyzstan Shock Therapy)',
      publisher: 'Cambridge University Press',
      year: '2006',
      excerpt: 'Documents post-1991 IMF privatization, deindustrialization, and clan accumulation in Kyrgyzstan.',
    },
    {
      id: 2,
      label: 'Erica Marat, The Tulip Revolution and April 2010 Uprising in Kyrgyzstan',
      publisher: 'Central Asia-Caucasus Institute',
      year: '2010',
      excerpt: 'Examines the 2005 and 2010 uprisings triggered by electricity privatization and tariff hikes.',
    },
    {
      id: 3,
      label: 'Eurasianet and Reuters: Kyrgyzstan\'s 2022 Kumtor Gold Mine Nationalization and Remittances',
      url: 'https://eurasianet.org/',
      publisher: 'Eurasianet',
      year: '2024',
      excerpt: 'Covers the 2022 Kumtor gold takeover, migrant remittances, and regional rail projects.',
    },
  ],
};
