import type { CountryData } from '../types';

export const nigerData: CountryData = {
  id: 'niger',
  name: 'Niger',
  shortName: 'Niger',
  flagEmoji: '🇳🇪',
  flagUrl: '/images/flags/niger.svg',
  coverImage: '/images/history/niger.jpg',
  category: 'anti-imperialist',
  categories: ['anti-imperialist', 'global-south'],
  continent: 'Africa',
  era: '1960 to Present',
  capital: 'Niamey',
  keyLeaders: [
    'Djibo Bakary (Sawaba)',
    'Hamani Diori',
    'Ibrahim Baré Maïnassara',
    'Abdourahamane Tchiani',
  ],
  governingParty: 'CNSP Transitional Government (Alliance of Sahel States)',
  governingIdeology: 'Pan-African Anti-Imperialism',
  isHistoricState: false,
  officialGovUrl: 'https://www.presidence.ne/',
  overviewText: `Niger is one of the world's most resource-rich uranium producers, yet French **Françafrique** neo-colonialism kept the population among the poorest on earth while Nigerien uranium lit one in three lightbulbs in France.

Before independence in 1960, **Djibo Bakary** and the Marxist-leaning **Sawaba** party campaigned for a "No" vote in Charles de Gaulle's 1958 French Community referendum, demanding immediate independence and alignment with Guinea and Ghana. France rigged the vote, banned Sawaba, and installed compliant Hamani Diori (only to overthrow Diori in 1974 when he sought higher royalties from French uranium giant **Cogema (now Orano/Areva)**).

For decades, France and later the United States operated military bases and drone hubs (Air Base 201 in Agadez) in Niger while paying rock-bottom prices for uranium and leaving radioactive tailings across Arlit. In July 2023, patriotic military officers and mass street protests toppled the French-aligned government, expelled French troops and the French ambassador, ended US drone base operations, revoked Orano's mining permits, and joined Mali and Burkina Faso in the **Alliance of Sahel States (AES)**.`,

  contradictions: [
    'French state nuclear firm Orano extracted billions of euros in Nigerien uranium at below-market prices while over 80 percent of Nigeriens lacked electricity.',
    'Radioactive uranium mine waste in Arlit contaminated local water tables and sickened miners and Tuareg pastoralists.',
    'Membership in the West African CFA franc zone historically tied monetary reserves to Paris, prompting AES plans for a sovereign currency.',
    'Severe Sahel droughts and Western ECOWAS sanctions after July 2023 tested domestic food and electricity supply chains.'
  ],

  geopolitics: {
    imperialismDetails: 'French state nuclear monopoly Orano extracted Nigerien uranium for half a century while French troops and the US Air Base 201 drone hub operated on Nigerien territory; after July 2023, ECOWAS and France imposed severe border closures and aid freezes.',
    allies: ['Mali', 'Burkina Faso', 'Russia', 'Alliance of Sahel States (AES)'],
    enemies: ['French Françafrique Neocolonialism (Orano)', 'United States AFRICOM (Expelled 2024)', 'ECOWAS Sanctions Bloc'],
    regionalBlocs: ['Alliance of Sahel States (AES)', 'African Union (AU)'],
  },

  quickFacts: [
    { label: 'Sawaba Party (1958)', value: 'Djibo Bakary led anti-colonial labor unions demanding immediate independence from France [1]' },
    { label: 'French Uranium Extraction', value: 'Areva/Orano mined Arlit uranium for 50+ years to power French nuclear reactors [2]' },
    { label: '2023 Troop Expulsion', value: 'Niger expelled French forces and terminated US Air Base 201 drone operations in Agadez [3]' },
    { label: 'Alliance of Sahel States (AES)', value: 'Joined Mali and Burkina Faso in a sovereign defense and economic confederation [3]' },
  ],

  timeline: [
    {
      id: 'niger-1958-sawaba-uranium-diori',
      title: '1. 1958 to 1974: Sawaba\'s Anti-Colonial Struggle and French Uranium Monopolies',
      period: '1958 to 1974',
      categoryTag: 'pre-revolution',
      summary: 'France crushes Djibo Bakary\'s Sawaba party (1958); Arlit uranium mines open (1971); 1974 coup ousts Diori.',
      details: `In 1958, trade unionist and socialist **Djibo Bakary** led the **Sawaba** party in campaigning for total independence from France, opposing de Gaulle's neo-colonial French Community. French colonial administrators orchestrated massive electoral fraud, banned Sawaba in 1959, and crushed its 1964 guerrilla return. [1]

After France discovered massive uranium deposits in Arlit in the 1960s, French company **Cogema** began exporting ore on unequal colonial terms. When President Hamani Diori demanded fairer uranium prices during the 1973 Sahel famine, he was overthrown in a 1974 military coup led by Seyni Kountché. [2]`,
      keyFigures: ['Djibo Bakary', 'Hamani Diori', 'Seyni Kountché'],
      citationIds: [1, 2],
    },
    {
      id: 'niger-1990-imf-areva-us-drones',
      title: '2. 1990 to 2022: IMF Austerity, Areva Exploitation, and US Drone Bases',
      period: '1990 to 2022',
      categoryTag: 'challenges',
      summary: 'IMF structural adjustment; Tuareg and union resistance over Arlit radiation; US builds Air Base 201 in Agadez.',
      details: `Throughout the 1990s and 2000s, IMF austerity weakened public schools and healthcare while French giant **Areva (Orano)** dominated uranium extraction, sparking worker strikes and Tuareg rebellions over uncompensated ecological devastation. [2]

After NATO's 2011 war in Libya destabilized the Sahara, French troops arrived alongside the Pentagon, which spent over 100 million dollars building **Air Base 201** in Agadez as Washington's largest Sahel drone hub without consulting Nigerien workers or rural communities. [3]`,
      keyFigures: ['Mamadou Tandja', 'Mohamed Bazoum'],
      citationIds: [2, 3],
    },
    {
      id: 'niger-2023-anti-imperialist-aes',
      title: '3. 2023 to Present: Expelling French and US Bases and Building the AES',
      period: '2023 to Present',
      categoryTag: 'revolution',
      summary: 'July 2023 takeover defies ECOWAS invasion threats, expels French and US forces, and revokes Orano permits.',
      details: `In July 2023, General **Abdourahamane Tchiani** and the National Council for the Safeguard of the Homeland (CNSP) ousted pro-French President Mohamed Bazoum amid mass popular rallies outside the French embassy in Niamey. When ECOWAS imposed punitive blockades and threatened military invasion with Western backing, Mali and Burkina Faso pledged mutual defense. [3]

Niger's new government expelled French troops and diplomats in late 2023, ended the US military agreement in 2024 (forcing the evacuation of Agadez Air Base 201), revoked French firm Orano's Imouraren uranium permit, and united with Mali and Burkina Faso in the **Alliance of Sahel States (AES)** confederation. [3]`,
      keyFigures: ['Abdourahamane Tchiani', 'Ali Lamine Zeine'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      "id": 1,
      "citationId": "brill-klaas-van-walraven-the-yearning-for-relief-a-history-of-th"
    },
    {
      "id": 2,
      "citationId": "press-gabrielle-hecht-being-nuclear-africans-and-the-global-uran"
    },
    {
      "id": 3,
      "citationId": "research-vijay-prashad-and-tricontinental-the-sahel-crisis-natos",
      "excerpt": "Analyzes the expulsion of French and US bases, Orano permit revocation, and AES integration."
    }
  ],
};
