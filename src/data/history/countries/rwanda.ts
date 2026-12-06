import type { CountryData } from '../types';

export const rwandaData: CountryData = {
  id: 'rwanda',
  name: 'Rwanda',
  shortName: 'Rwanda',
  flagEmoji: '🇷🇼',
  flagUrl: '/images/flags/rwanda.svg',
  coverImage: '/images/history/rwanda.jpg',
  category: 'global-south',
  continent: 'Africa',
  era: '1962 to Present',
  capital: 'Kigali',
  keyLeaders: [
    'Grégoire Kayibanda',
    'Juvénal Habyarimana',
    'Fred Rwigyema',
    'Paul Kagame',
  ],
  governingParty: 'Rwandan Patriotic Front (RPF)',
  governingIdeology: 'State-Guided Capitalism',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.rw/',
  overviewText: `Rwanda's modern history demonstrates the catastrophic legacy of European colonial divide-and-rule racial engineering, French and Western imperialist complicity in the **1994 Genocide against the Tutsi**, and the subsequent rise of **Paul Kagame's RPF** state-guided developmental capitalism.

Before German (1897) and Belgian (1916) colonization, Hutu, Tutsi, and Twa were fluid socio-economic categories sharing one language and territory. Belgian colonial authorities hardened them into rigid racial castes through 1933 mandatory ethnic identity cards, privileging a Tutsi monarchy to enforce forced labor (*uburetwa*) before switching backing to Hutu nationalists in 1959 to retain neo-colonial control upon independence in 1962.

After Juvénal Habyarimana's 1973 regime faced coffee-price collapse and 1980s IMF austerity, French military training and arms backed extremist *Hutu Power* militias. Between April and July 1994, over 800,000 Tutsi and moderate Hutu were slaughtered while the UN withdrew and France's **Operation Turquoise** shielded retreating *génocidaires*. Victory by the **Rwandan Patriotic Front (RPF)** ended the genocide, rebuilt public health and literacy, and pursued rapid state-led growth, while drawing sharp criticism for domestic authoritarianism and intervention in mineral-rich eastern DR Congo.`,

  contradictions: [
    'Belgian colonial racialization and French military backing of the Habyarimana regime created the preconditions for the 1994 genocide.',
    'Post-1994 state-guided growth in Kigali coexists with strict restrictions on independent opposition parties, trade unions, and critical press.',
    'Rwanda\'s involvement in eastern DR Congo mineral corridors fuels regional conflict and displacement in North and South Kivu.',
    'High population density and smallholder land scarcity challenge rural food self-sufficiency.'
  ],

  quickFacts: [
    { label: '1933 Belgian Identity Cards', value: 'Colonial administrators codified fluid class roles into rigid racial Hutu/Tutsi ID cards [1]' },
    { label: '1994 Genocide Against the Tutsi', value: '800,000+ murdered in 100 days while UN troops withdrew and France armed the regime [1]' },
    { label: 'RPF State Reconstruction', value: 'Expanded universal community health insurance (Mutuelles de Santé) and cut child mortality [2]' },
    { label: 'Eastern DRC Conflict', value: 'Regional interventions and mineral transit ties with M23 fuel ongoing Kivu tensions [3]' },
  ],

  timeline: [
    {
      id: 'rwanda-1897-belgian-racialization',
      title: '1. 1897 to 1962: German and Belgian Colonial Racialization',
      period: '1897 to 1962',
      categoryTag: 'pre-revolution',
      summary: 'Belgian colonialism enforces 1933 ethnic ID cards and forced labor before backing 1959 sectarian split.',
      details: `Colonized by Germany and handed to Belgium after World War I, Rwanda was transformed into a coffee-exporting colony. Belgian officials and Catholic missionaries invented racist "Hamitic" myths, issuing mandatory ethnic identity cards in 1933 and intensifying forced labor (*uburetwa*) and beatings. [1]

When anti-colonial nationalism grew in the 1950s, Belgian authorities abruptly shifted support to Grégoire Kayibanda's PARMEHUTU movement during the 1959 violence, sending hundreds of thousands of Tutsi into exile in Uganda, Burundi, and Congo as Rwanda became independent in 1962. [1]`,
      keyFigures: ['Grégoire Kayibanda', 'King Mutara III Rudahigwa'],
      citationIds: [1],
    },
    {
      id: 'rwanda-1973-imf-1994-genocide',
      title: '2. 1973 to 1994: IMF Austerity, French Arms, and the 1994 Genocide',
      period: '1973 to 1994',
      categoryTag: 'challenges',
      summary: 'Coffee crash and IMF austerity sharpen crisis; French-backed Habyarimana regime unleashes 1994 genocide.',
      details: `Under **Juvénal Habyarimana** (1973 to 1994), falling global coffee prices and harsh 1990 IMF structural adjustment devastated peasant incomes just as the exiled **Rwandan Patriotic Front (RPF)** launched an armed return from Uganda. France deployed troops and supplied weapons to Habyarimana's army while extremist RTLM radio incited mass hatred. [1]

Following Habyarimana's assassination in April 1994, extremist *Interahamwe* militias slaughtered over 800,000 Tutsi and moderate Hutu in 100 days while the UN pulled out peacekeepers and France's **Operation Turquoise** enabled *génocidaire* leaders to escape into eastern Zaire. The RPF captured Kigali in July 1994, halting the genocide. [1][2]`,
      keyFigures: ['Juvénal Habyarimana', 'Fred Rwigyema', 'Paul Kagame'],
      citationIds: [1, 2],
    },
    {
      id: 'rwanda-1994-rpf-reconstruction-drc',
      title: '3. 1994 to Present: State-Led Reconstruction, Healthcare Gains, and Regional Tensions',
      period: '1994 to Present',
      categoryTag: 'policies',
      summary: 'RPF expands community health insurance and infrastructure while maintaining tight political control and DRC involvement.',
      details: `Since 1994, **Paul Kagame** and the **RPF** combined developmental state enterprises (Crystal Ventures) with Western donor alignment to rebuild Kigali, achieve over 90 percent coverage under community health insurance (*Mutuelles de Santé*), and dramatically reduce maternal and infant mortality. [2]

At the same time, critics and regional observers point to severe limits on political opposition and trade unions, alongside Rwandan military and economic involvement in eastern DR Congo's mineral-rich Kivu provinces. [3]`,
      keyFigures: ['Paul Kagame', 'Victoire Ingabire'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Mahmood Mamdani, When Victims Become Killers: Colonialism, Nativism, and the Genocide in Rwanda',
      publisher: 'Princeton University Press',
      year: '2001',
      excerpt: 'Analyzes Belgian colonial racialization of Hutu/Tutsi identities and the political economy of 1994.',
    },
    {
      id: 2,
      label: 'Pritish Behuria, The Political Economy of Post-Genocide Rwanda',
      publisher: 'ROAPE / Oxford',
      year: '2018',
      excerpt: 'Examines RPF state-owned enterprises, health insurance expansion, and developmental capitalism.',
    },
    {
      id: 3,
      label: 'Jason Stearns, The War That Doesn\'t Say Its Name (Rwanda and Eastern DRC)',
      publisher: 'Princeton University Press',
      year: '2022',
      excerpt: 'Documents regional resource networks and armed conflict across eastern DR Congo and Rwanda.',
    },
  ],
};
