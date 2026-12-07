import type { CountryData } from '../types';

export const estoniaData: CountryData = {
  id: 'estonia',
  name: 'Republic of Estonia',
  shortName: 'Estonia',
  flagEmoji: '🇪🇪',
  flagUrl: 'https://flagcdn.com/w320/ee.png',
  category: 'global-north',
  continent: 'Europe',
  era: '1991 - Present',
  capital: 'Tallinn',
  keyLeaders: ['Arnold Rüütel', 'Mart Laar', 'Siim Kallas', 'Andrus Ansip', 'Kaja Kallas', 'Kristen Michal'],
  governingParty: 'Estonian Reform Party',
  governingIdeology: 'Neoliberalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.valitsus.ee/en',

  counterpartInfo: {
    id: 'ussr',
    name: 'Union of Soviet Socialist Republics (1940-1991)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Within the Soviet Union (1940-1991), Estonia underwent rapid socialist industrialization, universal housing and healthcare expansion, and full employment, whereas post-1991 Estonia pioneered radical neoliberal shock therapy, flat taxation, and NATO frontline integration.',
  },

  overviewText: `Following the 1991 dissolution of the Soviet Union, the Republic of Estonia became one of Eastern Europe's sharpest laboratories of neoliberal shock therapy. Under Prime Minister Mart Laar in the early 1990s, the state dismantled price controls, eliminated agricultural subsidies, introduced a flat income tax, and pegged the new Estonian kroon to the German Deutsche Mark via a strict currency board. State industrial enterprises, collective farms, and the domestic banking sector were rapidly privatized, with Nordic financial conglomerates such as Swedbank and SEB eventually capturing the overwhelming majority of Estonia's banking assets.

Alongside economic restructuring, post-1991 citizenship laws stripped automatic political rights from hundreds of thousands of Russian-speaking industrial workers and their families, creating a large population of stateless "grey passport" residents concentrated in Tallinn and the northeastern oil-shale region of Ida-Virumaa. Joining both the European Union and NATO in 2004, Estonia aligned its security and fiscal policy with Western institutions, enforcing harsh austerity during the 2008-2009 global financial crisis and positioning itself today as a heavily militarized NATO border state facing steep inflation and housing affordability pressures.`,

  contradictions: [
    'Nordic financial capital (Swedbank and SEB) dominates the domestic banking sector, extracting interest and financial profits abroad while local workers face high mortgage and living costs.',
    'Neoliberal deindustrialization and EU energy transition mandates devastated the Russian-speaking industrial proletariat in Narva and Ida-Virumaa, deepening ethnic and regional class stratification.',
    'Strict fiscal austerity rules and flat taxation shift the tax burden onto consumption and working-class households while shielding corporate retained earnings from taxation.',
    'Escalating NATO military spending and border militarization divert public resources away from healthcare, pensions, and rural infrastructure.',
  ],

  geopolitics: {
    imperialismDetails: 'Modern Estonia operates within the Euro-Atlantic imperialist bloc as a NATO frontline state and a peripheral market integrated into Nordic financial and European Union supply chains.',
    imperialismLinks: [
      {
        label: 'Estonian Defence Forces and NATO Enhanced Forward Presence',
        url: 'https://mil.ee/en/',
        publisher: 'Estonian Defence Forces',
        description: 'Official documentation of NATO troop deployments, defense expenditure targets, and regional military integration.',
      },
    ],
    allies: ['United States', 'United Kingdom', 'Finland', 'Latvia', 'Lithuania', 'European Union', 'NATO Alliance'],
    enemies: ['Russian Federation'],
    regionalBlocs: ['European Union', 'NATO', 'Eurozone', 'Nordic-Baltic Eight'],
  },

  quickFacts: [
    { label: '1992-1994 Shock Therapy', value: 'Mart Laar government abolished tariffs, introduced a flat tax, and privatized state assets [1]' },
    { label: 'Stateless Working Class', value: 'Post-1991 citizenship rules left over 30 percent of residents initially without automatic citizenship [2]' },
    { label: '2004 EU and NATO Entry', value: 'Integrated into Western military and financial structures, adopting the Euro in 2011 [3]' },
  ],

  timeline: [
    {
      id: 'estonia-1991-shock-therapy',
      title: '1. 1991-1999: Shock Therapy, Privatization, and Disenfranchisement',
      period: '1991 - 1999',
      categoryTag: 'policies',
      summary: 'Mart Laar neoliberal reforms; currency board peg; voucher privatization; statelessness laws.',
      details: `After restoring capitalist independence in August 1991, Estonian governments embraced radical free-market restructuring modeled on Milton Friedman's monetarist prescriptions. Prime Minister Mart Laar eliminated virtually all import tariffs, privatized state enterprises through the Estonian Privatization Agency, and instituted a flat income tax alongside a zero-percent tax on reinvested corporate profits.

At the same time, the 1992 Citizenship Act restricted automatic citizenship to pre-1940 citizens and their descendants. This measure disenfranchised roughly one-third of the population, predominantly Russian-speaking factory and energy workers in Tallinn and Ida-Virumaa, fracturing working-class solidarity during the privatization of Soviet-era industry. [1][2]`,
      keyPolicies: ['Estonian kroon currency board', 'Flat income tax', '1992 Citizenship Act'],
      keyFigures: ['Arnold Rüütel', 'Mart Laar', 'Siim Kallas'],
      citationIds: [1, 2],
    },
    {
      id: 'estonia-2004-eu-nato-austerity',
      title: '2. 2004-2015: EU and NATO Accession and 2008 Crisis Austerity',
      period: '2004 - 2015',
      categoryTag: 'policies',
      summary: '2004 entry into NATO and EU; Nordic bank credit bubble; 2008-2009 internal devaluation; 2011 Euro adoption.',
      details: `Estonia entered both NATO and the European Union in the spring of 2004. Membership accelerated the inflow of Scandinavian bank credit, fueling a speculative real estate boom while Nordic institutions absorbed nearly the entire domestic banking market.

When the 2008 global financial crisis burst the credit bubble, Estonia's GDP contracted by over 14 percent in 2009. Rather than taxing capital or devaluing the currency, Andrus Ansip's government imposed severe austerity, slashing public-sector wages, raising value-added taxes, and cutting social spending to meet Maastricht criteria and adopt the Euro in 2011. [1][3]`,
      keyPolicies: ['NATO and EU Accession', '2009 Fiscal Austerity Package', 'Eurozone Entry'],
      keyFigures: ['Andrus Ansip', 'Siim Kallas'],
      citationIds: [1, 3],
    },
    {
      id: 'estonia-present-frontline-state',
      title: '3. Present: NATO Frontline Militarization and Cost-of-Living Pressures',
      period: 'Present',
      categoryTag: 'challenges',
      summary: 'NATO Enhanced Forward Presence; high inflation; widening regional inequality and energy costs.',
      details: `In the contemporary period, Estonia serves as a key military staging ground for NATO's eastern flank, hosting British-led Enhanced Forward Presence battle groups at Tapa and raising defense spending above 3 percent of GDP.

Domestically, working-class households have faced some of the highest cumulative inflation rates in the Eurozone since 2021, driven by deregulated electricity markets, regressive consumption taxes, and rising housing costs in Tallinn, while industrial employment in the northeast continues to contract. [2][3]`,
      keyPolicies: ['Defense spending expansion', 'Consumption tax increases', 'Energy market deregulation'],
      keyFigures: ['Kaja Kallas', 'Kristen Michal'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "press-neoliberalism-and-post-socialist-transformation-in-the-bal"
    },
    {
      "id": 2,
      "citationId": "economy-citizenship-class-and-ethnic-stratification-in-post-sovi"
    },
    {
      "id": 3,
      "citationId": "archive-nordic-finance-and-peripheral-integration-the-baltic-ban"
    }
  ],
};
