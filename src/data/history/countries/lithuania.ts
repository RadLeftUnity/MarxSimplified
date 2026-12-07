import type { CountryData } from '../types';

export const lithuaniaData: CountryData = {
  id: 'lithuania',
  name: 'Republic of Lithuania',
  shortName: 'Lithuania',
  flagEmoji: '🇱🇹',
  flagUrl: 'https://flagcdn.com/w320/lt.png',
  category: 'global-north',
  continent: 'Europe',
  era: '1990 - Present',
  capital: 'Vilnius',
  keyLeaders: ['Vytautas Landsbergis', 'Algirdas Brazauskas', 'Valdas Adamkus', 'Dalia Grybauskaitė', 'Ingrida Šimonytė', 'Gitanas Nausėda'],
  governingParty: 'Homeland Union (Christian Democrats)',
  governingIdeology: 'Neoliberalism',
  isHistoricState: false,
  officialGovUrl: 'https://lrv.lt/en/',

  counterpartInfo: {
    id: 'ussr',
    name: 'Union of Soviet Socialist Republics (1940-1991)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'Within the Soviet Union (1940-1991), Lithuania transformed from an agrarian state into an industrial republic with energy independence via the Ignalina Nuclear Power Plant, whereas post-1990 restoration brought voucher privatization, EU-mandated nuclear closure, and mass emigration.',
  },

  overviewText: `In March 1990, Lithuania became the first Soviet republic to declare the restoration of capitalist independence under the Sąjūdis movement led by Vytautas Landsbergis. Unlike Estonia and Latvia, Lithuania granted citizenship to all permanent residents, yet its economic transition followed the same neoliberal trajectory: rapid voucher privatization, decollectivization of agriculture, and the dismantling of state-planned industrial enterprises.

Lithuania joined both NATO and the European Union in 2004. As a strict precondition of EU accession, Brussels required Lithuania to decommission the Soviet-built Ignalina Nuclear Power Plant, which had supplied over 70 percent of the country's electricity and made it a net energy exporter. Following the 2008 financial crisis, conservative governments imposed severe austerity that triggered one of the highest emigration rates in Europe. Today, Lithuania acts as an outspoken Atlanticist outpost on NATO's eastern border, hosting permanent German Bundeswehr deployments while domestic workers face persistent wage disparities and rising living costs.`,

  contradictions: [
    'The EU-mandated shutdown of the Ignalina Nuclear Power Plant stripped Lithuania of cheap domestic baseload power, turning an energy exporter into an import-dependent market.',
    'Neoliberal labor flexibility and 2009 austerity drove hundreds of thousands of young workers abroad, creating acute demographic strain and a shrinking domestic tax base.',
    'Foreign capital dominates retail banking and strategic logistics, while anti-union labor reforms and flat-tax policies restrict working-class bargaining power.',
    'Aggressive Atlanticist foreign policy, including hosting NATO brigades and severing regional transit ties, imposes economic costs borne disproportionately by domestic consumers and workers.',
  ],

  geopolitics: {
    imperialismDetails: 'Lithuania functions as a strongly aligned NATO and US strategic partner in Eastern Europe, hosting permanent allied military infrastructure and advancing Euro-Atlantic geopolitical containment policies.',
    imperialismLinks: [
      {
        label: 'Ministry of National Defence of the Republic of Lithuania',
        url: 'https://kam.lt/en/',
        publisher: 'Ministry of National Defence of Lithuania',
        description: 'Official reports on NATO deterrence, German brigade deployment, and defense budget increases.',
      },
    ],
    allies: ['United States', 'Germany', 'Poland', 'Latvia', 'Estonia', 'European Union', 'NATO Alliance'],
    enemies: ['Russian Federation', 'Belarus'],
    regionalBlocs: ['European Union', 'NATO', 'Eurozone', 'Nordic-Baltic Eight'],
  },

  quickFacts: [
    { label: '1991-1995 Voucher Privatization', value: 'State housing, collectives, and factories were rapidly transferred to private ownership [1]' },
    { label: 'Ignalina Nuclear Shutdown', value: 'EU accession required closing Lithuania\'s main Soviet-built power plant by 2009 [2]' },
    { label: '2004 NATO and EU Integration', value: 'Entered Western blocs in 2004, followed by Euro adoption in 2015 [3]' },
  ],

  timeline: [
    {
      id: 'lithuania-1990-restoration-privatization',
      title: '1. 1990-1999: Capitalist Restoration and Voucher Privatization',
      period: '1990 - 1999',
      categoryTag: 'policies',
      summary: '1990 independence declaration; collapse of collective farms; insider privatization; currency peg.',
      details: `Following the March 1990 declaration of independence, Lithuania dismantled central planning and launched an early voucher privatization program in 1991. Collective farms were broken up into small, undercapitalized private plots, while industrial output fell sharply as trade with the former Soviet republics collapsed.

By 1994, the government pegged the litas to the US dollar under a currency board arrangement, prioritizing monetary stability for foreign investors over domestic industrial recovery and employment. [1]`,
      keyPolicies: ['1991 Voucher Privatization Law', 'Agricultural decollectivization', 'Litas currency board'],
      keyFigures: ['Vytautas Landsbergis', 'Algirdas Brazauskas'],
      citationIds: [1],
    },
    {
      id: 'lithuania-2004-eu-nato-ignalina',
      title: '2. 2004-2015: EU and NATO Entry, Ignalina Closure, and Austerity',
      period: '2004 - 2015',
      categoryTag: 'policies',
      summary: '2004 NATO and EU entry; 2009 closure of Ignalina Nuclear Power Plant; 2009 austerity and emigration.',
      details: `Lithuania joined NATO and the European Union in 2004, integrating its economy into Western European labor and financial markets. Under the terms of its EU accession treaty, Lithuania shut down the two reactors of the Ignalina Nuclear Power Plant in 2004 and 2009, eliminating its primary source of low-cost electricity.

When the 2008 financial crisis hit, GDP contracted by nearly 15 percent. The conservative government of Andrius Kubilius rejected currency devaluation and implemented sweeping austerity, cutting pensions and public wages while accelerating mass emigration prior to adopting the Euro in 2015. [2][3]`,
      keyPolicies: ['Ignalina decommissioning', '2009 Austerity Budget', 'Eurozone accession'],
      keyFigures: ['Valdas Adamkus', 'Dalia Grybauskaitė'],
      citationIds: [2, 3],
    },
    {
      id: 'lithuania-present-nato-frontline',
      title: '3. Present: Permanent NATO Garrisoning and Atlanticist Alignment',
      period: 'Present',
      categoryTag: 'challenges',
      summary: 'German Bundeswehr brigade deployment; high energy prices; persistent income inequality.',
      details: `In the present era, Lithuania has deepened its role as a forward NATO base, committing to host a permanent German Bundeswehr armored brigade and expanding military spending toward 3 percent of GDP.

Meanwhile, Lithuanian workers continue to confront high electricity costs following the loss of domestic nuclear generation, a regressive tax structure, and one of the widest gaps between rich and poor in the European Union. [2][3]`,
      keyPolicies: ['German brigade basing agreement', 'Labor code liberalization', 'Defense budget expansion'],
      keyFigures: ['Ingrida Šimonytė', 'Gitanas Nausėda'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "press-privatization-and-post-socialist-class-formation-in-lithua"
    },
    {
      "id": 2,
      "citationId": "studies-energy-sovereignty-and-eu-conditionality-the-closure-of"
    },
    {
      "id": 3,
      "citationId": "archive-austerity-emigration-and-nato-integration-in-the-baltic"
    }
  ],
};
