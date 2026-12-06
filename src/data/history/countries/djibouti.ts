import type { CountryData } from '../types';

export const djiboutiData: CountryData = {
  id: 'djibouti',
  name: 'Djibouti',
  shortName: 'Djibouti',
  flagEmoji: '🇩🇯',
  flagUrl: '/images/flags/djibouti.svg',
  coverImage: '/images/history/djibouti.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1977 to Present',
  capital: 'Djibouti City',
  keyLeaders: [
    'Mahmoud Harbi',
    'Hassan Gouled Aptidon',
    'Ismaïl Omar Guelleh',
  ],
  governingParty: 'People\'s Rally for Progress (RPP)',
  governingIdeology: 'Capitalism (Rentier Port State)',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.dj/',
  overviewText: `Positioned at the strategic **Bab el-Mandeb Strait** linking the Red Sea and Indian Ocean, Djibouti is a tiny former French colony transformed into a geopolitically decisive port corridor hosting permanent military bases of the **United States (Camp Lemonnier)**, **France**, **China**, and **Japan** while serving as landlocked Ethiopia's primary maritime lifeline.

Colonized as French Somaliland in 1884 to rival British Aden across the strait, Djibouti was built around the French port and Franco-Ethiopian railway. In 1958, pan-Somali anti-colonial leader **Mahmoud Harbi** campaigned for a "No" vote against de Gaulle's French Community, only for Paris to rig the vote, crush protests, and see Harbi die in a suspicious 1960 plane crash. Djibouti remained France's last continental African colony until 1977.

Since independence, Djibouti has operated as a **rentier port and military-base economy** under Hassan Gouled Aptidon (1977 to 1999) and his nephew **Ismaïl Omar Guelleh** (1999 to present). While foreign base leases and Chinese-built Doraleh port and Addis Ababa-Djibouti electric railway generate transit rents, domestic youth unemployment, arid poverty, and tight political control persist.`,

  contradictions: [
    'Over a hundred million dollars annually in foreign military base rents and port fees enriches ruling elites while urban and rural poverty remain widespread.',
    'Hosting competing US (Camp Lemonnier), French, and Chinese bases ties Djibouti\'s sovereignty to great-power Red Sea rivalries.',
    'Heavy dependence on imported food and water leaves working families exposed to inflation and drought.',
    'Longstanding one-party dominance by the RPP restricts independent trade unions and opposition organizing.'
  ],

  quickFacts: [
    { label: 'Mahmoud Harbi (1958)', value: 'Anti-colonial labor organizer who opposed French rule before dying in a 1960 plane crash [1]' },
    { label: 'Last French Mainland Colony', value: 'France held Djibouti until June 1977, retaining a permanent military base [1]' },
    { label: 'Global Military Base Hub', value: 'Simultaneously hosts US Camp Lemonnier, France\'s FFDJ, and China\'s first overseas logistics base [2]' },
    { label: 'Ethiopia Rail and Port Lifeline', value: 'Chinese-built Addis Ababa-Djibouti electric railway and Doraleh port handle most Ethiopian trade [3]' },
  ],

  timeline: [
    {
      id: 'djibouti-1884-harbi-1977-independence',
      title: '1. 1884 to 1977: French Somaliland, Mahmoud Harbi, and Delayed Independence',
      period: '1884 to 1977',
      categoryTag: 'pre-revolution',
      summary: 'France builds Red Sea port and railway; rigs 1958 and 1967 referendums against Mahmoud Harbi; 1977 freedom.',
      details: `France seized Obock and Djibouti in 1884 to control the Red Sea choke point and built the Addis Ababa railway with local labor. In 1958, dockworkers' leader **Mahmoud Harbi** rallied Djiboutians to vote "No" to French rule, but Paris manipulated the vote, expelled oppositionists, and built a literal barbed-wire barrier around Djibouti City in 1967. [1]

Harbi died in a mysterious 1960 plane crash over Italy; mounting strikes and liberation pressure finally forced France to concede independence in June 1977 under **Hassan Gouled Aptidon**, while retaining French troops. [1]`,
      keyFigures: ['Mahmoud Harbi', 'Hassan Gouled Aptidon'],
      citationIds: [1],
    },
    {
      id: 'djibouti-1991-civil-war-lemonnier',
      title: '2. 1991 to 2015: Afar-Issa Conflict, US Camp Lemonnier, and Port Expansion',
      period: '1991 to 2015',
      categoryTag: 'challenges',
      summary: '1991 FRUD rebellion; 2002 US Camp Lemonnier drone base opens; Guelleh consolidates port-rent rule.',
      details: `Marginalization of Afar pastoralists sparked the 1991 to 1994 FRUD insurgency, resolved through power-sharing that left **Ismaïl Omar Guelleh** in command from 1999 onward. Following 2001, Washington leased **Camp Lemonnier** (the Pentagon's largest permanent base in Africa) as a hub for US drone warfare in Yemen and Somalia. [2]

Meanwhile, Dubai-based DP World initially built the Doraleh Container Terminal before Djibouti seized the concession in 2018 amid a fierce legal battle over port sovereignty. [2][3]`,
      keyFigures: ['Ismaïl Omar Guelleh', 'Ahmed Dini Ahmed'],
      citationIds: [2, 3],
    },
    {
      id: 'djibouti-2016-bri-railway-present',
      title: '3. 2016 to Present: Belt and Road Port Corridor and Bab el-Mandeb Tensions',
      period: '2016 to Present',
      categoryTag: 'policies',
      summary: 'China builds Addis-Djibouti electric railway and base (2017); Bab el-Mandeb Red Sea shipping shocks.',
      details: `Through **Belt and Road** partnerships, Chinese firms constructed the electrified Addis Ababa-Djibouti Railway, Doraleh Multipurpose Port, and a cross-border water pipeline, while China opened its first overseas naval logistics base in Djibouti in 2017. [3]

Though GDP grew via transit fees, high external debt, youth unemployment, and 2024 Red Sea shipping disruptions linked to the Gaza solidarity blockade underscored Djibouti's extreme dependence on external geopolitical rents. [3]`,
      keyFigures: ['Ismaïl Omar Guelleh'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Virginia Thompson and Richard Adloff, Djibouti and the Horn of Africa (Mahmoud Harbi and French Rule)',
      publisher: 'Stanford University Press',
      year: '1968',
      excerpt: 'Documents French colonial port labor, Mahmoud Harbi\'s 1958 campaign, and delayed decolonization.',
    },
    {
      id: 2,
      label: 'David Styan, Djibouti: Changing Influence in the Horn\'s Strategic Hub',
      publisher: 'Chatham House',
      year: '2013',
      excerpt: 'Examines US Camp Lemonnier, French military basing, and Djibouti\'s rentier port economy.',
    },
    {
      id: 3,
      label: 'ROAPE and Belt and Road Studies: Doraleh Port, Addis-Djibouti Railway, and Red Sea Geopolitics',
      url: 'https://roape.net/',
      publisher: 'ROAPE',
      year: '2024',
      excerpt: 'Analyzes Chinese port/rail infrastructure, external debt, and Bab el-Mandeb shipping tensions.',
    },
  ],
};
