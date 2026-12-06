import type { CountryData } from '../types';

export const equatorialGuineaData: CountryData = {
  id: 'equatorial-guinea',
  name: 'Equatorial Guinea',
  shortName: 'Eq. Guinea',
  flagEmoji: '🇬🇶',
  flagUrl: '/images/flags/equatorial-guinea.svg',
  coverImage: '/images/history/equatorial-guinea.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1968 to Present',
  capital: 'Malabo',
  keyLeaders: [
    'Atanasio Ndongo Miyone',
    'Francisco Macías Nguema',
    'Teodoro Obiang Nguema Mbasogo',
  ],
  governingParty: 'Democratic Party of Equatorial Guinea (PDGE)',
  governingIdeology: 'Capitalism (Rentier Kleptocracy)',
  isHistoricState: false,
  officialGovUrl: 'https://www.guineaecuatorialpress.com/',
  overviewText: `Equatorial Guinea is a stark textbook example of the capitalist **"resource curse"**: despite becoming sub-Saharan Africa's highest per-capita GDP state during its 1990s to 2000s **US ExxonMobil oil boom**, the overwhelming majority of its citizens still lack clean running water, reliable electricity, and quality public healthcare while the ruling Obiang family hoards billions.

Colonized by Spain (Bioko island and mainland Río Muni), the territory operated as a brutal cacao plantation enclave using indentured Nigerian contract laborers on Fernando Po (Bioko). Upon independence in 1968, **Francisco Macías Nguema** quickly dismantled opposition, killed or exiled nearly a third of the population, and collapsed the cocoa economy before being overthrown in 1979 by his nephew, **Teodoro Obiang Nguema Mbasogo**.

In the mid-1990s, US oil giants **Mobil (ExxonMobil)**, **Marathon Oil**, and **Amerada Hess** discovered massive offshore oilfields near Malabo. Turning a blind eye to torture and rigged elections, Washington reopened its embassy and partnered closely with Obiang (the world's longest-serving head of state), funneling oil billions through US Riggs Bank accounts into luxury Paris mansions while ordinary Equatorial Guineans remained impoverished.`,

  contradictions: [
    'US and transnational oil majors extracted tens of billions in offshore petroleum while most neighborhoods in Bata and Malabo lacked basic sanitation and clinics.',
    'Teodoro Obiang\'s 45-plus-year dynastic rule crushes independent trade unions, opposition parties, and investigative journalism.',
    'Membership in the Central African CFA franc zone ties Equatorial Guinea\'s reserves to Paris despite its Spanish colonial heritage.',
    'Declining mature oilfields expose an un-diversified economy with neglected agriculture and fisheries.'
  ],

  quickFacts: [
    { label: 'Colonial Cocoa Plantations', value: 'Spain relied on exploited Nigerian contract labor on Bioko cacao estates until 1968 [1]' },
    { label: 'ExxonMobil Oil Boom (1995)', value: 'US oil companies turned Equatorial Guinea into a major Gulf of Guinea petro-state [2]' },
    { label: 'Riggs Bank Scandal (2004)', value: 'US Senate probe exposed ExxonMobil and Riggs Bank laundering hundreds of millions for Obiang [2]' },
    { label: 'Extreme Inequality', value: 'High nominal GDP per capita masks over 70 percent poverty and poor public health indicators [3]' },
  ],

  timeline: [
    {
      id: 'eq-guinea-1778-spanish-macias',
      title: '1. 1778 to 1979: Spanish Cocoa Plantations and Macías Nguema\'s Terror',
      period: '1778 to 1979',
      categoryTag: 'pre-revolution',
      summary: 'Spanish cocoa plantations exploit Bioko; 1968 independence under Francisco Macías Nguema ends in terror.',
      details: `Spain built profitable cacao and timber exports on Bioko island using forced Fang labor and tens of thousands of poorly treated Nigerian contract workers. After independence in October 1968, **Francisco Macías Nguema** murdered rival nationalist **Atanasio Ndongo**, outlawed opposition parties, closed schools and churches, and drove 40,000 Nigerian workers to flee, wrecking the economy before his 1979 overthrow and execution. [1]`,
      keyFigures: ['Atanasio Ndongo Miyone', 'Francisco Macías Nguema'],
      citationIds: [1],
    },
    {
      id: 'eq-guinea-1995-exxonmobil-oil-boom',
      title: '2. 1995 to 2014: US Oil Majors, Riggs Bank, and Petro-Kleptocracy',
      period: '1995 to 2014',
      categoryTag: 'challenges',
      summary: 'ExxonMobil and Marathon unlock Zafiro oilfield; billions siphoned abroad while domestic poverty persists.',
      details: `In 1995, Mobil (later **ExxonMobil**) unlocked the giant offshore **Zafiro** oilfield, transforming Equatorial Guinea into a major oil exporter. Despite atrocious human rights abuses under **Teodoro Obiang**, Washington backed US oil firms, and a 2004 US Senate investigation revealed Riggs Bank held over 700 million dollars in secret Obiang family accounts. [2]

While prestige airports and empty conference centers were built in Malabo and Oyala, public schools, maternal care, and clean water remained severely underfunded, and a 2004 British-backed mercenary coup plot ("Wonga Coup") underscored imperialist rivalries over Gulf of Guinea oil. [2]`,
      keyFigures: ['Teodoro Obiang Nguema Mbasogo', 'Teodorin Nguema Obiang'],
      citationIds: [2],
    },
    {
      id: 'eq-guinea-2015-post-oil-present',
      title: '3. 2015 to Present: Declining Oil Output, IMF Talks, and Dynastic Continuity',
      period: '2015 to Present',
      categoryTag: 'challenges',
      summary: 'Maturing oilfields shrink revenues; 2021 Bata munitions blast; succession grooming of Teodorin Obiang.',
      details: `As Zafiro output declined after 2015 and global oil prices fluctuated, Equatorial Guinea's GDP contracted sharply, forcing Malabo into IMF surveillance talks while Vice President Teodorin Obiang faced corruption seizures in France and the US. In 2021, negligent military munitions explosions in Bata killed over a hundred civilians and leveled working-class homes, highlighting state decay beneath oil wealth. [3]`,
      keyFigures: ['Teodoro Obiang Nguema Mbasogo', 'Teodorin Nguema Obiang'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Ibrahim Sundiata, Equatorial Guinea: Colonialism, State Terror, and the Search for Stability',
      publisher: 'Westview Press',
      year: '1990',
      excerpt: 'Covers Spanish Bioko cocoa plantations, 1968 independence, and Macías Nguema\'s regime.',
    },
    {
      id: 2,
      label: 'Ken Silverstein and US Senate Permanent Subcommittee on Investigations: ExxonMobil, Riggs Bank, and Equatorial Guinea',
      publisher: 'Harper\'s / US Senate',
      year: '2004',
      excerpt: 'Documents US oil company payments, secret Riggs Bank accounts, and Obiang kleptocracy.',
    },
    {
      id: 3,
      label: 'Human Rights Watch and IMF: Equatorial Guinea\'s Resource Curse and Post-Oil Crisis',
      url: 'https://www.hrw.org/',
      publisher: 'HRW / IMF',
      year: '2024',
      excerpt: 'Analyzes poverty amid oil wealth, the 2021 Bata blast, and repression of dissent.',
    },
  ],
};
