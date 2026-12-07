import type { CountryData } from '../types';

export const sudanData: CountryData = {
  id: 'sudan',
  name: 'Sudan',
  shortName: 'Sudan',
  flagEmoji: '🇸🇩',
  flagUrl: '/images/flags/sudan.svg',
  coverImage: '/images/history/sudan.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1956 to Present',
  capital: 'Khartoum',
  keyLeaders: [
    'Abd al-Khaliq Mahjub (SCP)',
    'Fatima Ahmed Ibrahim',
    'Shafi\' Ahmad al-Shaykh',
    'Jaafar Nimeiry',
    'Omar al-Bashir',
  ],
  governingParty: 'Military Transitional Sovereignty Council (Civil War)',
  governingIdeology: 'Capitalism (Military Junta and Civil War)',
  isHistoricState: false,
  officialGovUrl: 'https://www.sudan.gov.sd/',
  overviewText: `Sudan possesses one of Africa and the Arab world's most militant working-class and communist histories, centered on railwaymen in Atbara, the **Sudanese Communist Party (SCP)**, pioneering Marxist-feminist **Fatima Ahmed Ibrahim**, and three civilian revolutions (1964, 1985, and 2018 to 2019).

British imperialism ruled Sudan jointly with Egypt from 1899 to 1956, organizing the giant **Gezira Scheme** cotton plantation to feed Lancashire textile mills. Atbara railway workers and Gezira tenants built powerful unions alongside the **SCP** (founded 1946), while Fatima Ahmed Ibrahim founded the **Sudanese Women's Union** in 1952. Popular strikes toppled military dictator Ibrahim Abboud in the **1964 October Revolution**.

In 1971, after a brief pro-communist officer coup failed, General Jaafar Nimeiry executed SCP General Secretary **Abd al-Khaliq Mahjub** and union leader **Shafi' Ahmad al-Shaykh**, aligning with Washington and the IMF. Decades of **Omar al-Bashir's** Islamist-neoliberal rule (1989 to 2019) ended in the **2018 to 2019 Sudanese Revolution**, only for rival military factions (SAF and RSF) backed by foreign regional powers to plunge Sudan into devastating war in April 2023.`,

  contradictions: [
    'Since April 2023, armed conflict between the Sudanese Armed Forces (SAF) and the Rapid Support Forces (RSF) over gold mines and state power has displaced over ten million people.',
    'Foreign regional powers supply weapons and finance to warring military factions in exchange for gold, agricultural land, and Red Sea port access.',
    'Repeated military coups (1971, 1989, and 2021) crushed civilian neighborhood Resistance Committees and union-led democratic transitions.',
    'IMF fuel and bread subsidy cuts under both Bashir and post-2019 transitional elites sparked mass working-class impoverishment.'
  ],

  geopolitics: {
    imperialismDetails: 'After British colonial rule built the Gezira Scheme cotton plantations and partitioned north and south under divide-and-rule, post-1971 Sudan faced IMF subsidy austerity, the 1998 US bombing of the Al-Shifa pharmaceutical plant, sweeping US sanctions, and post-2018 UAE gold extraction and arms backing for the Rapid Support Forces.',
    allies: ['Sudanese Communist Party (Domestic Vanguard)', 'Resistance Committees (Domestic Mutual Aid)'],
    enemies: ['United Kingdom (Historic Condominium)', 'United States (Sanctions and IMF Austerity)', 'United Arab Emirates (Gold Smuggling and RSF Backing)'],
    regionalBlocs: ['African Union (AU)', 'IGAD', 'Arab League'],
  },

  quickFacts: [
    { label: 'Atbara Railway Workers and SCP', value: 'Sudan\'s railway union and Communist Party led the 1964 October Revolution [1]' },
    { label: 'Fatima Ahmed Ibrahim (1952)', value: 'Co-founded the Sudanese Women\'s Union and became Africa\'s first female parliamentarian (1965) [1]' },
    { label: '1971 Anti-Communist Purge', value: 'Nimeiry executed SCP leader Abd al-Khaliq Mahjub and unionists with Western intelligence support [2]' },
    { label: '2018 to 2019 Revolution', value: 'Neighborhood Resistance Committees and unions toppled Omar al-Bashir after 30 years of dictatorship [3]' },
  ],

  timeline: [
    {
      id: 'sudan-1899-gezira-atbara-scp',
      title: '1. 1899 to 1964: Gezira Cotton, Atbara Unions, and the October Revolution',
      period: '1899 to 1964',
      categoryTag: 'revolution',
      summary: 'British Gezira cotton extraction; Atbara railway strikes; 1964 general strike topples military rule.',
      details: `British colonial rule built the Gezira cotton scheme and Atbara railway workshops to extract raw cotton to Britain. Out of Atbara's railway workers and Khartoum students grew the **Sudanese Communist Party (SCP)** in 1946 and the **Sudan Workers Trade Union Federation (SWTUF)**, alongside **Fatima Ahmed Ibrahim's** Sudanese Women's Union (1952). [1]

After independence in 1956 and General Ibrahim Abboud's 1958 coup, a massive general strike and street uprising in October 1964 (the **October Revolution**) toppled Abboud and brought communists and women's leaders into parliament. [1]`,
      keyFigures: ['Abd al-Khaliq Mahjub', 'Fatima Ahmed Ibrahim', 'Shafi\' Ahmad al-Shaykh'],
      citationIds: [1],
    },
    {
      id: 'sudan-1969-nimeiry-1971-purge',
      title: '2. 1969 to 1985: Nimeiry\'s 1971 Purge, IMF Debt, and the 1985 Intifada',
      period: '1969 to 1985',
      categoryTag: 'challenges',
      summary: '1971 execution of Mahjub; US/IMF alignment and 1983 famine; 1985 popular uprising overthrows Nimeiry.',
      details: `Initially allied with leftists after seizing power in 1969, General **Jaafar Nimeiry** turned sharply rightward in July 1971 after crushing a brief left-wing officer revolt. Nimeiry hanged SCP leader **Abd al-Khaliq Mahjub**, union leader **Shafi' Ahmad al-Shaykh**, and southern socialist Joseph Garang, then aligned with Washington and the IMF. [2]

IMF austerity, southern civil war, and severe inflation triggered the April 1985 popular Intifada that ousted Nimeiry, though elites later blocked structural reform. [2]`,
      keyFigures: ['Jaafar Nimeiry', 'Abd al-Khaliq Mahjub', 'John Garang'],
      citationIds: [2],
    },
    {
      id: 'sudan-1989-bashir-privatization-south-sudan',
      title: '3. 1989 to 2018: Omar al-Bashir\'s Dictatorship and Neoliberal Privatization',
      period: '1989 to 2018',
      categoryTag: 'challenges',
      summary: '1989 coup bans unions and privatizes Gezira and Sudan Airways; 2011 South Sudan independence drains oil revenue.',
      details: `In 1989, General **Omar al-Bashir** seized power, dissolving independent unions, arresting communists, and privatizing public railways, Sudan Airways, and the Gezira irrigation scheme into regime-linked crony monopolies. [2]

After South Sudan voted for independence in 2011 (taking three-quarters of oil revenues), Bashir slashed bread and fuel subsidies while enriching the paramilitary **Rapid Support Forces (RSF)** through Darfur gold mining. [3]`,
      keyFigures: ['Omar al-Bashir', 'Hassan al-Turabi'],
      citationIds: [2, 3],
    },
    {
      id: 'sudan-2019-revolution-2023-war',
      title: '4. 2019 to Present: Resistance Committees, the 2021 Coup, and the 2023 Civil War',
      period: '2019 to Present',
      categoryTag: 'challenges',
      summary: '2019 revolution ousts Bashir; 2021 military coup; April 2023 SAF vs. RSF war devastates Sudan.',
      details: `Starting in Atbara in December 2018, the **Sudanese Revolution** united the Sudanese Professionals Association, neighborhood **Resistance Committees**, women, and leftists to topple Bashir in April 2019 and force a power-sharing transition. However, the transitional cabinet's adoption of IMF subsidy cuts weakened popular support, enabling General Abdel Fattah al-Burhan and RSF leader Hemedti to stage a military coup in October 2021. [3]

In April 2023, rivalry between the SAF and RSF over gold and military integration exploded into full-scale war, destroying Khartoum, killing tens of thousands, and displacing over ten million people while grassroots Resistance Committees organize mutual-aid kitchens (*takaya*) to keep communities alive. [3]`,
      keyFigures: ['Alaa Salah', 'Abdel Fattah al-Burhan', 'Mohamed Hamdan Dagalo (Hemedti)'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "heinemann-ahmad-sikainga-city-of-steel-and-fire-a-social-history"
    },
    {
      "id": 2,
      "citationId": "routledge-tareq-y-ismael-the-sudanese-communist-party-ideology-a"
    },
    {
      "id": 3,
      "citationId": "project-merip-jordans-2018-anti-imf-strike-teachers-syndicate-an",
      "excerpt": "Analyzes the 2018 to 2019 Resistance Committees, IMF austerity, and the 2023 SAF-RSF war."
    }
  ],
};
