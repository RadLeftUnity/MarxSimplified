import type { CountryData } from '../types';

export const ivoryCoastData: CountryData = {
  id: 'ivory-coast',
  name: "Côte d'Ivoire",
  shortName: "Côte d'Ivoire",
  flagEmoji: '🇨🇮',
  flagUrl: '/images/flags/ivory-coast.svg',
  coverImage: '/images/history/ivory-coast.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Yamoussoukro',
  keyLeaders: [
    'Félix Houphouët-Boigny',
    'Laurent Gbagbo',
    'Alassane Ouattara',
  ],
  governingParty: 'Rally of Houphouëtists for Democracy and Peace (RHDP)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gouv.ci/',
  overviewText: `Côte d'Ivoire is the world's largest cocoa producer and was historically the centerpiece of French **Françafrique** neo-colonialism in West Africa, illustrating how export-monocrop dependency enriches European chocolate monopolies while leaving rural growers impoverished.

Under **Félix Houphouët-Boigny** (1960 to 1993), Côte d'Ivoire rejected Kwame Nkrumah's Pan-African socialism, kept French military bases in Abidjan, retained the **CFA franc**, and welcomed French monopolies in cocoa, coffee, timber, and banking. During the 1960s and 1970s high commodity prices produced rapid urban growth in Abidjan, but when global cocoa prices collapsed in the 1980s, IMF structural adjustment devastated living standards.

In the 2000s, disputes over citizenship, land, and foreign corporate concessions sparked civil war. When nationalist President **Laurent Gbagbo** moved to diversify away from French monopolies and disputed the 2010 election, French Licorne troops and UN helicopters bombed Abidjan in April 2011 to install former IMF official **Alassane Ouattara**, who deepened neoliberal borrowing and foreign infrastructure concessions.`,

  contradictions: [
    'Ivorian farmers grow over 40 percent of the world\'s cocoa, yet European and US chocolate conglomerates capture over 90 percent of final retail value while farmers face poverty and child labor pressures.',
    'Membership in the West African CFA franc (Eco) ties monetary policy to the Euro and French Treasury guarantees.',
    'Neoliberal public-private partnerships grant foreign corporations lucrative concessions over Abidjan port, highways, and power.',
    'Rapid GDP growth concentrated in Abidjan bypasses rural northern and western agricultural workers.'
  ],

  quickFacts: [
    { label: 'World\'s Top Cocoa Producer', value: 'Supplies over 40 percent of global cocoa while farmers receive a tiny fraction of chocolate profits [1]' },
    { label: 'Françafrique Showcase', value: 'Houphouët-Boigny maintained close French military, CFA franc, and corporate ties after 1960 [2]' },
    { label: '2011 French Military Intervention', value: 'French Licorne forces directly intervened in Abidjan to remove Laurent Gbagbo and install Ouattara [3]' },
    { label: '2025 French Base Handover', value: 'France agreed to transfer its Port-Bouët military base in Abidjan amid rising West African anti-colonial pressure [3]' },
  ],

  timeline: [
    {
      id: 'ivory-coast-1960-houphouet-cocoa-boom',
      title: '1. 1960 to 1989: The "Ivorian Miracle," Cocoa Monoculture, and Françafrique',
      period: '1960 to 1989',
      categoryTag: 'pre-revolution',
      summary: 'Houphouët-Boigny rejects socialism, hosts French military bases, and expands cocoa exports until 1980s price crash.',
      details: `After initially collaborating with French communists in the late 1940s, planter-elite leader **Félix Houphouët-Boigny** pivoted sharply to Paris, co-architecting **Françafrique** at independence in 1960. Keeping French advisors, the **CFA franc**, and a permanent French marine base in Abidjan, the state attracted foreign plantations and expanded cocoa production with migrant labor from Burkina Faso and Mali. [2]

When world cocoa and coffee prices plunged in the 1980s, Côte d'Ivoire fell into deep debt, forcing IMF austerity, the 1994 CFA devaluation, and the breakup of the state price-stabilization board (CAISTAB). [1][2]`,
      keyFigures: ['Félix Houphouët-Boigny', 'Henri Konan Bédié'],
      citationIds: [1, 2],
    },
    {
      id: 'ivory-coast-2002-civil-war-2011-intervention',
      title: '2. 2002 to 2011: Civil War, Gbagbo vs. Paris, and the 2011 French Intervention',
      period: '2002 to 2011',
      categoryTag: 'challenges',
      summary: '2002 rebellion divides north and south; 2010 election crisis ends with French troops installing Alassane Ouattara.',
      details: `Following a 1999 coup and rising xenophobic *Ivoirité* politics, a 2002 rebellion split the country between the rebel-held north and **Laurent Gbagbo's** southern government, drawing in thousands of French peacekeeping troops (Operation Licorne). [3]

When disputed 2010 elections pitted Gbagbo against former IMF deputy managing director **Alassane Ouattara**, French helicopters and UN forces directly shelled Gbagbo's presidential compound in April 2011, arresting him and installing Ouattara. [3]`,
      keyFigures: ['Laurent Gbagbo', 'Alassane Ouattara'],
      citationIds: [3],
    },
    {
      id: 'ivory-coast-2011-ouattara-cocoa-present',
      title: '3. 2011 to Present: Neoliberal Growth, Cocoa Cartel Exploitation, and Base Drawdown',
      period: '2011 to Present',
      categoryTag: 'challenges',
      summary: 'Abidjan infrastructure boom coexists with cocoa farmer poverty; France agrees to hand over Port-Bouët base.',
      details: `Under **Alassane Ouattara**, Côte d'Ivoire became an IMF favorite, posting high headline GDP growth driven by Eurobond debt, foreign infrastructure concessions, and record cocoa harvests. Yet farmgate prices remain heavily squeezed by global commodity traders (Cargill, Olam, Barry Callebaut), prompting Côte d'Ivoire and Ghana to attempt a joint cocoa living-income differential. [1]

Amid growing West African rejection of French military presence, Paris announced the handover of its Port-Bouët military base in Abidjan to Ivorian forces in 2025. [3]`,
      keyFigures: ['Alassane Ouattara', 'Tidjane Thiam'],
      citationIds: [1, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Oxfam and Cocoa Barometer: Bitter Sweets: Global Chocolate Monopolies and Ivorian Cocoa Farmers',
      url: 'https://www.oxfam.org/',
      publisher: 'Oxfam / VOICE Network',
      year: '2023',
      excerpt: 'Documents how transnational chocolate corporations capture cocoa value while Ivorian growers face poverty.',
    },
    {
      id: 2,
      label: 'François-Xavier Verschave, La Françafrique (Houphouët-Boigny and French Neo-Colonialism)',
      publisher: 'Stock',
      year: '1998',
      excerpt: 'Examines French intelligence, CFA franc monetary control, and corporate ties in Côte d\'Ivoire.',
    },
    {
      id: 3,
      label: 'ROAPE: Côte d\'Ivoire\'s 2011 French Intervention and Post-War Political Economy',
      url: 'https://roape.net/',
      publisher: 'Review of African Political Economy',
      year: '2023',
      excerpt: 'Analyzes the 2011 French-UN military intervention and Ouattara\'s neoliberal infrastructure model.',
    },
  ],
};
