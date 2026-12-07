import type { CountryData } from '../types';

export const bosniaAndHerzegovinaData: CountryData = {
  id: 'bosnia-and-herzegovina',
  name: 'Bosnia and Herzegovina',
  shortName: 'Bosnia and Herzegovina',
  flagEmoji: '🇧🇦',
  flagUrl: 'https://flagcdn.com/w320/ba.png',
  category: 'global-south',
  continent: 'Europe',
  era: '1992 to Present',
  capital: 'Sarajevo',
  keyLeaders: ['Alija Izetbegović', 'Milorad Dodik', 'Bakir Izetbegović', 'Željko Komšić', 'Denis Bećirović'],
  governingParty: 'Tripartite Coalition (SNSD, HDZ BiH, Trojka)',
  governingIdeology: 'Ethno-Nationalist Neoliberalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.vijeceministara.gov.ba/',

  counterpartInfo: {
    id: 'yugoslavia',
    name: 'Socialist Federal Republic of Yugoslavia (1945-1992)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Socialist Yugoslavia (1945-1992) guaranteed multi-ethnic Brotherhood and Unity, heavy industrial development (Energoinvest, UNIS), and workers\' self-management, whereas post-1995 Bosnia and Herzegovina was partitioned under the US-brokered Dayton Agreement into an ethnically divided semi-protectorate subject to IMF austerity and mass deindustrialization.',
  },

  overviewText: `Modern Bosnia and Herzegovina emerged from the devastating 1992 to 1995 war that accompanied the Western-backed breakup of the Socialist Federal Republic of Yugoslavia. Under the 1995 Dayton Peace Agreement, brokered by the United States, the country was institutionalized as a decentralized, ethnically partitioned state overseen by an unelected international Office of the High Representative (OHR) with sweeping Bonn Powers to dismiss elected officials and impose laws.

During the socialist period, Bosnia and Herzegovina was an industrial heartland of Yugoslavia, home to major socially owned conglomerates such as Energoinvest, UNIS, and Šipad. Following the war, IMF and World Bank structural adjustment programs dismantled social property through voucher and cash privatization, turning profitable factories over to domestic oligarchs and foreign banks while leaving the working class with chronic unemployment and mass youth emigration.`,

  contradictions: [
    'The Dayton constitutional framework entrenches ethno-nationalist patronage networks across two entities and ten cantons, preventing unified working-class political organization.',
    'The unelected Office of the High Representative (OHR) and Western embassies exercise semi-colonial veto power over domestic legislation, undermining national sovereignty.',
    'Post-war privatization and IMF austerity dismantled Yugoslav-era industrial combines, leaving the economy dependent on foreign remittances, low-wage subcontracting, and Austrian and Italian banking monopolies.',
    'Severe air pollution, neglected public transit, and speculative real estate development clash with the material needs of workers, driving sustained depopulation.'
  ],

  geopolitics: {
    imperialismDetails: 'Bosnia and Herzegovina operates under an international semi-protectorate established by the Dayton Agreement, with EUFOR military deployment, OHR oversight, and IMF fiscal conditionality shaping domestic policy.',
    imperialismLinks: [
      {
        label: 'Office of the High Representative (OHR) Mandate and Decisions',
        url: 'https://www.ohr.int/',
        publisher: 'Office of the High Representative',
        description: 'Official archive of international high representative decrees, Bonn Powers interventions, and Dayton oversight.',
      },
    ],
    allies: ['European Union', 'United States', 'Turkey', 'Serbia', 'Croatia'],
    enemies: ['Domestic Ethno-Nationalist Oligarchies'],
    regionalBlocs: ['Central European Free Trade Agreement (CEFTA)', 'EU Stabilization and Association Process'],
  },

  quickFacts: [
    { label: '1995 Dayton Partition', value: 'US-brokered accord divided the country into two entities and installed the OHR semi-protectorate [1]' },
    { label: 'Deindustrialization', value: 'Post-war privatization dismantled Yugoslav-era giants like Energoinvest and UNIS [2]' },
    { label: 'Youth Emigration Crisis', value: 'Persistent unemployment and low wages have driven hundreds of thousands of workers to the EU [3]' },
  ],

  timeline: [
    {
      id: 'bih-1992-1995-war-dayton',
      title: '1. 1992 to 1995: Breakup of Yugoslavia, War, and the Dayton Semi-Protectorate',
      period: '1992 to 1995',
      categoryTag: 'collapse-or-transition',
      summary: 'Yugoslavia dissolves amid Western recognition of secession; devastating war; 1995 Dayton Agreement.',
      details: `Following the 1980s IMF debt crisis in Yugoslavia and Germany's push for rapid republic-level secessions, Bosnia and Herzegovina descended into a brutal three-year war in April 1992. Nationalist elites mobilized ethnic militias to carve up territory and seize socially owned property, destroying infrastructure and displacing over two million people.

In November 1995, the United States brokered the Dayton Peace Agreement, freezing the conflict by dividing the republic into the Federation of Bosnia and Herzegovina and Republika Srpska. The treaty subordinated domestic governance to NATO-led peacekeepers and the international Office of the High Representative, locking ethnic divisions into the constitutional order. [1]`,
      keyFigures: ['Alija Izetbegović', 'Radovan Karadžić', 'Franjo Tuđman', 'Slobodan Milošević'],
      citationIds: [1],
    },
    {
      id: 'bih-1996-2013-privatization-imf',
      title: '2. 1996 to 2013: Voucher Privatization, Banking Takeover, and IMF Austerity',
      period: '1996 to 2013',
      categoryTag: 'policies',
      summary: 'Liquidation of social property; foreign banking dominance; IMF stand-by arrangements.',
      details: `After 1995, the World Bank, USAID, and the IMF directed the rapid privatization of Bosnia and Herzegovina's socially owned enterprises. Voucher privatization schemes allowed war profiteers and party-connected tycoons to buy up shares in factories, hotels, and mines at nominal prices, often stripping assets and laying off tens of thousands of workers.

Simultaneously, the domestic banking sector was sold almost entirely to Western European financial groups such as Raiffeisen, UniCredit, and Intesa Sanpaolo. Successive IMF Stand-By Arrangements imposed strict limits on public sector wages and social spending, hollowing out healthcare and education while protecting foreign debt servicing. [2]`,
      keyFigures: ['Haris Silajdžić', 'Milorad Dodik', 'Paddy Ashdown'],
      citationIds: [2],
    },
    {
      id: 'bih-2014-present-protests-depopulation',
      title: '3. 2014 to Present: Workers\' Plenums, EU Accession Stagnation, and Mass Emigration',
      period: '2014 to Present',
      categoryTag: 'challenges',
      summary: '2014 Tuzla workers\' uprising and plenums; EU candidate status; ongoing labor drain.',
      details: `In February 2014, laid-off industrial workers from privatized factories in Tuzla sparked a nationwide uprising against corruption, austerity, and ethno-nationalist rule. Protesters formed direct-democratic citizens' plenums across major cities, briefly uniting Bosniak, Serb, and Croat working people around shared class demands before political elites and police repression contained the movement.

In recent years, Bosnia and Herzegovina received European Union candidate status while remaining trapped in low-value manufacturing, resource extraction, and remittance dependency. With real wages lagging far behind living costs, hundreds of thousands of skilled workers and young people continue to emigrate to Germany, Austria, and Slovenia, leaving behind an aging population and decaying public infrastructure. [2][3]`,
      keyFigures: ['Milorad Dodik', 'Bakir Izetbegović', 'Christian Schmidt'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "press-to-end-a-war-and-the-imperial-architecture-of-the-dayton-a"
    },
    {
      "id": 2,
      "citationId": "archive-privatization-deindustrialization-and-class-formation-in"
    },
    {
      "id": 3,
      "citationId": "insight-the-2014-bosnian-plenums-and-the-political-economy-of-em"
    }
  ],
};
