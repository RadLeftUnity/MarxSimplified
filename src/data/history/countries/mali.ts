import type { CountryData } from '../types';

export const maliData: CountryData = {
  id: 'mali',
  name: 'Mali',
  shortName: 'Mali',
  flagEmoji: '🇲🇱',
  flagUrl: '/images/flags/mali.svg',
  coverImage: '/images/history/mali.jpg',
  category: 'anti-imperialist',
  categories: ['anti-imperialist', 'global-south'],
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Bamako',
  keyLeaders: [
    'Modibo Keïta',
    'Aoua Kéita',
    'Moussa Traoré',
    'Assimi Goïta',
  ],
  governingParty: 'Transitional Government (Alliance of Sahel States)',
  governingIdeology: 'Pan-African Anti-Imperialism',
  isHistoricState: false,
  officialGovUrl: 'https://www.koulouba.ml/',
  overviewText: `Mali holds a major place in African anti-imperialist history as the site of **Modibo Keïta's** 1960 to 1968 socialist government, its overthrow in a French-backed military coup, decades of neo-colonial IMF structural adjustment, and the post-2020 **Alliance of Sahel States (AES)** break with French **Françafrique** hegemony.

After French colonialism turned French Sudan (Mali) into a cotton and peanut extraction zone, **Modibo Keïta** and Marxist-feminist midwife **Aoua Kéita** led Mali to independence in 1960. Keïta's **US-RDA** proclaimed the socialist option, left the French CFA franc zone in 1962 to issue the sovereign Malian franc, nationalized French trading firms, built state factories with Soviet and Chinese aid, and backed Algerian and African liberation.

In 1968, French-aligned officer Moussa Traoré overthrew Keïta, reversing socialism and returning Mali to the CFA franc in 1984. Following NATO's 2011 destruction of Libya (which destabilized northern Mali) and a decade of failed French military occupation (Operation Barkhane), Mali's post-2020 leadership expelled French troops, ended French as an official language, and joined Burkina Faso and Niger in the **Alliance of Sahel States**.`,

  contradictions: [
    'Western and transnational gold mining companies extract vast profits from Mali\'s mines while rural communities face poverty and environmental strain.',
    'Continued membership in the French-pegged West African CFA franc zone limits monetary sovereignty even as Mali plans an AES sovereign currency.',
    'Armed insurgencies in the Sahel, exacerbated by NATO\'s 2011 overthrow of Gaddafi in Libya, drain state budgets into defense.',
    'Recurring Sahel droughts and climate disruption threaten pastoralist and smallholder agricultural livelihoods.'
  ],

  geopolitics: {
    imperialismDetails: 'After French-aligned officers overthrew Modibo Keïta\'s socialist government in 1968 and returned Mali to the CFA franc zone, NATO\'s 2011 war on Libya destabilized northern Mali, leading to French Operation Barkhane until Mali expelled French troops and broke with ECOWAS.',
    allies: ['Burkina Faso', 'Niger', 'Russia', 'Alliance of Sahel States (AES)'],
    enemies: ['French Françafrique Neocolonialism', 'ECOWAS Sanctions Bloc', 'NATO Libya Destabilization'],
    regionalBlocs: ['Alliance of Sahel States (AES)', 'African Union (AU)'],
  },

  quickFacts: [
    { label: 'Modibo Keïta\'s Socialist Mali (1960 to 1968)', value: 'Left the CFA franc zone in 1962, built state enterprises, and backed African liberation [1]' },
    { label: 'Aoua Kéita', value: 'Trade unionist, midwife, and anti-colonial leader elected Mali\'s first woman MP in 1959 [1]' },
    { label: '2022 French Troop Expulsion', value: 'Mali expelled French Operation Barkhane forces after nine years of failed counterinsurgency [2]' },
    { label: 'Alliance of Sahel States (2023)', value: 'Mutual defense and economic confederation formed with Burkina Faso and Niger [3]' },
  ],

  timeline: [
    {
      id: 'mali-1960-modibo-keita-socialism',
      title: '1. 1960 to 1968: Modibo Keïta\'s Socialist Republic and Sovereign Currency',
      period: '1960 to 1968',
      categoryTag: 'revolution',
      summary: 'Modibo Keïta and Aoua Kéita launch socialist planning, exit the CFA franc (1962), and ally with the USSR and China.',
      details: `At independence in 1960, **Modibo Keïta** and the **Sudanese Union (US-RDA)** broke away from French neo-colonial plans, demanding the immediate evacuation of French military bases. In 1962, Mali boldly withdrew from the colonial **CFA franc** zone to issue its own Malian franc and established state import-export monopolies (SOMIEX). [1]

With Soviet, Chinese, and Cuban technical aid, Mali built textile mills, cement works, and literacy schools, while **Aoua Kéita** championed women's legal rights in marriage and labor. However, French financial pressure, smuggling across open borders, and urban shortages created strain that French-backed coup plotters exploited. [1]`,
      keyFigures: ['Modibo Keïta', 'Aoua Kéita', 'Madeira Keïta'],
      citationIds: [1],
    },
    {
      id: 'mali-1968-traore-cfa-imf',
      title: '2. 1968 to 2011: French-Backed Coup, CFA Return, and IMF Austerity',
      period: '1968 to 2011',
      categoryTag: 'challenges',
      summary: '1968 coup kills Modibo Keïta in prison; Mali rejoins CFA franc (1984); 1991 revolution topples Traoré.',
      details: `In November 1968, Lieutenant **Moussa Traoré** overthrew Modibo Keïta, who died in prison in 1977 under suspicious circumstances. Traoré dismantled state farms, accepted IMF structural adjustment in the 1980s, and returned Mali to the French-controlled **CFA franc** in 1984. [1]

In March 1991, massive student and worker general strikes forced out Traoré's 23-year dictatorship, yet subsequent civilian governments deepened privatization of cotton and gold mines under World Bank rules. [2]`,
      keyFigures: ['Moussa Traoré', 'Alpha Oumar Konaré'],
      citationIds: [1, 2],
    },
    {
      id: 'mali-2012-libya-barkhane-expulsion',
      title: '3. 2012 to Present: NATO Libya Fallout, French Expulsion, and the Alliance of Sahel States',
      period: '2012 to Present',
      categoryTag: 'policies',
      summary: 'NATO\'s 2011 war in Libya destabilizes northern Mali; post-2020 government expels French troops and forms AES.',
      details: `After NATO bombed Libya in 2011, weapons and armed fighters flooded across the Sahara into northern Mali, triggering a 2012 crisis that France used to deploy thousands of troops in Operation Serval and Barkhane. For nine years, insecurity worsened while Paris protected regional uranium and gold corridors. [2]

Following popular protests and military takeovers in 2020 and 2021 led by **Assimi Goïta**, Mali expelled French troops and the French ambassador in 2022, audited foreign gold mining contracts to increase state royalties, withdrew from ECOWAS, and formed the **Alliance of Sahel States (AES)** confederation with Burkina Faso and Niger in 2023 to 2024. [3]`,
      keyFigures: ['Assimi Goïta', 'Choguel Kokalla Maïga'],
      citationIds: [2, 3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "press-gregory-mann-native-sons-and-modibo-ke-tas-socialist-mali"
    },
    {
      "id": 2,
      "citationId": "research-vijay-prashad-and-tricontinental-the-sahel-crisis-natos"
    },
    {
      "id": 3,
      "citationId": "economy-roape-botswanas-2024-watershed-election-and-post-diamond",
      "excerpt": "Covers French troop expulsions, gold mining contract audits, and ECOWAS withdrawal."
    }
  ],
};
