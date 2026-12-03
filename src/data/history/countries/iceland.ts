import type { CountryData } from '../types';

export const icelandData: CountryData = {
  id: 'iceland',
  name: 'Iceland',
  shortName: 'Iceland',
  flagEmoji: '🇮🇸',
  flagUrl: '/images/flags/iceland.svg',
  coverImage: '/images/history/iceland.jpg',
  category: 'global-north',
  continent: 'Europe',
  era: '1918 to Present',
  capital: 'Reykjavik',
  keyLeaders: [
    'Jón Sigurðsson',
    'Ólafur Friðriksson',
    'Brynjólfur Bjarnason (KPÍ Founder)',
    'Einar Olgeirsson',
    'Katrín Jakobsdóttir',
  ],
  governingParty: 'Coalition Government (Social Democratic Alliance, Reform Party, and People\'s Party)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.government.is/',
  overviewText: `Iceland is a Nordic island nation whose modern history reflects a long struggle against Danish colonial trade monopolies, militant twentieth-century labor and communist organizing, Cold War subordination to US and NATO bases, and the dramatic 2008 collapse of deregulated finance capital.

Under Danish rule from the late fourteenth century, the Crown imposed a rigid trade monopoly (1602 to 1787) that impoverished Icelandic peasants and fishers. Rapid coastal urbanization and fishing industrialization in the early twentieth century forged a militant working class, leading to the 1916 founding of the Icelandic Federation of Labour (ASÍ) and the 1930 founding of the **Communist Party of Iceland (KPÍ)**.

Although Iceland gained full republican independence in 1944, its ruling elite brought the country into NATO in 1949 and hosted the US Keflavik military base despite mass anti-NATO protests. At the same time, Iceland waged the **Cod Wars** (1958 to 1976) against British naval warships to defend its 200-mile fishing zone. In 2008, neoliberal banking deregulation triggered one of the largest per-capita financial collapses in capitalist history, sparking the **Pots and Pans Revolution** and forcing voters to reject privatized bank debt.`,

  contradictions: [
    'Private fishing quota monopolies (the ITQ system) concentrated marine wealth in a small oligarchy of corporate fleets while excluding small coastal communities.',
    'Neoliberal banking deregulation in the 2000s inflated a speculative financial bubble ten times the size of national GDP, collapsing onto the working class in 2008.',
    'Despite lacking a standing national army, Iceland remains tied to NATO military infrastructure and Arctic strategic alignment with Washington.',
    'Rising tourism speculation and short-term rental platforms have driven severe housing inflation and cost-of-living pressures in Reykjavik.'
  ],

  quickFacts: [
    { label: '1930 Communist Party Founding', value: 'KPÍ united radical dockworkers, fishers, and socialist intellectuals in Reykjavik [1]' },
    { label: '1949 Anti-NATO Uprising', value: 'Mass workers protested parliament\'s vote to join NATO without a public referendum [2]' },
    { label: 'The Cod Wars (1958 to 1976)', value: 'Icelandic coast guard vessels confronted British Royal Navy frigates to defend 200-mile fishing waters [3]' },
    { label: '2008 Financial Crash', value: 'Three privatized banks collapsed, triggering the Pots and Pans Revolution and Icesave debt referendums [4]' },
  ],

  timeline: [
    {
      id: 'iceland-1602-colonial-monopoly',
      title: '1. 1602 to 1918: Danish Trade Monopoly, Peasant Poverty, and Sovereignty',
      period: '1602 to 1918',
      categoryTag: 'pre-revolution',
      summary: 'Danish Crown trade monopoly impoverishes fishers; 1918 Act of Union recognizes Icelandic sovereignty.',
      details: `For centuries under Norwegian and then Danish rule, Iceland's economy was locked into subsistence farming and seasonal fishing. From 1602 to 1787, the Danish Crown enforced a strict trade monopoly that barred Icelanders from trading with other nations, extracting surplus fish and wool at artificially depressed prices. [1]

In the nineteenth century, independence leader **Jón Sigurðsson** led the struggle for free trade and constitutional self-rule. As mechanized trawlers replaced open rowboats around 1900, thousands of landless rural laborers migrated to Reykjavik and coastal towns, creating an industrial working class. In December 1918, Denmark recognized Iceland as a sovereign kingdom in personal union. [1]`,
      keyFigures: ['Jón Sigurðsson'],
      citationIds: [1],
    },
    {
      id: 'iceland-1916-labor-communist-party',
      title: '2. 1916 to 1944: Trade Union Militancy, Founding of the KPÍ, and the Republic',
      period: '1916 to 1944',
      categoryTag: 'revolution',
      summary: 'Founding of ASÍ (1916) and Communist Party of Iceland (1930); 1944 declaration of the Republic.',
      details: `In 1916, workers founded the Icelandic Federation of Labour (ASÍ) and the Social Democratic Party. Dissatisfied with reformist leadership during the Great Depression, Marxist militants led by **Brynjólfur Bjarnason** and **Einar Olgeirsson** founded the **Communist Party of Iceland (KPÍ)** in November 1930, organizing major strikes in Reykjavik, Akureyri, and the fishing ports. [1]

In 1938, the KPÍ merged with left social democrats to form the United Socialist Party, which gained significant parliamentary and union influence. During World War II, British and then US forces occupied Iceland after Germany invaded Denmark. On June 17, 1944, Icelanders voted overwhelmingly in a referendum to sever ties with Denmark and establish an independent republic. [2]`,
      keyFigures: ['Ólafur Friðriksson', 'Brynjólfur Bjarnason', 'Einar Olgeirsson'],
      citationIds: [1, 2],
    },
    {
      id: 'iceland-1949-nato-cod-wars',
      title: '3. 1949 to 1976: NATO Entry Protests, Keflavik Base, and the Cod Wars',
      period: '1949 to 1976',
      categoryTag: 'challenges',
      summary: '1949 anti-NATO protests; US Keflavik base; Cod Wars defeat British naval gunboats.',
      details: `In March 1949, conservative and social democratic leaders pushed Iceland into **NATO** without holding a referendum, sparking fierce demonstrations outside parliament in Austurvöllur where police used tear gas against protesting workers and socialists. In 1951, a bilateral defense agreement allowed the US military to station forces permanently at Keflavik Air Base, turning the island into a Cold War surveillance outpost. [2]

Despite Cold War alignment, Iceland fought a fierce anti-imperialist resource conflict against Britain in the **Cod Wars** (1958, 1972, and 1975 to 1976). Icelandic coast guard ships used net-cutters to sever British trawler lines protected by Royal Navy frigates, eventually winning international recognition of Iceland's 200-nautical-mile Exclusive Economic Zone. [3]`,
      keyFigures: ['Lúðvík Jósepsson', 'Einar Olgeirsson'],
      citationIds: [2, 3],
    },
    {
      id: 'iceland-1991-neoliberalism-2008-crash',
      title: '4. 1991 to Present: Privatization, 2008 Bank Collapse, and Working-Class Pushback',
      period: '1991 to Present',
      categoryTag: 'challenges',
      summary: 'Banking deregulation triggers 2008 crash; Pots and Pans Revolution topples government; ITQ fishing oligopoly.',
      details: `Starting in the 1990s, right-wing coalitions privatized state banks and entrenched the Individual Transferable Quota (ITQ) fishing system, turning common ocean resources into tradable private property held by corporate oligarchs. Deregulated banks (Kaupthing, Landsbanki, and Glitnir) borrowed heavily on global markets to fuel speculative takeovers abroad. [4]

In October 2008, all three major banks collapsed in days, wiping out savings and collapsing the krona. Mass **Pots and Pans Revolution** protests forced the government to resign in January 2009. Unlike Eurozone bailouts that forced austerity to rescue private bondholders, Iceland allowed the banks to fail, prosecuted top bankers, and rejected foreign Icesave debt demands in two national referendums (2010 and 2011). Today, workers continue to contest housing inflation, tourist-driven rent spikes, and NATO militarization in the Arctic. [4]`,
      keyFigures: ['Katrín Jakobsdóttir', 'Jóhanna Sigurðardóttir'],
      citationIds: [4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Gunnar Karlsson, The History of Iceland',
      publisher: 'University of Minnesota Press',
      year: '2000',
      excerpt: 'Covers the Danish trade monopoly, early labor organizing, and twentieth-century political development.',
    },
    {
      id: 2,
      label: 'Valur Ingimundarson, The Rebellious Ally: Iceland, the United States, and the Politics of Empire',
      publisher: 'Republic of Letters',
      year: '2011',
      excerpt: 'Examines the 1949 anti-NATO protests, socialist opposition, and the US Keflavik military base.',
    },
    {
      id: 3,
      label: 'Guðni Th. Jóhannesson, Troubled Waters: Cod War, Fishing Disputes, and Britain\'s Fight for the Freedom of the High Seas',
      publisher: 'Northumbria University Press',
      year: '2007',
      excerpt: 'Documents the maritime confrontations between Icelandic coast guard crews and British naval forces.',
    },
    {
      id: 4,
      label: 'Robert Wade and Silla Sigurgeirsdóttir, Iceland\'s Meltdown and Recovery (New Left Review)',
      publisher: 'New Left Review',
      year: '2011',
      excerpt: 'Analyzes neoliberal banking deregulation, the 2008 collapse, and the Pots and Pans protests.',
    },
  ],
};
