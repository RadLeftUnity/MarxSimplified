import type { CountryData } from '../types';

export const somalilandData: CountryData = {
  id: 'somaliland',
  name: 'Somaliland',
  shortName: 'Somaliland',
  flagEmoji: '🇸🇴',
  flagUrl: '/images/flags/somaliland.svg',
  coverImage: '/images/history/somaliland.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1991 to Present',
  capital: 'Hargeisa',
  keyLeaders: [
    'Muhammad Haji Ibrahim Egal',
    'Abdirahman Ahmed Ali Tuur',
    'Muse Bihi Abdi',
    'Abdirahman Mohamed Abdullahi (Irro)',
  ],
  governingParty: 'Waddani (elected November 2024)',
  governingIdeology: 'Capitalism (Unrecognized Republic)',
  isHistoricState: false,
  officialGovUrl: 'https://www.govsomaliland.org/',
  overviewText: `Somaliland is a self-governing de facto republic in the Horn of Africa (corresponding to former British Somaliland) that declared restoration of its 1960 independence in May 1991 after **Siad Barre's** forces bombed Hargeisa and Burao into rubble during the 1988 to 1991 war against the **Somali National Movement (SNM)**.

Colonized by Britain in 1884 primarily to supply mutton to Britain's Aden garrison across the Gulf of Aden, British Somaliland gained five days of independence in June 1960 before uniting with Italian Somaliland to form the Somali Republic. Following Siad Barre's 1977 Ogaden War defeat and rising clan marginalization, northern exiles formed the **SNM** in 1981; in 1988, Barre's military leveled Hargeisa with artillery and airstrikes, killing tens of thousands of Isaaq civilians.

After Barre's 1991 fall, clan elders and the SNM negotiated peace conferences (Borama 1993) and proclaimed the **Republic of Somaliland**, building a stable multiparty electoral system without UN recognition. Today, Hargeisa relies heavily on livestock exports to Gulf states, diaspora remittances, and Dubai-based **DP World's Berbera Port** concession, sparking regional tensions over a 2024 port-access deal with Ethiopia.`,

  contradictions: [
    'Lack of international diplomatic recognition bars Somaliland from normal multilateral finance while reinforcing dependence on Gulf livestock buyers and diaspora remittances.',
    'Dubai-based DP World\'s 30-year concession over Berbera Port turns strategic Red Sea infrastructure over to foreign logistics capital.',
    'The January 2024 Berbera-sea-access Memorandum of Understanding with landlocked Ethiopia provoked fierce diplomatic confrontation with Mogadishu.',
    '2023 armed conflict in Las Anod (Sool region) exposed unresolved eastern border and clan-federalism tensions.'
  ],

  quickFacts: [
    { label: '1960 Union and 1991 Restoration', value: 'Former British Somaliland united with Somalia in 1960 and declared separation in May 1991 [1]' },
    { label: '1988 Hargeisa Bombing', value: 'Siad Barre\'s forces leveled Hargeisa during the war against the SNM, killing tens of thousands [1]' },
    { label: 'Berbera Port Concession', value: 'Emirati giant DP World operates Berbera Port as a major Red Sea trade corridor [2]' },
    { label: '2024 Democratic Transfer', value: 'Opposition Waddani leader Abdirahman Irro won the November 2024 presidential election [3]' },
  ],

  timeline: [
    {
      id: 'somaliland-1884-snm-1991-declaration',
      title: '1. 1884 to 1991: British Protectorate, 1960 Union, and the SNM War',
      period: '1884 to 1991',
      categoryTag: 'pre-revolution',
      summary: 'British livestock colony; 1960 union; 1988 Hargeisa bombing; 1991 restoration of independence.',
      details: `Britain declared a protectorate over northern Somalia in 1884 to secure cheap meat for Aden, resisting Sayyid Mohamed Abdullah Hassan's 20-year Dervish anti-colonial struggle with RAF bombing in 1920. Independence on June 26, 1960 was followed five days later by voluntary union with southern Somalia. [1]

Discontent over southern centralization and Siad Barre's repression sparked the **SNM** insurgency in 1981. When SNM fighters entered Hargeisa and Burao in 1988, Barre's army shelled and bombed northern cities mercilessly, driving hundreds of thousands into Ethiopian refugee camps. After Barre fell in 1991, the SNM and elders proclaimed Somaliland's independence on May 18, 1991. [1]`,
      keyFigures: ['Muhammad Haji Ibrahim Egal', 'Abdirahman Ahmed Ali Tuur'],
      citationIds: [1],
    },
    {
      id: 'somaliland-1993-borama-berbera-present',
      title: '2. 1993 to Present: Borama Peace, DP World Berbera Port, and 2024 Elections',
      period: '1993 to Present',
      categoryTag: 'policies',
      summary: 'Grassroots elders broker peace; DP World develops Berbera Port; 2024 Ethiopia MoU and Waddani election win.',
      details: `Through locally funded clan peace conferences at Borama (1993), Somaliland disarmed militias, created a hybrid bicameral parliament, and conducted peaceful presidential transfers. Without formal recognition, the economy ran on livestock exports, Dahabshiil remittances, and **DP World's** major expansion of **Berbera Port**. [2]

In 2023, clashes in Las Anod led eastern unionist communities to break away from Hargeisa. In 2024, Somaliland signed a controversial port-access MoU with Ethiopia while opposition **Waddani** candidate **Abdirahman Irro** won the November 2024 election in a peaceful transfer of power. [3]`,
      keyFigures: ['Dahir Riyale Kahin', 'Muse Bihi Abdi', 'Abdirahman Mohamed Abdullahi (Irro)'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Mark Bradbury, Becoming Somaliland (British Protectorate, SNM, and 1991 Declaration)',
      publisher: 'Indiana University Press',
      year: '2008',
      excerpt: 'Detailed political history of British Somaliland, the 1988 Hargeisa bombing, and the Borama peace process.',
    },
    {
      id: 2,
      label: 'ROAPE: Somaliland, DP World Berbera Port, and Horn of Africa Geopolitics',
      url: 'https://roape.net/',
      publisher: 'Review of African Political Economy',
      year: '2024',
      excerpt: 'Analyzes port-corridor capitalism, Gulf capital, and the 2024 Ethiopia-Somaliland MoU.',
    },
    {
      id: 3,
      label: 'International Crisis Group: Somaliland\'s 2024 Elections and Las Anod Conflict',
      url: 'https://www.crisisgroup.org/',
      publisher: 'ICG',
      year: '2024',
      excerpt: 'Covers the November 2024 presidential election and regional diplomatic tensions.',
    },
  ],
};
