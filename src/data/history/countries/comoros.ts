import type { CountryData } from '../types';

export const comorosData: CountryData = {
  id: 'comoros',
  name: 'Comoros',
  shortName: 'Comoros',
  flagEmoji: '🇰🇲',
  flagUrl: '/images/flags/comoros.svg',
  coverImage: '/images/history/comoros.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1975 to Present',
  capital: 'Moroni',
  keyLeaders: [
    'Ali Soilih',
    'Ahmed Abdallah',
    'Azali Assoumani',
  ],
  governingParty: 'Convention for the Renewal of the Comoros (CRC)',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://beit-salam.km/',
  overviewText: `Comoros' post-independence history is marked by the brief, radical 1975 to 1978 revolutionary experiment of **Ali Soilih**, France's illegal colonial retention of the fourth Comorian island of **Mayotte**, and repeated **Françafrique** mercenary coups orchestrated by French soldier of fortune **Bob Denard**.

Colonized by France in the nineteenth century, the Comoro Islands saw Paris detach **Mayotte** in violation of UN decolonization resolutions when the archipelago voted for independence in 1975. Weeks after independence, socialist revolutionary **Ali Soilih** took power, mobilizing youth committees to abolish feudal *grand mariage* debt customs, end the veil mandate, lower the voting age to fourteen, burn colonial archives, and redistribute landed estates.

In May 1978, French mercenary **Bob Denard** (backed by French intelligence and apartheid South Africa) invaded Moroni by sea, murdered Ali Soilih, and installed Ahmed Abdallah, turning Comoros into a covert sanctions-busting transit hub for apartheid South Africa and Iran-Contra arms. After over twenty coups and secession crises, Comoros today remains heavily dependent on vanilla and clove exports, remittances, and IMF programs.`,

  contradictions: [
    'France continues to occupy Mayotte as an overseas department in violation of UN General Assembly resolutions affirming Comorian territorial integrity.',
    'Deadly boat crossings between Anjouan and French-held Mayotte claim thousands of migrant lives due to French visa walls.',
    'Dependency on volatile vanilla, ylang-ylang, and clove prices alongside imported rice leaves rural households impoverished.',
    'Repeated coups and constitutional revisions under Azali Assoumani restrict democratic opposition.'
  ],

  quickFacts: [
    { label: '1975 to 1978 Ali Soilih Revolution', value: 'Anti-feudal socialist leader abolished colonial administration and empowered youth committees [1]' },
    { label: '1978 Bob Denard Mercenary Coup', value: 'French mercenaries backed by Paris and apartheid Pretoria assassinated Ali Soilih [2]' },
    { label: 'French Occupation of Mayotte', value: 'UN repeatedly condemned France\'s 1975 partition retaining Mayotte as a colonial base [1]' },
    { label: 'Spice and Remittance Economy', value: 'Relies on vanilla and clove exports alongside diaspora remittances from France [3]' },
  ],

  timeline: [
    {
      id: 'comoros-1975-soilih-mayotte-partition',
      title: '1. 1975 to 1978: Mayotte Partition and Ali Soilih\'s Anti-Feudal Revolution',
      period: '1975 to 1978',
      categoryTag: 'revolution',
      summary: 'France partitions Mayotte at 1975 independence; Ali Soilih launches radical anti-feudal and socialist reforms.',
      details: `Following the 1974 independence referendum, France violated UN decolonization rules by detaching **Mayotte**, keeping a strategic Indian Ocean naval outpost. In August 1975, **Ali Soilih** took power on Grande Comore, Anjouan, and Mohéli, launching a bold cultural and social revolution. [1]

Soilih dismantled French bureaucratic structures, decentralized power to village *mudirias*, confiscated feudal aristocratic estates, fought costly *grand mariage* debt rituals, and championed women's equality before economic sabotage and radical excesses alienated conservative elders. [1]`,
      keyFigures: ['Ali Soilih', 'Said Mohamed Jaffar'],
      citationIds: [1],
    },
    {
      id: 'comoros-1978-bob-denard-mercenary-coups',
      title: '2. 1978 to 2001: Bob Denard\'s Mercenary Rule and Secession Crises',
      period: '1978 to 2001',
      categoryTag: 'challenges',
      summary: 'Bob Denard assassinates Soilih (1978), runs Comoros for apartheid Pretoria, and stages 1995 coup.',
      details: `In May 1978, notorious French mercenary **Bob Denard** landed in Moroni with European mercenaries, assassinated Ali Soilih, and ruled Comoros as de facto Presidential Guard commander for Ahmed Abdallah, turning the islands into a sanctions-busting base for apartheid South Africa and RENAMO arms shipments. [2]

French troops intervened in 1989 and 1995 after Denard overthrew subsequent governments, while economic decay sparked 1997 secessions on Anjouan and Mohéli before the 2001 Fomboni Accord created a rotating federal presidency. [2]`,
      keyFigures: ['Ahmed Abdallah', 'Bob Denard', 'Azali Assoumani'],
      citationIds: [2],
    },
    {
      id: 'comoros-2001-mayotte-austerity-present',
      title: '3. 2001 to Present: Kwassa-Kwassa Border Tragedy and Spice Dependency',
      period: '2001 to Present',
      categoryTag: 'challenges',
      summary: 'Azali Assoumani centralizes power; thousands die crossing to French-held Mayotte amid IMF austerity.',
      details: `Returning to power in 2016, **Azali Assoumani** altered the constitution to end the inter-island rotating presidency and crushed opposition protests. Meanwhile, France militarized **Mayotte** against Comorian migrants, turning the 70-kilometer sea channel into a deadly graveyard for *kwassa-kwassa* boats while Comoros relies heavily on IMF loans and diaspora remittances. [3]`,
      keyFigures: ['Azali Assoumani'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Martin Ottenheimer and Harriet Ottenheimer, Historical Dictionary of the Comoro Islands (Ali Soilih 1975 to 1978)',
      publisher: 'Scarecrow Press',
      year: '1994',
      excerpt: 'Documents Ali Soilih\'s anti-feudal reforms and France\'s 1975 retention of Mayotte.',
    },
    {
      id: 2,
      label: 'François-Xavier Verschave, La Françafrique (Bob Denard and Mercenary Interventions in Comoros)',
      publisher: 'Stock',
      year: '1998',
      excerpt: 'Exposes French intelligence links to Bob Denard\'s 1978 and 1995 mercenary coups.',
    },
    {
      id: 3,
      label: 'Al Jazeera and IMF: Mayotte Border Militarization and Comorian Political Economy',
      url: 'https://www.imf.org/',
      publisher: 'IMF',
      year: '2024',
      excerpt: 'Analyzes Mayotte migration deaths, vanilla/clove dependency, and domestic politics.',
    },
  ],
};
