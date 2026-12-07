import type { CountryData } from '../types';

export const frenchGuianaData: CountryData = {
  id: 'french-guiana',
  name: 'French Guiana (Guyane)',
  shortName: 'French Guiana',
  flagEmoji: '🇬🇫',
  flagUrl: 'https://flagcdn.com/w320/gf.png',
  category: 'global-south',
  continent: 'South America',
  era: '1643 - Present',
  capital: 'Cayenne',
  keyLeaders: ['Félix Éboué', 'Christiane Taubira', 'Gabriel Serville'],
  governingParty: 'Overseas Department and Region of France (Territorial Collectivity of French Guiana)',
  governingIdeology: 'French Overseas Departmental Colonialism',
  isHistoricState: false,

  overviewText: `French Guiana (Guyane) is a South American territory on the Atlantic coast between Brazil and Suriname that remains directly governed by France as an overseas department and region. Colonized in the seventeenth century through enslaved African labor and later notorious for the Devil's Island penal colony (bagne), the territory was reclassified as a French department in 1946 to preserve Paris's control during global decolonization.

Despite hosting the European Space Agency's multibillion-euro Guiana Space Centre in Kourou, working-class residents, Indigenous communities, and Bushinengue (Maroon) populations face chronic underdevelopment, high living costs driven by French import monopolies, and neglected healthcare and water infrastructure. In 2017, a historic general strike led by trade unions and the 500 Brothers paralyzed Kourou and forced Paris to negotiate emergency social investments.`,

  contradictions: [
    'Paris operates a high-tech spaceport in Kourou for European satellite monopolies while roughly half of French Guiana\'s population lives below the poverty line with inadequate clean water, clinics, and schools.',
    'French commercial import monopolies and European customs rules inflate food and consumer prices far above metropolitan France while local wages lag behind.',
    'Multinational gold mining concessions threaten Amazonian rainforest watersheds and Indigenous Kalina, Wayana, and Maroon ancestral lands.',
  ],

  geopolitics: {
    imperialismDetails: 'French Guiana functions as France\'s largest overseas territory and the European Union\'s sole mainland South American enclave, anchoring the Guiana Space Centre in Kourou and French Amazonian military patrols.',
    allies: ['Caribbean and Latin American Solidarity Movements', 'Regional Trade Unions (UTG)', 'Global South Anti-Colonial Movements'],
    enemies: ['French Overseas Ministry', 'Arianespace Monopolies', 'Multinational Gold Mining Consortia'],
  },

  quickFacts: [
    { label: '1946 Departmentalization', value: 'Reclassified from colony to French overseas department to avoid UN decolonization [1]' },
    { label: 'Kourou Space Centre', value: 'Hosts European Ariane rocket launches while surrounding communities lack basic utilities [2]' },
    { label: '2017 General Strike', value: 'Mass worker and community blockade shut down Kourou and forced $1B+ Paris concessions [3]' },
  ],

  timeline: [
    {
      id: 'french-guiana-colonial-slavery-penal',
      title: '1. Plantation Slavery and the Penal Colony Era',
      period: '1643 - 1946',
      categoryTag: 'pre-revolution',
      summary: 'French colonization, enslaved African labor, Maroon resistance, and the Devil\'s Island penal colony.',
      details: `French settlers established Cayenne in the seventeenth century, importing enslaved Africans to clear coastal marshes for sugar, spices, and timber. Escaped enslaved people formed self-governing Bushinengue (Maroon) communities deep along the Maroni and Mana rivers, defending their autonomy against colonial expeditions.

After the abolition of slavery in 1848, Paris turned French Guiana into a brutal penal colony (the bagne, including Devil's Island), shipping tens of thousands of French convicts and anti-colonial political prisoners (such as Vietnamese and Algerian nationalists) to die from malaria and forced labor until the camps were finally closed in the 1940s. [1]`
    },
    {
      id: 'french-guiana-departmentalization-kourou',
      title: '2. Departmentalization and the Kourou Spaceport',
      period: '1946 - 2016',
      categoryTag: 'policies',
      summary: '1946 overseas department status, establishment of the Guiana Space Centre in 1964, and persistent structural neglect.',
      details: `In 1946, France converted French Guiana into an Overseas Department (DOM), extending formal French citizenship while retaining metropolitan administrative, judicial, and economic control. In 1964, President Charles de Gaulle selected Kourou as the site for France's Guiana Space Centre after losing Algeria's Sahara missile ranges.

While Arianespace and the European Space Agency poured billions into launch pads and expatriate compounds in Kourou, surrounding towns and rural Indigenous and Maroon villages suffered over 20 percent unemployment, unpaved roads, and severe shortages of hospitals and clean drinking water. [2]`
    },
    {
      id: 'french-guiana-2017-strike-present',
      title: '3. The 2017 General Strike and Anti-Mining Struggles',
      period: '2017 - Present',
      categoryTag: 'challenges',
      summary: 'Union of Guianese Workers (UTG) general strike, Kourou blockade, and Indigenous resistance against industrial gold mines.',
      details: `In March and April 2017, anger over neglected hospitals, high living costs, and metropolitan indifference erupted into a territory-wide general strike led by the Union of Guianese Workers (UTG) and grassroots collectives including the 500 Brothers. Protesters barricaded highways, shut down the Kourou Space Centre, and halted rocket launches for weeks until Paris signed the Guiana Accord promising emergency infrastructure funding.

Ongoing struggles today pit local unions and Indigenous communities against multinational open-pit gold mining projects (such as Montagne d'Or) and persistent French commercial import monopolies. [3]`
    }
  ],

  sources: [
    {
      "id": 1,
      "citationId": "anom-the-guiana-penal-colony-and-french-colonial-departmentaliza"
    },
    {
      "id": 2,
      "citationId": "reports-spaceport-enclave-and-social-inequality-in-kourou-and-ca"
    },
    {
      "id": 3,
      "citationId": "archive-the-2017-general-strike-and-the-guiana-accord"
    }
  ]
};
