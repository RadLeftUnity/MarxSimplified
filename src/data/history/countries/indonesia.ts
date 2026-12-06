import type { CountryData } from '../types';

export const indonesiaData: CountryData = {
  id: 'indonesia',
  name: 'Indonesia',
  shortName: 'Indonesia',
  flagEmoji: '🇮🇩',
  flagUrl: '/images/flags/indonesia.svg',
  coverImage: '/images/history/indonesia.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1945 to Present',
  capital: 'Jakarta',
  keyLeaders: [
    'Tan Malaka',
    'Sukarno',
    'D.N. Aidit (PKI)',
    'Pramoedya Ananta Toer',
    'Prabowo Subianto',
  ],
  governingParty: 'Onward Indonesia Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.indonesia.go.id/',
  overviewText: `Indonesia's twentieth-century history features an anti-colonial revolution against Dutch imperialism, leadership of the **1955 Bandung Conference** of non-aligned nations, the world's largest non-ruling communist party (**PKI**), and one of the Cold War's deadliest CIA-backed anti-communist massacres in 1965 to 1966.

Under three centuries of Dutch colonial extraction, the Dutch East India Company (VOC) and the *Cultuurstelsel* forced-cultivation system drained vast sugar, coffee, rubber, and spice profits to Amsterdam. In 1920, Indonesian anti-colonialists founded the **Communist Party of Indonesia (PKI)**, Asia's oldest communist party, alongside pioneering Marxist theorist **Tan Malaka**. Following Japanese occupation, **Sukarno** proclaimed independence on August 17, 1945, defeating Dutch recolonization wars by 1949.

Under Sukarno's anti-imperialist **Guided Democracy**, the PKI grew to over three million members and tens of millions in allied peasant, worker, and women's unions (**Gerwani**). In 1965 to 1966, General **Suharto** seized power with US and British intelligence death lists, murdering 500,000 to over 1,000,000 communists, unionists, and peasants to open Indonesia to Western mining and oil corporations.`,

  contradictions: [
    'Transnational and domestic oligarchic conglomerates extract coal, nickel, palm oil, and gold while suppressing rural land rights and accelerating deforestation.',
    'The 1966 ban on Marxism-Leninism remains legally in force, stigmatizing independent trade unions and historical memory of the 1965 genocide.',
    'Labor deregulation under the Omnibus Law weakens minimum wage protections and severance rights for industrial workers.',
    'Ongoing military repression and resource extraction in West Papua clash with Indigenous self-determination demands.'
  ],

  quickFacts: [
    { label: '1920 PKI Founding', value: 'Asia\'s first communist party organized railway, dock, and plantation workers against Dutch rule [1]' },
    { label: '1955 Bandung Conference', value: 'Sukarno hosted 29 African and Asian nations, launching the Non-Aligned Movement [2]' },
    { label: '1965 to 1966 Anti-Communist Genocide', value: 'Suharto\'s CIA-backed military regime murdered 500,000 to 1,000,000+ PKI members and supporters [3]' },
    { label: '1998 Reformasi Uprising', value: 'Mass student and worker protests ended Suharto\'s 32-year New Order dictatorship during the Asian Financial Crisis [3]' },
  ],

  timeline: [
    {
      id: 'indonesia-1920-dutch-pki-independence',
      title: '1. 1920 to 1949: Dutch Colonial Extraction, Birth of the PKI, and Independence War',
      period: '1920 to 1949',
      categoryTag: 'pre-revolution',
      summary: 'PKI founded in 1920; 1926 anti-Dutch uprising; Sukarno proclaims independence in 1945.',
      details: `Dutch colonialism extracted immense agrarian wealth across Java and Sumatra through forced peasant quotas and plantation monopolies. In May 1920, Marxists founded the **Communist Party of Indonesia (PKI)**, organizing militant strikes and leading an anti-colonial revolt in 1926 to 1927 that Dutch forces crushed by exiling thousands to the Boven-Digoel jungle camp. [1]

After Japanese wartime occupation ended in August 1945, **Sukarno** and Mohammad Hatta proclaimed Indonesian independence, sparking a four-year revolutionary war in which workers, youth, and militias defeated Dutch attempts at recolonization by 1949. [1]`,
      keyFigures: ['Tan Malaka', 'Semaun', 'Sukarno'],
      citationIds: [1],
    },
    {
      id: 'indonesia-1955-bandung-pki-growth',
      title: '2. 1955 to 1964: Bandung Non-Alignment, Land Reform, and Mass PKI Organizing',
      period: '1955 to 1964',
      categoryTag: 'policies',
      summary: '1955 Bandung Conference; Sukarno nationalizes Dutch enterprises; PKI builds 3 million members and Gerwani.',
      details: `In April 1955, Sukarno hosted the historic **Bandung Conference**, uniting newly independent Asian and African states against colonialism and Cold War blocs. Domestically, Sukarno nationalized Dutch plantations and banks in 1957 and passed the 1960 Basic Agrarian Law to curb landlordism. [2]

Led by **D.N. Aidit**, the **PKI** became the largest communist party in the capitalist world, backed by the SOBSI trade union federation, the BTI peasants' front, and the **Gerwani** women's organization, pressing for land redistribution and an end to foreign oil monopolies. [2]`,
      keyFigures: ['Sukarno', 'D.N. Aidit', 'Pramoedya Ananta Toer'],
      citationIds: [2],
    },
    {
      id: 'indonesia-1965-suharto-massacre',
      title: '3. 1965 to 1998: The 1965 Coup, Mass Murder, and Suharto\'s New Order',
      period: '1965 to 1998',
      categoryTag: 'challenges',
      summary: 'CIA-backed Suharto regime slaughters up to a million leftists, opens Freeport gold mine, and invades East Timor.',
      details: `In October 1965, using the September 30th Movement as a pretext, General **Suharto** seized army command and unleashed an orchestrated extermination campaign. Declassified US Embassy cables confirm Washington supplied Suharto's military with lists of thousands of PKI cadres; between 500,000 and over one million communists, unionists, teachers, and peasants were slaughtered, and hundreds of thousands more (including novelist **Pramoedya Ananta Toer**) were imprisoned on Buru Island. [3]

Suharto's **New Order** outlawed Marxism-Leninism, handed Freeport-McMoRan massive West Papuan copper and gold concessions in 1967, and invaded **East Timor** in 1975 with US diplomatic approval before being toppled by the 1998 Reformasi uprising. [3]`,
      keyFigures: ['Suharto', 'Pramoedya Ananta Toer', 'Marsinah (Labor Martyr)'],
      citationIds: [3],
    },
    {
      id: 'indonesia-1998-reformasi-present',
      title: '4. 1998 to Present: Post-Reformasi Oligarchy, Nickel Boom, and Labor Struggles',
      period: '1998 to Present',
      categoryTag: 'challenges',
      summary: 'Electoral democracy coexists with oligarchic conglomerates, Omnibus labor law protests, and multipolar trade.',
      details: `While 1998 Reformasi ended Suharto's dictatorship and allowed independent trade unions to form, New Order military and business elites adapted to electoral politics while preserving the ban on communist organizing. In recent years, mass worker and student demonstrations repeatedly challenged the pro-corporate **Omnibus Law on Job Creation** that weakened minimum wages and environmental reviews. [4]

Economically, Indonesia has pursued resource nationalism in raw nickel processing to build domestic battery supply chains alongside China and multipolar partners, even as West Papuan self-determination and agrarian land conflicts remain unresolved. [4]`,
      keyFigures: ['Joko Widodo', 'Prabowo Subianto'],
      citationIds: [4],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Ruth McVey, The Rise of Indonesian Communism',
      publisher: 'Cornell University Press',
      year: '1965',
      excerpt: 'Standard historical account of the 1920 founding of the PKI and anti-Dutch labor struggles.',
    },
    {
      id: 2,
      label: 'Rex Mortimer, Indonesian Communism Under Sukarno: Ideology and Politics, 1959 to 1965',
      publisher: 'Cornell University Press',
      year: '1974',
      excerpt: 'Examines the PKI\'s mass peasant and union base alongside the 1955 Bandung anti-imperialist movement.',
    },
    {
      id: 3,
      label: 'Vincent Bevins, The Jakarta Method: Washington\'s Anticommunist Crusade and the Mass Murder Program',
      publisher: 'PublicAffairs',
      year: '2020',
      excerpt: 'Uses declassified US cables to document Washington\'s role in the 1965 to 1966 Indonesian massacres.',
    },
    {
      id: 4,
      label: 'Vedi Hadiz, Localising Power in Post-Authoritarian Indonesia',
      publisher: 'Stanford University Press',
      year: '2010',
      excerpt: 'Analyzes post-1998 oligarchic continuity and labor struggles in Indonesia.',
    },
  ],
};
