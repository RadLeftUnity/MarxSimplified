import type { CountryData } from '../types';

export const slovakiaData: CountryData = {
  id: 'slovakia',
  name: 'Slovak Republic (Slovakia)',
  shortName: 'Slovakia',
  flagEmoji: '🇸🇰',
  flagUrl: 'https://flagcdn.com/w320/sk.png',
  category: 'global-north',
  continent: 'Europe',
  era: '1993 - Present',
  capital: 'Bratislava',
  keyLeaders: ['Vladimír Mečiar', 'Mikuláš Dzurinda', 'Robert Fico', 'Zuzana Čaputová', 'Peter Pellegrini'],
  governingParty: 'Smer (Direction) Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.vlada.gov.sk/en/',

  counterpartInfo: {
    id: 'czechoslovakia',
    name: 'Czechoslovak Socialist Republic (1948-1990)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Within Socialist Czechoslovakia (1948-1990), Slovakia underwent state-led industrialization that closed the historic development gap with Czechia, whereas post-1993 Slovakia experienced insider privatization, flat-tax neoliberalism, and integration as a lower-wage European auto assembly hub.',
  },

  overviewText: `Following the 1993 Velvet Divorce that dissolved the Czechoslovak federation without a popular referendum, the Slovak Republic entered capitalist independence with an industrial base built largely during the socialist era. Under Prime Minister Vladimír Mečiar in the 1990s, state enterprises were sold off through insider privatization to domestic political allies, generating a new Slovak bourgeoisie while leaving eastern and central regions behind.

From 1998 to 2006, Mikuláš Dzurinda's center-right coalition reversed Mečiar's economic nationalism with sweeping neoliberal reforms: a 19 percent flat tax, pension privatization, labor code deregulation, and the sale of major banks and energy utilities to Western European corporations. Entering both NATO and the European Union in 2004 and adopting the Euro in 2009, Slovakia became the world's largest per-capita producer of automobiles, assembling vehicles for Volkswagen, Kia, Stellantis, and Jaguar Land Rover. Today, this dependent export model generates profits for foreign transnational corporations while Slovak workers earn substantially lower wages than their Western European counterparts, fueling ongoing political tension between Euro-Atlantic alignment and Robert Fico's populist-nationalist governments.`,

  contradictions: [
    'Slovakia\'s export economy relies heavily on foreign-owned automotive assembly plants (Volkswagen, Kia, Stellantis, Jaguar Land Rover) that extract surplus value using lower regional wages.',
    'The 2004 flat-tax and labor deregulation reforms reduced corporate tax burdens while shifting fiscal pressure onto workers and weakening collective bargaining protections.',
    'Sharp regional inequality persists between the foreign-capital hub around Bratislava and deindustrialized districts in central and eastern Slovakia.',
    'Political friction continues between EU and NATO institutional alignment and domestic resistance to austerity, inflation, and foreign policy escalation.',
  ],

  geopolitics: {
    imperialismDetails: 'Slovakia operates as an integrated manufacturing and automotive assembly periphery for German, French, and South Korean transnational capital within the European Union Single Market and NATO.',
    imperialismLinks: [
      {
        label: 'Ministry of Defence of the Slovak Republic',
        url: 'https://www.mosr.sk/en/',
        publisher: 'Ministry of Defence of Slovakia',
        description: 'Official documentation of Slovak defense policy, NATO membership, and regional security posture.',
      },
    ],
    allies: ['Czechia', 'Hungary', 'Poland', 'Germany', 'European Union', 'NATO Alliance'],
    enemies: ['Unregulated transnational financial speculation'],
    regionalBlocs: ['European Union', 'NATO', 'Eurozone', 'Visegrád Group'],
  },

  quickFacts: [
    { label: '1993 Velvet Divorce', value: 'Czechoslovakia was dissolved without a referendum, creating an independent Slovak capitalist state [1]' },
    { label: '2004 Neoliberal Flat Tax', value: 'Dzurinda government introduced a 19 percent flat tax and privatized banks and utilities [2]' },
    { label: 'Foreign Auto Assembly Hub', value: 'Became the world\'s top per-capita car producer for foreign multinationals after 2004 EU entry [3]' },
  ],

  timeline: [
    {
      id: 'slovakia-1993-split-meciar',
      title: '1. 1993-1998: The Velvet Divorce and Mečiar Insider Privatization',
      period: '1993 - 1998',
      categoryTag: 'policies',
      summary: '1993 partition of Czechoslovakia; insider sale of state industries; regional unemployment.',
      details: `On January 1, 1993, political elites dissolved Czechoslovakia into separate Czech and Slovak republics without holding a popular vote. Under Prime Minister Vladimír Mečiar, Slovakia halted voucher privatization in favor of direct sales to politically connected domestic managers.

While Mečiar's policies slowed the immediate entry of Western banks, insider privatization enriched a narrow layer of domestic owners while unemployment surged across eastern Slovakia as socialist-era heavy industries lost federal markets. [1]`,
      keyPolicies: ['1993 Federal Dissolution', 'Direct insider privatization', 'State utility retention'],
      keyFigures: ['Vladimír Mečiar'],
      citationIds: [1],
    },
    {
      id: 'slovakia-1998-2009-neoliberal-eu',
      title: '2. 1998-2009: Flat-Tax Shock Reforms, EU and NATO Entry, and Euro Adoption',
      period: '1998 - 2009',
      categoryTag: 'policies',
      summary: 'Dzurinda 19 percent flat tax; bank and energy privatization; 2004 EU and NATO entry; 2009 Euro.',
      details: `Taking office in 1998, Mikuláš Dzurinda's coalition aligned Slovakia with Western capital, selling major state banks and energy utilities to Austrian, Italian, and French conglomerates. In 2004, the government enacted a sweeping neoliberal package featuring a 19 percent flat tax on personal and corporate income, labor market deregulation, and partial pension privatization.

Slovakia joined NATO and the European Union in 2004 and adopted the Euro in 2009, attracting massive foreign investment in automotive assembly plants drawn by low wages, tax subsidies, and EU single-market access. [2][3]`,
      keyPolicies: ['19 percent flat tax', 'Banking and energy privatization', 'NATO, EU, and Eurozone entry'],
      keyFigures: ['Mikuláš Dzurinda'],
      citationIds: [2, 3],
    },
    {
      id: 'slovakia-present-auto-periphery',
      title: '3. Present: Dependent Automotive Assembly and Political Polarization',
      period: 'Present',
      categoryTag: 'challenges',
      summary: 'Robert Fico coalition; foreign auto-plant dependence; wage gaps and inflation.',
      details: `Today, Slovakia's economy remains heavily concentrated in foreign-owned automotive manufacturing, leaving workers vulnerable to global supply-chain shifts and industrial automation while wages lag well behind Western European levels for identical work.

Politically, Prime Minister Robert Fico's coalition balances selective social transfers and nationalist rhetoric against EU fiscal rules and NATO membership, amid sharp social polarization over living costs, energy security, and foreign policy. [2][3]`,
      keyPolicies: ['Automotive FDI subsidies', 'Selective social transfers', 'EU fiscal compliance'],
      keyFigures: ['Robert Fico', 'Zuzana Čaputová', 'Peter Pellegrini'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "press-the-velvet-divorce-and-insider-privatization-in-post-1993"
    },
    {
      "id": 2,
      "citationId": "press-neoliberalism-in-central-europe-the-slovak-flat-tax-and-la"
    },
    {
      "id": 3,
      "citationId": "economy-dependent-industrialization-slovakia-in-the-european-aut"
    }
  ],
};
