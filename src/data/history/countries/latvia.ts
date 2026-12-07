import type { CountryData } from '../types';

export const latviaData: CountryData = {
  id: 'latvia',
  name: 'Republic of Latvia',
  shortName: 'Latvia',
  flagEmoji: '🇱🇻',
  flagUrl: 'https://flagcdn.com/w320/lv.png',
  category: 'global-north',
  continent: 'Europe',
  era: '1991 - Present',
  capital: 'Riga',
  keyLeaders: ['Anatolijs Gorbunovs', 'Guntis Ulmanis', 'Valdis Dombrovskis', 'Krišjānis Kariņš', 'Evika Siliņa'],
  governingParty: 'New Unity',
  governingIdeology: 'Neoliberalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.mk.gov.lv/en',

  counterpartInfo: {
    id: 'ussr',
    name: 'Union of Soviet Socialist Republics (1940-1991)',
    label: 'Historic Socialist Equivalent',
    contrastText: 'As a Soviet republic (1940-1991), Latvia was a major industrial center producing electronics, trains, and vehicles with guaranteed employment, whereas capitalist restoration dismantled heavy manufacturing, imposed IMF austerity, and triggered massive demographic emigration.',
  },

  overviewText: `During the Soviet era, the Latvian SSR functioned as one of the most industrialized republics of the USSR, home to major manufacturing enterprises such as VEF electronics, the RAF minibus factory, and the Riga Wagon Works. Following the 1991 restoration of capitalism, rapid privatization, loss of integrated Soviet supply chains, and tight monetarist policies caused industrial output to collapse. National wealth concentrated in the hands of domestic transit and banking oligarchs alongside foreign Scandinavian financial institutions.

Like Estonia, Latvia's post-1991 state denied automatic citizenship to hundreds of thousands of Soviet-era workers, creating a permanent "non-citizen" underclass barred from civil service and voting rights. After joining NATO and the European Union in 2004, Latvia experienced a speculative credit boom followed by one of the deepest economic crashes in modern European history in 2008-2009. Under an IMF and EU Troika bailout, Prime Minister Valdis Dombrovskis enforced brutal "internal devaluation" austerity, cutting public wages and hospitals and driving hundreds of thousands of Latvian workers into emigration across Western Europe.`,

  contradictions: [
    'Deindustrialization destroyed Latvia\'s Soviet-era high-tech and transport manufacturing base, leaving the economy dependent on low-wage services, timber exports, and EU structural funds.',
    'The 2008-2010 IMF and EU Troika austerity program rescued foreign Scandinavian banks while forcing deep wage cuts, hospital closures, and mass labor emigration.',
    'Post-1991 "non-citizen" laws institutionalized political disenfranchisement among a large section of the urban working class, weakening organized labor.',
    'Severe demographic decline and an aging population collide with rising NATO military spending commitments and austerity-constrained social budgets.',
  ],

  geopolitics: {
    imperialismDetails: 'Latvia is integrated into the Euro-Atlantic alliance as a NATO frontline state hosting multinational forces and an EU periphery economy shaped by Scandinavian banking capital and IMF-style fiscal discipline.',
    imperialismLinks: [
      {
        label: 'Ministry of Defence of the Republic of Latvia',
        url: 'https://www.mod.gov.lv/en',
        publisher: 'Ministry of Defence of Latvia',
        description: 'Official overview of Latvian NATO integration, defense spending, and allied military presence.',
      },
    ],
    allies: ['United States', 'Canada', 'Germany', 'Estonia', 'Lithuania', 'European Union', 'NATO Alliance'],
    enemies: ['Russian Federation'],
    regionalBlocs: ['European Union', 'NATO', 'Eurozone', 'Nordic-Baltic Eight'],
  },

  quickFacts: [
    { label: 'Industrial Collapse (1990s)', value: 'Major Soviet-era plants including VEF, RAF, and Riga Wagon Works were liquidated or downsized [1]' },
    { label: '2008-2010 IMF Troika Austerity', value: 'GDP fell nearly 20 percent as Dombrovskis slashed public wages and closed hospitals [2]' },
    { label: 'Mass Labor Emigration', value: 'Over 20 percent of Latvia\'s population emigrated to Western Europe after 2004 EU entry [3]' },
  ],

  timeline: [
    {
      id: 'latvia-1991-deindustrialization',
      title: '1. 1991-1999: Privatization, Deindustrialization, and Non-Citizen Laws',
      period: '1991 - 1999',
      categoryTag: 'policies',
      summary: 'Collapse of Soviet-era factories; oligarchic transit networks; 1995 banking crisis; non-citizen status.',
      details: `Following independence in 1991, Latvia implemented voucher privatization and pegged the lats to foreign currencies, exposing domestic factories to sudden competition while severing ties with Soviet industrial ministries. Iconic enterprises such as VEF and the RAF minibus plant collapsed, while a major banking crisis in 1995 wiped out household savings.

Concurrently, the 1994 Citizenship Law left roughly 700,000 mostly Russian-speaking residents as "non-citizens" without voting rights, splitting the working class along linguistic lines as state assets were consolidated by emerging oligarchs. [1]`,
      keyPolicies: ['Voucher privatization', '1994 Citizenship Law', 'Hard currency peg'],
      keyFigures: ['Anatolijs Gorbunovs', 'Guntis Ulmanis'],
      citationIds: [1],
    },
    {
      id: 'latvia-2004-eu-nato-austerity',
      title: '2. 2004-2014: EU and NATO Entry and the IMF Internal Devaluation',
      period: '2004 - 2014',
      categoryTag: 'policies',
      summary: '2004 EU and NATO accession; 2008 Parex Bank collapse; IMF bailout and severe public-sector cuts.',
      details: `Latvia joined NATO and the European Union in 2004, triggering a surge of foreign-denominated mortgage lending by Swedish banks. When global credit froze in 2008, the domestic Parex Bank collapsed and was nationalized at public expense, while total output plummeted by nearly one-fifth.

To preserve the currency peg and satisfy the IMF and European Commission bailout conditions, Prime Minister Valdis Dombrovskis executed a harsh internal devaluation, cutting public-sector salaries by up to 30 percent, closing dozens of rural schools and hospitals, and adopting the Euro in 2014. [2][3]`,
      keyPolicies: ['2008 IMF and EU Bailout', 'Parex Bank nationalization', 'Public sector wage cuts'],
      keyFigures: ['Valdis Dombrovskis'],
      citationIds: [2, 3],
    },
    {
      id: 'latvia-present-emigration-militarization',
      title: '3. Present: Demographic Emigration and NATO Eastern Flank Buildup',
      period: 'Present',
      categoryTag: 'challenges',
      summary: 'Chronic depopulation; low-wage peripheral status; expanded NATO brigade deployment at Ādaži.',
      details: `Today, Latvia's population has fallen from nearly 2.7 million in 1990 to under 1.9 million, driven by sustained out-migration of working-age people to the United Kingdom, Germany, and Ireland in search of living wages.

While the state expands military expenditure and hosts a Canadian-led NATO multinational brigade at Ādaži, working-class Latvians contend with high energy costs, underfunded healthcare, and sharp income inequality between Riga and rural regions such as Latgale. [2][3]`,
      keyPolicies: ['NATO military expansion', 'EU cohesion fund reliance', 'Energy market liberalization'],
      keyFigures: ['Krišjānis Kariņš', 'Evika Siliņa'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "journal-deindustrialization-and-oligarchic-transition-in-post-so"
    },
    {
      "id": 2,
      "citationId": "cepr-the-latvian-crisis-and-internal-devaluation-social-costs-of"
    },
    {
      "id": 3,
      "citationId": "economy-baltic-emigration-and-peripheral-capitalism-in-the-euroz"
    }
  ],
};
