import type { CountryData } from '../types';

export const jordanData: CountryData = {
  id: 'jordan',
  name: 'Jordan',
  shortName: 'Jordan',
  flagEmoji: '🇯🇴',
  flagUrl: '/images/flags/jordan.svg',
  coverImage: '/images/history/jordan.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1946 to Present',
  capital: 'Amman',
  keyLeaders: [
    'Suleiman Nabulsi',
    'Fuad Nassar (JCP)',
    'King Hussein',
    'King Abdullah II',
  ],
  governingParty: 'Hashemite Monarchy',
  governingIdeology: 'Capitalism (US-Backed Constitutional Monarchy)',
  isHistoricState: false,
  officialGovUrl: 'https://www.jordan.gov.jo/',
  overviewText: `Jordan was carved out by British imperialism in 1921 as a Hashemite buffer state on the East Bank of the Jordan River, later serving as a key **US and British Cold War military ally** whose monarchy crushed a popular 1956 anti-imperialist government, expelled Palestinian fedayeen in **1970 Black September**, and remains deeply tied to US bases, IMF austerity, and the 1994 Wadi Araba treaty with Israel.

Under the British Mandate of Transjordan, London financed and commanded the Arab Legion under British General Glubb Pasha. Following the 1948 Nakba (which brought hundreds of thousands of Palestinian refugees into Jordan and the West Bank), pan-Arab, communist, and nationalist protests forced King Hussein to dismiss Glubb Pasha in 1956 and appoint progressive Prime Minister **Suleiman Nabulsi**. Within months, Washington backed an April 1957 royal palace coup banning the **Jordanian Communist Party (JCP)** and all political parties.

In September 1970 (**Black September**), King Hussein's army (backed by US and Israeli mobilization) attacked PLO Palestinian resistance bases, killing thousands and driving the PLO to Lebanon. Since 1989 IMF structural adjustment triggered bread riots in Ma'an, Jordan has privatized potash and telecoms, signed the 1994 treaty with Israel, and hosted major US airbases while Jordanian workers (majority of Palestinian descent) demonstrate regularly in solidarity with Gaza.`,

  contradictions: [
    'Jordan hosts major US military installations (such as Muwaffaq Salti Air Base and Tower 22) and maintains a 1994 peace/gas treaty with Israel despite overwhelming public solidarity with Palestine.',
    'Multi-billion-dollar IMF debt programs force repeated fuel, bread, and income-tax hikes on working households (sparking 1989, 2012, and 2018 protests).',
    'Privatization of phosphates, potash, water, and ports drained public revenues into foreign corporate hands.',
    'High youth unemployment and scarce water resources strain urban working neighborhoods across Amman, Zarqa, and southern towns.'
  ],

  quickFacts: [
    { label: '1956 to 1957 Nabulsi Government', value: 'Popular nationalist-left coalition expelled British commander Glubb Pasha before 1957 US-backed coup [1]' },
    { label: '1970 Black September', value: 'Monarchy crushed Palestinian fedayeen movement with US and Israeli strategic backing [1]' },
    { label: '1989 and 2018 IMF Protests', value: 'IMF austerity and tax hikes sparked mass strikes and bread uprisings across Jordan [2]' },
    { label: 'US Military Base Hub', value: 'Receives over $1.4 billion yearly in US aid while hosting Pentagon bases and Israeli gas deals [3]' },
  ],

  timeline: [
    {
      id: 'jordan-1921-nabulsi-1957-coup',
      title: '1. 1921 to 1967: British Mandate, 1956 Nationalist Surge, and the 1957 Coup',
      period: '1921 to 1967',
      categoryTag: 'pre-revolution',
      summary: 'British creation of Transjordan; 1956 Suleiman Nabulsi government ousted by 1957 US-backed palace coup.',
      details: `Britain installed Emir Abdullah on the East Bank in 1921, funding the Arab Legion under British commander Glubb Pasha. After 1948, Palestinian refugees and East Bank workers built the **Jordanian Communist Party (JCP)** under **Fuad Nassar** and pan-Arab parties, forcing King Hussein to expel Glubb Pasha in 1956. [1]

Elected in October 1956, Prime Minister **Suleiman Nabulsi** moved to reject the US Eisenhower Doctrine and open ties with the USSR and China, prompting Washington to fund an April 1957 royal coup that declared martial law, jailed leftists, and placed Jordan on CIA and US financial subsidies. [1]`,
      keyFigures: ['Suleiman Nabulsi', 'Fuad Nassar', 'King Hussein'],
      citationIds: [1],
    },
    {
      id: 'jordan-1970-black-september-imf',
      title: '2. 1970 to 2010: Black September, 1989 IMF Riots, and 1994 Israel Treaty',
      period: '1970 to 2010',
      categoryTag: 'challenges',
      summary: '1970 crackdown on PLO; 1989 Ma\'an IMF bread riots; 1994 Wadi Araba treaty with Israel.',
      details: `After Israel occupied the West Bank in 1967, the **PLO** and **PFLP** operated freely in Jordan, winning historic defense at Karameh (1968). Fearing revolutionary "dual power," King Hussein launched **Black September** in 1970 (with US naval Sixth Fleet mobilization), killing thousands and expelling Palestinian fighters. [1]

In April 1989, IMF structural adjustment sparked massive bread riots in southern Ma'an, forcing King Hussein to lift martial law even as the 1990s brought sweeping privatization and the unpopular 1994 **Wadi Araba peace treaty** with Israel. [2]`,
      keyFigures: ['King Hussein', 'George Habash (PFLP)'],
      citationIds: [1, 2],
    },
    {
      id: 'jordan-2011-austerity-gaza-present',
      title: '3. 2011 to Present: Anti-IMF Strikes, Teachers\' Union Crackdown, and Gaza Solidarity',
      period: '2011 to Present',
      categoryTag: 'challenges',
      summary: '2018 general strike topples PM over IMF tax bill; 2020 Teachers\' Syndicate ban; 2023 to 2024 Gaza protests.',
      details: `Under **King Abdullah II**, IMF deals privatized potash and telecoms while signing a 10-billion-dollar Israeli gas import deal. In 2018, a nationwide professionals' and workers' strike against an IMF income-tax bill forced Prime Minister Hani al-Mulki to resign, followed in 2019 to 2020 by a historic **Teachers' Syndicate** strike that the state later crushed by dissolving the union. [2][3]

During Israel's 2023 to 2024 genocide in Gaza, massive daily protests in Amman demanded the cancellation of the 1994 Wadi Araba treaty, closure of US bases, and an end to land-bridge trade routes to Israel. [3]`,
      keyFigures: ['King Abdullah II', 'Nasser Judeh'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Joseph Massad, Colonial Effects: The Making of National Identity in Jordan (1957 Coup and Black September)',
      publisher: 'Columbia University Press',
      year: '2001',
      excerpt: 'Analyzes British colonial creation of Jordan, the 1957 US-backed coup, and 1970 Black September.',
    },
    {
      id: 2,
      label: 'Tariq Tell, The Social and Economic Origins of Monarchy in Jordan (IMF Riots and Privatization)',
      publisher: 'Palgrave Macmillan',
      year: '2013',
      excerpt: 'Documents the 1989 Ma\'an uprising, IMF structural adjustment, and class politics.',
    },
    {
      id: 3,
      label: 'MERIP: Jordan\'s 2018 Anti-IMF Strike, Teachers\' Syndicate, and Gaza Solidarity Protests',
      url: 'https://merip.org/',
      publisher: 'Middle East Research and Information Project',
      year: '2024',
      excerpt: 'Covers IMF tax protests, US base presence, and anti-normalization demonstrations.',
    },
  ],
};
