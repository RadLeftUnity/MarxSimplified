import type { CountryData } from '../types';

export const ugandaData: CountryData = {
  id: 'uganda',
  name: 'Uganda',
  shortName: 'Uganda',
  flagEmoji: '🇺🇬',
  flagUrl: '/images/flags/uganda.svg',
  coverImage: '/images/history/uganda.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1962 to Present',
  capital: 'Kampala',
  keyLeaders: [
    'Ignatius Kangave Musaazi',
    'Milton Obote',
    'Yoweri Museveni',
    'Bobi Wine',
  ],
  governingParty: 'National Resistance Movement (NRM)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.statehouse.go.ke/',
  overviewText: `Uganda's post-colonial trajectory reflects Britain's colonial "divide-and-rule" ethnic engineering, **Milton Obote's** 1969 *Common Man's Charter* move toward African socialism, the 1971 British- and Israeli-backed **Idi Amin** coup, and **Yoweri Museveni's** evolution from guerrilla nationalist to long-serving neoliberal IMF partner.

Under the British Uganda Protectorate (1894 to 1962), London entrenched unequal regional hierarchies and locked peasants into cotton and coffee export quotas. Cooperative organizer **Ignatius Musaazi** led mass peasant and worker protests in 1945 and 1949 before independence in 1962 under **Milton Obote**. When Obote issued the **1969 Common Man's Charter** to nationalize 60 percent of foreign banks and plantations and oppose British arms sales to apartheid South Africa, Britain and Israel backed General **Idi Amin's** January 1971 military coup.

After Tanzanian troops and Ugandan exiles ousted Amin in 1979, **Yoweri Museveni's** National Resistance Army (NRA) won a guerrilla war in 1986. Initially speaking in Marxist-influenced anti-imperialist terms, Museveni embraced World Bank structural adjustment in 1987, turning Uganda into an IMF showcase while cracking down on domestic opposition and deploying troops in US-backed regional missions.`,

  contradictions: [
    'Neoliberal privatization since 1987 dismantled agricultural marketing boards and cooperatives, exposing coffee and cotton smallholders to global price swings.',
    'Oil development around Lake Albert and the East African Crude Oil Pipeline (EACOP) with TotalEnergies and CNOOC sparks land displacement and ecological disputes.',
    'Nearly four decades of NRM rule under Yoweri Museveni have combined youth unemployment with police repression of opposition rallies and strikes.',
    'Regional military deployments in Somalia and eastern DRC tie Kampala closely to US AFRICOM security funding.'
  ],

  quickFacts: [
    { label: '1969 Common Man\'s Charter', value: 'Milton Obote moved to nationalize 60 percent of foreign banks and industries [1]' },
    { label: '1971 Idi Amin Coup', value: 'Backed by Britain and Israel to halt Obote\'s nationalizations and anti-apartheid stance [1]' },
    { label: '1986 NRA Victory', value: 'Yoweri Museveni\'s guerrilla army overthrew military rule and introduced local Resistance Councils [2]' },
    { label: '1987 IMF Structural Adjustment', value: 'Museveni pivoted to World Bank privatization, currency devaluation, and public cuts [2]' },
  ],

  timeline: [
    {
      id: 'uganda-1945-musaazi-obote-charter',
      title: '1. 1945 to 1970: Peasant Cooperatives, Independence, and the Common Man\'s Charter',
      period: '1945 to 1970',
      categoryTag: 'pre-revolution',
      summary: '1945 and 1949 cotton protests; 1962 independence; 1969 Common Man\'s Charter targets foreign banks.',
      details: `British colonial rule forced Ugandan smallholders to sell cotton and coffee exclusively through British and colonial buying monopolies. In 1945 and 1949, **Ignatius Musaazi** led general strikes and peasant boycotts demanding cooperative marketing rights and democratic reform. [1]

Following independence in 1962, Prime Minister **Milton Obote** moved sharply leftward in 1969 with the **Common Man's Charter** ("Move to the Left"), announcing 60 percent state ownership of foreign banks, insurance firms, and plantations while condemning British arms sales to apartheid South Africa. [1]`,
      keyFigures: ['Ignatius Kangave Musaazi', 'Milton Obote'],
      citationIds: [1],
    },
    {
      id: 'uganda-1971-amin-coup-1979-liberation',
      title: '2. 1971 to 1985: Idi Amin\'s Western-Backed Coup and Post-Amin Civil War',
      period: '1971 to 1985',
      categoryTag: 'challenges',
      summary: 'Britain and Israel back Idi Amin\'s 1971 coup; 1972 Asian expulsion; 1979 Tanzanian liberation; Luwero war.',
      details: `In January 1971, while Obote was abroad, General **Idi Amin** seized power with documented British and Israeli intelligence backing. Amin reversed Obote's nationalizations, murdered tens of thousands of suspected dissidents and Acholi/Lango soldiers, and expelled Uganda's South Asian community in 1972, collapsing industrial production. [1]

After Amin invaded northern Tanzania in 1978, **Julius Nyerere's** Tanzanian army and Ugandan liberation forces toppled him in 1979. Disputed 1980 elections returned Obote amid brutal counterinsurgency in the Luwero Triangle against **Yoweri Museveni's** National Resistance Army (NRA). [2]`,
      keyFigures: ['Idi Amin', 'Milton Obote', 'Yoweri Museveni'],
      citationIds: [1, 2],
    },
    {
      id: 'uganda-1986-nrm-imf-eacop-present',
      title: '3. 1986 to Present: From Resistance Councils to IMF Neoliberalism and Oil Politics',
      period: '1986 to Present',
      categoryTag: 'challenges',
      summary: 'NRA wins in 1986; 1987 IMF pivot privatizes state enterprises; Lake Albert oil and anti-corruption protests.',
      details: `Taking Kampala in January 1986, **Museveni's NRM** initially built grassroots Resistance Councils and stabilized the country. Within a year, however, Kampala abandoned progressive economic nationalism for a sweeping 1987 **IMF Structural Adjustment** program—floating the shilling, privatizing parastatals, and cutting state subsidies. [2]

While Museveni kept power through constitutional term-limit removals and heavy policing of urban youth movements, Uganda partnered with TotalEnergies and China's CNOOC on Lake Albert oilfields and the **EACOP** pipeline, alongside serving as a key troop contributor to US-backed regional missions. [3]`,
      keyFigures: ['Yoweri Museveni', 'Kizza Besigye', 'Bobi Wine'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Mahmood Mamdani, Politics and Class Formation in Uganda (and Imperialism and Fascism in Uganda)',
      publisher: 'Monthly Review Press',
      year: '1976',
      excerpt: 'Classic Marxist analysis of colonial class formation, Obote\'s Move to the Left, and Idi Amin\'s 1971 coup.',
    },
    {
      id: 2,
      label: 'Jörg Wiegratz, Neoliberal Moral Economy: Capitalism, Socio-Cultural Change and Fraud in Uganda',
      publisher: 'Rowman and Littlefield',
      year: '2016',
      excerpt: 'Examines the post-1987 IMF structural adjustment transformation of Uganda.',
    },
    {
      id: 3,
      label: 'ROAPE: Uganda\'s Oil Extraction, EACOP, and Authoritarian Neoliberalism',
      url: 'https://roape.net/',
      publisher: 'Review of African Political Economy',
      year: '2024',
      excerpt: 'Covers Lake Albert oil politics, youth unemployment, and state repression.',
    },
  ],
};
