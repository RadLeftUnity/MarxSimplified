import type { CountryData } from '../types';

export const bhutanData: CountryData = {
  id: 'bhutan',
  name: 'Bhutan',
  shortName: 'Bhutan',
  flagEmoji: '🇧🇹',
  flagUrl: '/images/flags/bhutan.svg',
  coverImage: '/images/history/bhutan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1907 to Present',
  capital: 'Thimphu',
  keyLeaders: [
    'Ugyen Wangchuck',
    'Jigme Singye Wangchuck',
    'Jigme Khesar Namgyel Wangchuck',
    'Tshering Tobgay',
  ],
  governingParty: 'People\'s Democratic Party (Constitutional Monarchy)',
  governingIdeology: 'Capitalism (Constitutional Monarchy)',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.bt/',
  overviewText: `Bhutan is a Himalayan kingdom whose modern political economy is shaped by its 1949/2007 security and hydropower relationship with **India**, the 1950s abolition of feudal serfdom alongside **Gross National Happiness (GNH)** branding, and the deeply suppressed **1990 ethnic cleansing of ~100,000 Nepali-speaking Lhotshampa** farmers from southern Bhutan.

After resisting British East India Company annexation in the 1865 Duar War (losing fertile Assam and Bengal Duars plains), Bhutan's Wangchuck hereditary monarchy was consolidated in 1907 with British backing. Under the 1949 Indo-Bhutan Treaty, New Delhi guided Thimphu's foreign policy while financing highways and massive Himalayan hydroelectric dams (Chukha, Tala) exporting electricity to India.

While King Jigme Dorji Wangchuck abolished formal serfdom in the 1950s and Bhutan popularized "Gross National Happiness," the monarchy enforced strict cultural assimilation ("One Nation, One People") in 1988 to 1990, stripping citizenship from southern **Lhotshampa** peasants and forcing roughly 100,000 into UN refugee camps in Nepal. Today, Bhutan balances hydropower debt to India, youth emigration to Australia, and careful border talks with China.`,

  contradictions: [
    'Roughly 100,000 Lhotshampa refugees expelled in the early 1990s were never allowed to return to their southern farmlands.',
    'Heavy reliance on Indian-financed hydropower exports leaves Bhutan indebted and dependent on a single regional buyer.',
    'High youth unemployment has sparked a massive brain-drain migration of young educated Bhutanese to Australia and the West.',
    'Careful navigation between Indian strategic dominance and border negotiations with China constrains independent diplomacy.'
  ],

  quickFacts: [
    { label: '1950s Abolition of Serfdom', value: 'Third Druk Gyalpo abolished feudal serfdom and opened modern public schools [1]' },
    { label: '1990 Lhotshampa Expulsion', value: 'Monarchy stripped citizenship from ~100,000 Nepali-speaking southern farmers [2]' },
    { label: 'Hydropower Export Economy', value: 'Indian-built Himalayan dams supply electricity exports as Bhutan\'s main revenue [3]' },
    { label: '2008 Constitutional Shift', value: 'Monarchy introduced parliamentary elections while retaining strong royal prerogative [1]' },
  ],

  timeline: [
    {
      id: 'bhutan-1907-serfdom-indian-treaty',
      title: '1. 1907 to 1985: Wangchuck Monarchy, Land Reform, and Indian Hydropower',
      period: '1907 to 1985',
      categoryTag: 'pre-revolution',
      summary: '1907 British-backed monarchy; 1949 India treaty; 1950s end of serfdom and Chukha dam.',
      details: `Following British colonial wars over the Assam Duars, **Ugyen Wangchuck** established Bhutan's hereditary monarchy in 1907. In 1949, independent India signed a treaty preserving British-era strategic guidance while funding Bhutan's first paved roads. [1]

In the 1950s, King Jigme Dorji Wangchuck formally abolished serfdom and slavery, capped large private landholdings, and built free public schools and clinics, funded increasingly by Indian-financed hydropower plants exporting electricity southward. [1]`,
      keyFigures: ['Ugyen Wangchuck', 'Jigme Dorji Wangchuck'],
      citationIds: [1],
    },
    {
      id: 'bhutan-1990-lhotshampa-expulsion-present',
      title: '2. 1990 to Present: Lhotshampa Expulsion, 2008 Transition, and Youth Emigration',
      period: '1990 to Present',
      categoryTag: 'challenges',
      summary: '1990 expulsion of 100,000 Lhotshampas; 2008 constitution; hydropower debt and youth emigration to Australia.',
      details: `Fearing demographic and pro-democracy mobilization among southern **Lhotshampa** (ethnic Nepali) farmers, the monarchy enforced the 1985 Citizenship Act and 1989 Driglam Namzha dress/language decrees, violently crushing southern protests and expelling roughly 100,000 citizens into Nepali refugee camps (most later resettled in Western countries). [2]

Transitioning to a constitutional monarchy in 2008, Bhutan expanded rural clinics and forest conservation, yet rising hydropower construction debt and stagnant private-sector wages have driven tens of thousands of young Bhutanese to emigrate to Australia since 2022. [3]`,
      keyFigures: ['Jigme Singye Wangchuck', 'Tek Nath Rizal', 'Tshering Tobgay'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Karma Phuntsho, The History of Bhutan (Monarchy, Serfdom Abolition, and India Treaties)',
      publisher: 'Random House India',
      year: '2013',
      excerpt: 'Comprehensive history of the Wangchuck monarchy, 1950s land reform, and Indo-Bhutan relations.',
    },
    {
      id: 2,
      label: 'Michael Hutt, Unbecoming Citizens: Culture, Nationhood, and the Flight of Refugees from Bhutan',
      publisher: 'Oxford University Press',
      year: '2003',
      excerpt: 'Documents the 1988 to 1992 expulsion of ~100,000 Lhotshampa farmers from southern Bhutan.',
    },
    {
      id: 3,
      label: 'World Bank and The Diplomat: Bhutan\'s Hydropower Debt and Youth Emigration Crisis',
      publisher: 'The Diplomat / World Bank',
      year: '2024',
      excerpt: 'Analyzes hydropower dependency on India and large-scale youth emigration.',
    },
  ],
};
