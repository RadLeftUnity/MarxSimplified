import type { CountryData } from '../types';

export const lesothoData: CountryData = {
  id: 'lesotho',
  name: 'Lesotho',
  shortName: 'Lesotho',
  flagEmoji: '🇱🇸',
  flagUrl: '/images/flags/lesotho.svg',
  coverImage: '/images/history/lesotho.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1966 to Present',
  capital: 'Maseru',
  keyLeaders: [
    'King Moshoeshoe I',
    'Ntsu Mokhehle',
    'Leabua Jonathan',
    'Sam Matekane',
  ],
  governingParty: 'Revolution for Prosperity (RFP) Coalition',
  governingIdeology: 'Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.ls/',
  overviewText: `Completely landlocked inside South Africa, Lesotho's modern history was shaped by **King Moshoeshoe I's** nineteenth-century resistance against Boer settler land theft, a century as a **British labor reserve** supplying migrant miners to Johannesburg, the 1982 apartheid South African raid on Maseru, and contemporary dependence on South African water royalties and low-wage **garment sweatshops**.

In the 1820s to 1860s, **King Moshoeshoe I** united Basotho communities in mountain fortresses (Thaba Bosiu), defending sovereignty against Orange Free State Boer invasions before accepting British Basutoland protection in 1868 after losing fertile western lowlands ("the Conquered Territory"). Britain turned Basutoland into a labor-exporting enclave feeding South African gold mines.

After independence in 1966, **Leabua Jonathan** initially leaned conservative before pivoting in the late 1970s to shelter **ANC** anti-apartheid exiles and establish ties with Cuba and the USSR, prompting apartheid South Africa to bomb Maseru in 1982 and orchestrate a 1986 border blockade and military coup. Today, Lesotho supplies vital water to Johannesburg via the **Lesotho Highlands Water Project** while female textile workers sew jeans for US and European brands under harsh sweatshop wages.`,

  contradictions: [
    'Lesotho\'s Highlands Water Project pipes clean mountain water to Johannesburg\'s industrial core while many rural Basotho villages lack piped water and electricity.',
    'Foreign-owned garment factories in Maseru exploit female workers on low wages under preferential US AGOA trade rules.',
    'Sharp declines in South African mine employment left thousands of former migrant families in rural poverty.',
    'Frequent coalition collapses and military-political factions destabilize public administration.'
  ],

  quickFacts: [
    { label: 'King Moshoeshoe I', value: 'Defended Basotho sovereignty against Boer expansion before 1868 British protectorate [1]' },
    { label: '1982 Maseru Massacre', value: 'Apartheid South African commandos raided Maseru, killing 42 ANC exiles and Basotho civilians [2]' },
    { label: '1986 Apartheid-Backed Coup', value: 'Pretoria blockaded Lesotho\'s borders to topple Leabua Jonathan for sheltering ANC fighters [2]' },
    { label: 'Water and Garment Economy', value: 'Exports mountain water to South Africa and textiles sewn in Maseru sweatshops [3]' },
  ],

  timeline: [
    {
      id: 'lesotho-1820-moshoeshoe-labor-reserve',
      title: '1. 1820 to 1966: Moshoeshoe I, Boer Land Theft, and British Labor Reserve',
      period: '1820 to 1966',
      categoryTag: 'pre-revolution',
      summary: 'Boers seize fertile lowlands; Britain turns Basutoland into a mine-labor reserve; 1966 independence.',
      details: `Founder **King Moshoeshoe I** forged the Basotho nation and repelled British and Boer attacks at Thaba Bosiu, yet lost most arable farmland west of the Caledon River to Orange Free State settlers before British annexation in 1868. [1]

For nearly a century, Britain neglected schools and roads while collecting hut taxes that forced up to half of Basotho men to work in dangerous South African gold and coal mines. **Ntsu Mokhehle's** Basutoland Congress Party (BCP) and Leabua Jonathan's BNP led the push to 1966 independence. [1]`,
      keyFigures: ['King Moshoeshoe I', 'Ntsu Mokhehle', 'Leabua Jonathan'],
      citationIds: [1],
    },
    {
      id: 'lesotho-1970-anc-apartheid-coup',
      title: '2. 1970 to 1998: Apartheid Blockades, Maseru Raid, and SADC Intervention',
      period: '1970 to 1998',
      categoryTag: 'challenges',
      summary: '1970 coup; Leabua Jonathan backs ANC until 1986 apartheid blockade coup; 1998 SADC intervention.',
      details: `After cancelling the 1970 election won by Mokhehle's BCP, Prime Minister **Leabua Jonathan** later broke with Pretoria, condemning apartheid, welcoming **ANC** refugees, and opening diplomatic ties with the USSR, China, and Cuba. South Africa retaliated with the December 1982 **Maseru Raid** (killing 42 people) and a January 1986 economic blockade that triggered a pro-Pretoria military coup—which swiftly signed the **Lesotho Highlands Water Project** treaty. [2]

In 1998, disputed elections and mutiny led South Africa and Botswana (SADC) to deploy troops into Maseru to restore order. [2]`,
      keyFigures: ['Leabua Jonathan', 'Chris Hani (ANC in Maseru)', 'Ntsu Mokhehle'],
      citationIds: [2],
    },
    {
      id: 'lesotho-2000-garments-water-present',
      title: '3. 2000 to Present: Garment Sweatshops, Water Exports, and Coalitions',
      period: '2000 to Present',
      categoryTag: 'challenges',
      summary: 'Female garment workers fight low wages under AGOA; ongoing coalition instability and rural poverty.',
      details: `Following the end of apartheid and declining mine jobs, foreign (mostly Taiwanese and South African) textile firms opened garment factories in Maseru and Maputsoe to export jeans duty-free to the United States under AGOA, employing tens of thousands of young women at low wages amid repeated strikes for living pay. [3]

Today, Lesotho's economy relies heavily on South African customs transfers and Highlands Water royalties while coalition governments struggle with youth unemployment and climate droughts. [3]`,
      keyFigures: ['Pakalitha Mosisili', 'Sam Matekane'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Colin Murray, Families Divided: The Impact of Migrant Labour in Lesotho',
      publisher: 'Cambridge University Press',
      year: '1981',
      excerpt: 'Classic Marxist-influenced political economy of South African mine-labor migration in Lesotho.',
    },
    {
      id: 2,
      label: 'South African History Online: The 1982 Maseru Raid and 1986 Border Blockade Coup',
      url: 'https://www.sahistory.org.za/',
      publisher: 'SAHO',
      year: '2023',
      excerpt: 'Documents apartheid South African aggression against Lesotho\'s ANC solidarity.',
    },
    {
      id: 3,
      label: 'ROAPE and Clean Clothes Campaign: Garment Workers and the Lesotho Highlands Water Project',
      url: 'https://roape.net/',
      publisher: 'ROAPE',
      year: '2024',
      excerpt: 'Examines AGOA textile labor struggles, water exports, and economic dependency.',
    },
  ],
};
