import type { CountryData } from '../types';

export const montenegroData: CountryData = {
  id: 'montenegro',
  name: 'Montenegro',
  shortName: 'Montenegro',
  flagEmoji: '🇲🇪',
  flagUrl: 'https://flagcdn.com/w320/me.png',
  category: 'global-south',
  continent: 'Europe',
  era: '2006 to Present',
  capital: 'Podgorica',
  keyLeaders: ['Milo Đukanović', 'Momir Bulatović', 'Duško Marković', 'Dritan Abazović', 'Milojko Spajić'],
  governingParty: 'Europe Now! (PES) Coalition',
  governingIdeology: 'Neoliberalism and Euro-Atlanticism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.me/en',

  counterpartInfo: {
    id: 'yugoslavia',
    name: 'Socialist Federal Republic of Yugoslavia (1945-1992)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Socialist Yugoslavia (1945-1992) transformed Montenegro from an impoverished agrarian periphery into an industrial republic with the Podgorica Aluminum Plant, Nikšić Steelworks, and Bar-Belgrade railway, whereas post-socialist Montenegro privatized public assets, joined NATO in 2017, and became dependent on luxury coastal real estate and foreign debt.',
  },

  overviewText: `Montenegro remained in a federal union with Serbia until May 2006, when a narrow referendum led by Milo Đukanović's Democratic Party of Socialists (DPS) established an independent state. Having initially backed Belgrade during the 1990s, Đukanović pivoted sharply toward Washington and Brussels in 1997, securing Western financial and diplomatic backing in exchange for sweeping neoliberal privatization.

Following independence, Montenegro unilaterally adopted the euro despite not being an EU member, stripping itself of sovereign monetary policy. Strategic industrial assets built during the socialist era, such as the Podgorica Aluminum Plant (KAP) and Nikšić Steelworks, were sold to foreign oligarchs and later collapsed or downsized, leaving the small Adriatic republic reliant on luxury tourism, foreign real estate speculation, and external loans.`,

  contradictions: [
    'Unilateral adoption of the euro eliminated independent monetary policy, forcing the state to rely on high-interest sovereign bond issues and IMF-aligned fiscal restraint.',
    'Three decades of DPS rule fused state institutions with private oligarchic networks, turning public land and coastal resorts into speculative assets for foreign investors.',
    'Deindustrialization hollowed out northern municipalities like Nikšić, Pljevlja, and Bijelo Polje, widening the regional wealth gap with the tourist-driven Adriatic coast.',
    'NATO accession in 2017 occurred without a popular referendum, deepening political polarization between Atlanticist elites and communities with historic ties to Serbia and Russia.'
  ],

  geopolitics: {
    imperialismDetails: 'Montenegro joined NATO in 2017 and is an advanced candidate for European Union accession, while its economy relies heavily on European banking capital, Western tourism, and Chinese-financed highway infrastructure.',
    imperialismLinks: [
      {
        label: 'NATO Montenegro Membership Profile',
        url: 'https://www.nato.int/cps/en/natohq/topics_49736.htm',
        publisher: 'North Atlantic Treaty Organization',
        description: 'Documentation of Montenegro\'s 2017 NATO accession, defense integration, and Adriatic strategic role.',
      },
    ],
    allies: ['United States', 'European Union', 'NATO Alliance', 'Croatia'],
    enemies: ['Domestic Organized Crime and Oligarchic Networks'],
    regionalBlocs: ['NATO', 'Central European Free Trade Agreement (CEFTA)'],
  },

  quickFacts: [
    { label: '2006 Independence Referendum', value: 'Separated from the State Union of Serbia and Montenegro with a 55.5 percent vote [1]' },
    { label: 'Deindustrialization and Debt', value: 'Privatization gutted socialist-era plants like KAP Aluminum and Nikšić Steelworks [2]' },
    { label: '2017 NATO Accession', value: 'Entered NATO without a public referendum, cementing Euro-Atlantic military alignment [3]' },
  ],

  timeline: [
    {
      id: 'montenegro-1992-2006-sanctions-pivot',
      title: '1. 1992 to 2006: Yugoslav Union, Western Pivot, and Independence',
      period: '1992 to 2006',
      categoryTag: 'collapse-or-transition',
      summary: 'Federal union with Serbia; 1997 DPS split and Western alignment; 2006 independence.',
      details: `After the breakup of the SFRY in 1992, Montenegro formed the Federal Republic of Yugoslavia alongside Serbia, enduring UN sanctions and hyperinflation during the 1990s. In 1997, Prime Minister Milo Đukanović broke with Slobodan Milošević, aligning Podgorica with Western powers and adopting the German mark (and later the euro) to sever monetary ties with Belgrade.

In May 2006, following an EU-supervised referendum that passed with 55.5 percent of the vote, Montenegro declared full independence. Western governments immediately recognized the new state, which opened its coastline and state enterprises to foreign capital inflows. [1]`,
      keyFigures: ['Milo Đukanović', 'Momir Bulatović', 'Filip Vujanović'],
      citationIds: [1],
    },
    {
      id: 'montenegro-2007-2019-privatization-nato',
      title: '2. 2007 to 2019: Oligarchic Privatization, Chinese Highway Debt, and NATO Entry',
      period: '2007 to 2019',
      categoryTag: 'policies',
      summary: 'Sale of KAP and telecommunications; Bar-Boljare highway loan; 2017 NATO accession.',
      details: `Independence ushered in a wave of privatization that transferred Montenegro's telecoms, energy distribution, and heavy industry to foreign corporations and oligarchs. The Podgorica Aluminum Plant (KAP) and Nikšić Steelworks suffered severe asset stripping, sparking recurring workers' strikes over unpaid wages and mass layoffs.

In 2014, Podgorica signed a $944 million loan with China's Exim Bank to construct the first section of the Bar-Boljare highway through mountainous terrain, sharply raising public debt. In June 2017, despite widespread public opposition and demands for a plebiscite, the DPS government ratified Montenegro's accession to NATO. [2][3]`,
      keyFigures: ['Milo Đukanović', 'Duško Marković', 'Igor Lukšić'],
      citationIds: [2, 3],
    },
    {
      id: 'montenegro-2020-present-dps-defeat-neoliberalism',
      title: '3. 2020 to Present: End of DPS Monopoly and Neoliberal Fiscal Restructuring',
      period: '2020 to Present',
      categoryTag: 'challenges',
      summary: '2020 electoral defeat of DPS; Europe Now wage-tax reforms; coastal real estate inflation.',
      details: `In August 2020, mass protests against a controversial church property law and three decades of corruption ended the DPS's unbroken 30-year grip on power. Subsequent coalition governments, culminating in Milojko Spajić's Europe Now! movement, raised minimum wages while shifting healthcare financing onto consumption taxes and external borrowing.

While Montenegro remains a leading EU accession candidate, its working class faces steep housing and food inflation driven by luxury coastal developments and foreign real estate speculation. Northern industrial towns continue to experience stagnation and out-migration as the economy remains overwhelmingly dependent on summer tourism. [2][3]`,
      keyFigures: ['Milojko Spajić', 'Jakov Milatović', 'Dritan Abazović'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "company-montenegros-independence-and-the-political-economy-of-th"
    },
    {
      "id": 2,
      "citationId": "stiftung-deindustrialization-privatization-and-labor-struggles-i"
    },
    {
      "id": 3,
      "citationId": "ecfr-nato-enlargement-and-infrastructure-debt-in-the-western-bal"
    }
  ],
};
