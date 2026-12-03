import type { CountryData } from '../types';

export const australiaData: CountryData = {
  id: 'australia',
  name: 'Australia',
  shortName: 'Australia',
  flagEmoji: '🇦🇺',
  flagUrl: '/images/flags/australia.svg',
  coverImage: '/images/history/australia.jpg',
  category: 'global-north',
  continent: 'Oceania',
  era: '1788 to Present',
  capital: 'Canberra',
  keyLeaders: [
    'Pemulwuy (Bidjigal Resistance)',
    'Peter Lalor (Eureka Stockade)',
    'Jock Garden (CPA Founder)',
    'Vincent Lingiari (Gurindji Strike)',
    'Gough Whitlam',
    'Anthony Albanese',
  ],
  governingParty: 'Australian Labor Party (ALP)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.australia.gov.au/',
  overviewText: `Australia is a settler-colonial capitalist state built on the violent dispossession of Aboriginal and Torres Strait Islander nations, later maturing into a sub-imperialist mining power and a key Pacific military anchor for US hegemony.

British colonization began in 1788 under the legal fiction of terra nullius, deploying convict labor and pastoral monopolies to clear Indigenous populations through frontier warfare and forced assimilation. Militant working-class struggles emerged early, from the 1854 **Eureka Stockade** miners' rebellion and the 1891 Shearers' Strike to the 1920 founding of the **Communist Party of Australia (CPA)** and the 1938 Dalfram boycott against shipments of pig iron to imperial Japan.

During the Cold War, Australian capital tied itself to Washington through the 1951 ANZUS treaty and the Pine Gap intelligence base. When reformist Prime Minister **Gough Whitlam** moved to assert resource sovereignty and question US spy installations in 1975, he was removed in a constitutional coup backed by British royal prerogative and US intelligence channels. Today, Australia's economy is dominated by mining cartels such as BHP and Rio Tinto, speculative housing landlordism, and the AUKUS military pact.`,

  contradictions: [
    'Multinational mining cartels extract vast super-profits from iron ore, coal, and lithium while paying minimal royalties and destroying sacred Indigenous lands.',
    'Speculative real estate monopolies and tax breaks for private landlords have created an acute housing affordability crisis for Australian workers and renters.',
    'The state deepens military integration with US imperialism through AUKUS nuclear submarines and Pine Gap while relying economically on raw material exports to China.',
    'Ongoing settler-colonial policing, high Indigenous incarceration rates, and offshore refugee detention expose the persistence of racialized class rule.'
  ],

  quickFacts: [
    { label: 'Terra Nullius Myth', value: 'British colonizers declared the continent empty in 1788 despite over 60,000 years of Indigenous stewardship [1]' },
    { label: '1854 Eureka Stockade', value: 'Armed gold miners in Ballarat fought colonial police over taxation without representation [2]' },
    { label: '1975 Whitlam Dismissal', value: 'Reformist Prime Minister Gough Whitlam was ousted after threatening US Pine Gap base leases [3]' },
    { label: 'AUKUS Pact (2021)', value: 'Trilateral nuclear submarine deal locking Australia into US Pacific military encirclement [4]' },
  ],

  timeline: [
    {
      id: 'australia-1788-settler-colonialism',
      title: '1. 1788 to 1900: Penal Colony, Frontier Wars, and Early Labor Militancy',
      period: '1788 to 1900',
      categoryTag: 'pre-revolution',
      summary: 'British invasion under terra nullius, convict labor, pastoral monopolies, and the 1854 Eureka Stockade.',
      details: `In 1788, the British Empire established a penal colony at Sydney Cove, asserting the fraudulent doctrine of terra nullius to deny Indigenous sovereignty. Throughout the nineteenth century, British pastoralists (known as the squattocracy) seized vast grazing lands with armed force, waging frontier wars against Aboriginal resistance leaders such as Pemulwuy and Jandamarra. [1]

Primitive accumulation relied heavily on transported convict labor and later on gold rush miners. In December 1854, oppressed miners at Ballarat formed the **Eureka Stockade**, raising the Southern Cross flag in an armed uprising against colonial licensing taxes. By the 1890s, massive industrial battles such as the 1891 Shearers' Strike forced workers to organize politically, giving rise to the Australian Labor Party as a reformist parliamentary vehicle. [2]`,
      keyFigures: ['Pemulwuy', 'Jandamarra', 'Peter Lalor', 'William Lane'],
      citationIds: [1, 2],
    },
    {
      id: 'australia-1901-federation-cpa',
      title: '2. 1901 to 1945: White Australia Federation, CPA Founding, and Anti-Fascist Boycotts',
      period: '1901 to 1945',
      categoryTag: 'revolution',
      summary: '1901 Federation enshrines White Australia; 1920 founding of the Communist Party of Australia.',
      details: `In 1901, the six British colonies federated into the Commonwealth of Australia, immediately passing the Immigration Restriction Act (the White Australia Policy) to preserve a racially stratified settler labor market within the British Empire. Working-class anger over World War I conscription and postwar inflation radicalized unions across the country. [2]

Inspired by the 1917 Bolshevik Revolution, militants founded the **Communist Party of Australia (CPA)** in Sydney in October 1920. During the Great Depression and the rise of fascism, communist-led unions organized unemployed workers' councils and anti-war actions. In 1938, Port Kembla waterside workers launched the historic Dalfram dispute, refusing to load pig iron bound for imperial Japan's invasion of China despite government coercion. [2]`,
      keyFigures: ['Jock Garden', 'Tom Walsh', 'Ted Roach'],
      citationIds: [2],
    },
    {
      id: 'australia-1946-cold-war-whitlam',
      title: '3. 1946 to 1975: Cold War Alignment, Indigenous Land Rights, and the 1975 Coup',
      period: '1946 to 1975',
      categoryTag: 'challenges',
      summary: 'Voters reject banning the CPA (1951); 1966 Gurindji walk-off; 1975 dismissal of Gough Whitlam.',
      details: `After World War II, Australia shifted from British to US imperial patronage through the 1951 ANZUS security treaty and later deployed troops to the US war in Vietnam. Prime Minister Robert Menzies attempted to outlaw the Communist Party in 1951, but a mass civil liberties campaign defeated the referendum at the ballot box. [2]

In 1966, Gurindji stockmen led by **Vincent Lingiari** walked off Wave Hill station in a nine-year strike that sparked the modern Indigenous land rights movement, while the communist-led Builders Labourers Federation pioneered Green Bans to protect working-class housing and bushland. In 1972, Prime Minister **Gough Whitlam** ended Vietnam conscription, recognized the People's Republic of China, and sought national control over minerals. In November 1975, Governor-General John Kerr dismissed Whitlam's elected government amid documented CIA and MI6 alarm over Whitlam's plan to close the US Pine Gap spy facility. [3]`,
      keyFigures: ['Vincent Lingiari', 'Jack Mundey', 'Gough Whitlam', 'John Kerr'],
      citationIds: [2, 3],
    },
    {
      id: 'australia-1983-neoliberalism-aukus',
      title: '4. 1983 to Present: Neoliberal Accord, Mining Monopolies, and AUKUS Militarization',
      period: '1983 to Present',
      categoryTag: 'challenges',
      summary: 'Privatization under the Prices and Incomes Accord, mining super-profits, and AUKUS war preparations.',
      details: `Beginning in 1983, the Hawke and Keating Labor governments implemented the Prices and Incomes Accord, tying trade union leadership to wage restraint while deregulating finance and privatizing public assets including the Commonwealth Bank, Qantas, and Telstra. Real wages stagnated relative to corporate profits, while tax concessions fueled speculative landlordism and a severe housing crisis. [3]

Australia now operates as a junior imperialist power in the Pacific, backing US interventions while mining giants extract vast wealth across Oceania and Asia. Under the 2021 **AUKUS** pact, Canberra committed hundreds of billions of dollars in public funds to acquire US and British nuclear-powered submarines, turning Australian ports into forward staging grounds for US confrontation with China. [4]`,
      keyFigures: ['Bob Hawke', 'Paul Keating', 'John Howard', 'Anthony Albanese'],
      citationIds: [3, 4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Henry Reynolds, The Other Side of the Frontier: Aboriginal Resistance to the European Invasion of Australia',
      publisher: 'University of New South Wales Press',
      year: '1981',
      excerpt: 'Documents organized Indigenous resistance and frontier warfare across colonized Australia.',
    },
    {
      id: 2,
      label: 'Stuart Macintyre, The Reds: The Communist Party of Australia from Origins to Illegality',
      publisher: 'Allen and Unwin',
      year: '1998',
      excerpt: 'Historical study of the 1920 founding of the CPA, Depression struggles, and union militancy.',
    },
    {
      id: 3,
      label: 'John Pilger, A Secret Country (and Declassified US/UK Diplomatic Records on the 1975 Dismissal)',
      publisher: 'Vintage / National Archives',
      year: '1989',
      excerpt: 'Examines settler-colonial politics, Pine Gap, and imperial interference in the 1975 dismissal of Gough Whitlam.',
    },
    {
      id: 4,
      label: 'Marxists Internet Archive: Australian Labor History and Anti-Imperialist Archive',
      url: 'https://www.marxists.org/history/australia/index.htm',
      publisher: 'Marxists Internet Archive',
      year: '2024',
      excerpt: 'Primary documents from the Australian socialist and trade union movement.',
    },
  ],
};
