import type { CountryData } from '../types';

export const moroccoData: CountryData = {
  id: 'morocco',
  name: 'Morocco',
  shortName: 'Morocco',
  flagEmoji: '🇲🇦',
  flagUrl: '/images/flags/morocco.svg',
  coverImage: '/images/history/morocco.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1956 to Present',
  capital: 'Rabat',
  keyLeaders: [
    'Abd el-Krim al-Khattabi',
    'Mehdi Ben Barka',
    'Abraham Serfaty',
    'King Mohammed VI',
  ],
  governingParty: 'Constitutional Monarchy (RNI-led Coalition)',
  governingIdeology: 'Capitalism (Constitutional Monarchy)',
  isHistoricState: false,
  officialGovUrl: 'https://www.maroc.ma/',
  overviewText: `Morocco's modern history spans **Abd el-Krim's** pioneering anti-colonial Rif Republic (1921 to 1926), the assassinated anti-imperialist **Mehdi Ben Barka**, decades of monarchic repression during the "Years of Lead," IMF bread riots, and ongoing occupation of Western Sahara.

After France and Spain partitioned Morocco into protectorates in 1912, Amazigh guerrilla strategist **Abd el-Krim** defeated Spanish armies at Annual (1921) and established the **Rif Republic**, inspiring anti-colonial revolutionaries from Ho Chi Minh to Che Guevara before a joint French-Spanish chemical-warfare invasion crushed it in 1926. Following independence in 1956, socialist leader **Mehdi Ben Barka** organized workers, peasants, and the 1966 **Tricontinental Conference** in Havana before being kidnapped and murdered in Paris in 1965 by Moroccan intelligence with French and Mossad assistance.

Under King Hassan II's US- and French-backed "Years of Lead," Marxist-Leninists such as **Abraham Serfaty** (Ila al-Amam) endured decades of torture and prison while 1980s IMF austerity triggered deadly bread riots. Today, Morocco remains tied to European and US neoliberal trade agreements and Moroccan-controlled phosphate extraction in occupied Western Sahara.`,

  contradictions: [
    'Royal conglomerates and foreign European firms dominate banking, agribusiness, and mining while rural and youth unemployment remains high.',
    'Morocco\'s 1975 annexation and occupation of Western Sahara (and its phosphate reserves) fuels protracted conflict with the Polisario Front.',
    'Neoliberal privatization of water, transport, and agricultural land for EU export crops worsens domestic water scarcity and living costs.',
    'Normalization with Israel under the 2020 US-brokered Abraham Accords clashes sharply with mass Moroccan working-class solidarity with Palestine.'
  ],

  quickFacts: [
    { label: 'Rif Republic (1921 to 1926)', value: 'Abd el-Krim defeated Spanish colonial forces before joint French-Spanish chemical bombing [1]' },
    { label: 'Mehdi Ben Barka (1965)', value: 'Architect of the Tricontinental anti-imperialist conference, disappeared in Paris [2]' },
    { label: 'Ila al-Amam and Years of Lead', value: 'Marxist-Leninist organizer Abraham Serfaty spent 17 years imprisoned for opposing monarchy and Sahara occupation [2]' },
    { label: '1981 and 1984 Bread Riots', value: 'IMF structural adjustment food price hikes sparked mass working-class uprisings in Casablanca and Rif [3]' },
  ],

  timeline: [
    {
      id: 'morocco-1912-rif-republic',
      title: '1. 1912 to 1956: Colonial Protectorate, Rif Republic, and Independence',
      period: '1912 to 1956',
      categoryTag: 'pre-revolution',
      summary: 'French-Spanish partition; Abd el-Krim builds the anti-colonial Rif Republic (1921 to 1926); 1956 independence.',
      details: `Under the 1912 Treaty of Fez, France and Spain carved Morocco into colonial zones, seizing fertile plains and phosphate mines. In 1921, **Abd el-Krim al-Khattabi** united Rifian fighters to annihilate a Spanish colonial army at Annual and declare the independent **Rif Republic**, abolishing tribal blood feuds and building modern schools. [1]

Fearful that the Rif's example would ignite North Africa, France and Spain deployed half a million troops and poison gas to crush the republic in 1926. Post-WWII dockworker strikes led by the Moroccan Workers' Union (UMT) and urban resistance forced France to concede independence in 1956. [1]`,
      keyFigures: ['Abd el-Krim al-Khattabi', 'Mahjoub Ben Seddik'],
      citationIds: [1],
    },
    {
      id: 'morocco-1959-ben-barka-years-of-lead',
      title: '2. 1959 to 1990: Mehdi Ben Barka, Ila al-Amam, and IMF Bread Riots',
      period: '1959 to 1990',
      categoryTag: 'challenges',
      summary: '1965 assassination of Mehdi Ben Barka; 1975 Western Sahara occupation; 1980s IMF bread riots.',
      details: `Breaking from conservative nationalists, **Mehdi Ben Barka** founded the socialist UNFP in 1959 and championed global anti-imperialist unity as chair of the **Tricontinental Conference** preparatory committee. In October 1965, Ben Barka was abducted in Paris and murdered by King Hassan II's security chief with French and Israeli intelligence involvement. [2]

During the "Years of Lead," King Hassan II imprisoned thousands of students and **Ila al-Amam** Marxist-Leninists including **Abraham Serfaty**, who opposed the 1975 annexation of Western Sahara. In 1981 and 1984, IMF-mandated flour and sugar price hikes triggered massive working-class bread riots in Casablanca and northern Morocco, met with lethal army fire. [2][3]`,
      keyFigures: ['Mehdi Ben Barka', 'Abraham Serfaty', 'Saïda Menebhi'],
      citationIds: [2, 3],
    },
    {
      id: 'morocco-1999-neoliberalism-sahara-present',
      title: '3. 1999 to Present: Neoliberal Free Trade, Social Protests, and Abraham Accords',
      period: '1999 to Present',
      categoryTag: 'challenges',
      summary: 'EU/US free trade agreements, 2011 February 20 protests, 2016 Hirak Rif movement, and Palestine solidarity.',
      details: `Under King Mohammed VI, privatization and EU/US free trade pacts expanded export manufacturing and tourism while royal holding companies consolidated banking and retail. During the 2011 Arab Spring, the **February 20 Movement** forced limited constitutional concessions, followed by the 2016 to 2017 **Hirak Rif** protests led by Nasser Zefzafi demanding hospitals, jobs, and an end to state neglect. [3]

In 2020, Rabat normalized relations with Israel in exchange for US recognition of Moroccan sovereignty over Western Sahara, triggering ongoing mass demonstrations across Moroccan cities in solidarity with Gaza and Palestine. [3]`,
      keyFigures: ['Nasser Zefzafi', 'King Mohammed VI'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'C.R. Pennell, A Country with a Government and a Flag: The Rif War in Morocco, 1921 to 1926',
      publisher: 'Menas Press',
      year: '1986',
      excerpt: 'Historical study of Abd el-Krim\'s anti-colonial Rif Republic and French-Spanish intervention.',
    },
    {
      id: 2,
      label: 'Susan Gilson Miller, A History of Modern Morocco (Ben Barka, Years of Lead, and Ila al-Amam)',
      publisher: 'Cambridge University Press',
      year: '2013',
      excerpt: 'Documents the 1965 Ben Barka abduction, Abraham Serfaty, and state repression.',
    },
    {
      id: 3,
      label: 'MERIP: Morocco\'s IMF Riots, Hirak Rif, and Western Sahara',
      url: 'https://merip.org/',
      publisher: 'Middle East Research and Information Project',
      year: '2024',
      excerpt: 'Analyzes neoliberalism, Western Sahara phosphate extraction, and popular protest movements.',
    },
  ],
};
