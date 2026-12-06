import type { CountryData } from '../types';

export const omanData: CountryData = {
  id: 'oman',
  name: 'Oman',
  shortName: 'Oman',
  flagEmoji: '🇴🇲',
  flagUrl: '/images/flags/oman.svg',
  coverImage: '/images/history/oman.jpg',
  category: 'global-south',
  continent: 'Asia',
  era: '1970 to Present',
  capital: 'Muscat',
  keyLeaders: [
    'Said bin Taimur',
    'Qaboos bin Said',
    'Haitham bin Tariq',
  ],
  governingParty: 'Absolute Sultanate (No Political Parties)',
  governingIdeology: 'Capitalism (Rentier Absolute Monarchy)',
  isHistoricState: false,
  officialGovUrl: 'https://www.oman.om/',
  overviewText: `Oman's modern history was forged by the **1965 to 1976 Dhofar Revolution** (one of the Arabian Peninsula's most significant Marxist-Leninist anti-imperialist uprisings), which British SAS forces, Iranian imperial troops, and Jordanian units intervened militarily to crush while installing Sultan **Qaboos bin Said** in a 1970 British-backed palace coup.

Under British informal empire and reactionary Sultan Said bin Taimur, Oman was kept in near-feudal isolation with slavery legal until 1970, almost no schools or paved roads, and Shell/British Petroleum (**PDO**) extracting newly discovered oil. In 1965, rebels in southern **Dhofar** launched armed struggle, evolving into the Marxist-Leninist **PFLOAG (Popular Front for the Liberation of the Occupied Arabian Gulf)** backed by **South Yemen (PDRY)** and China. In liberated Dhofar zones, PFLOAG abolished slavery, opened co-educational schools, ended tribal feuds, and organized women's militias.

Alarmed that revolution would spread to Gulf oilfields, Britain's MI6 and SAS staged a July 1970 coup replacing Said bin Taimur with his Sandhurst-trained son **Qaboos bin Said**, deploying British officers, the Shah of Iran's army, and napalm bombing to defeat Dhofar by 1976. Petrodollars funded roads and hospitals alongside strict absolute monarchy, migrant-worker exploitation, and US/UK military bases.`,

  contradictions: [
    'Migrant workers from South Asia and East Africa perform construction, domestic, and service labor under restrictive kafala sponsorship rules while facing low wages.',
    'Oman\'s absolute monarchy bans political parties and independent trade unions, imprisoning critics and protesters.',
    'Secret US and British military access agreements (including Duqm port and Thumrait airbase) tie Muscat to Western regional projection despite neutral diplomacy.',
    'Heavy fiscal reliance on oil and gas exports drivesyouth unemployment and public subsidy cuts.'
  ],

  quickFacts: [
    { label: 'Dhofar Revolution (1965 to 1976)', value: 'Marxist-Leninist PFLOAG liberated rural Dhofar, abolishing slavery and opening schools [1]' },
    { label: '1970 British Palace Coup', value: 'British officers and SAS toppled Said bin Taimur and installed Sandhurst-trained Sultan Qaboos [1]' },
    { label: 'British-Iranian Counterinsurgency', value: 'UK SAS, Shah of Iran troops, and Jordanian forces crushed PFLOAG by 1976 [1]' },
    { label: '2011 Sohar Protests', value: 'Omani workers and youth protested unemployment and corruption during the Arab Spring [2]' },
  ],

  timeline: [
    {
      id: 'oman-1965-dhofar-pfloag',
      title: '1. 1965 to 1976: The Dhofar Revolution and British-Iranian Counterinsurgency',
      period: '1965 to 1976',
      categoryTag: 'revolution',
      summary: 'PFLOAG builds liberated socialist zones in Dhofar; 1970 British coup installs Qaboos; SAS and Iran crush revolt.',
      details: `While British Petroleum and Shell (PDO) began exporting Omani oil in 1967, Sultan Said bin Taimur banned radios, eyeglasses, and schools across most of the country. In southern Dhofar, armed resistance radicalized at the 1968 Hamrin Congress into **PFLOAG**, backed by newly independent **South Yemen** and China. [1]

In liberated areas, PFLOAG redistributed land, emancipated enslaved people, built co-educational People's Schools, and organized women cadres. To protect Gulf oil, London orchestrated a July 1970 coup installing **Qaboos bin Said**, then poured in British SAS commandos, RAF jets, and thousands of Shah of Iran troops to isolate Dhofar behind barbed-wire barriers and declare victory in 1976. [1]`,
      keyFigures: ['Qaboos bin Said', 'Said bin Taimur', 'Laila Fakhro (PFLOAG)'],
      citationIds: [1],
    },
    {
      id: 'oman-1976-rentier-2011-present',
      title: '2. 1976 to Present: Petrodollar Modernization, 2011 Protests, and Post-Oil Transition',
      period: '1976 to Present',
      categoryTag: 'policies',
      summary: 'Oil wealth builds hospitals and schools under absolute monarchy; 2011 and 2021 job protests under Haitham bin Tariq.',
      details: `Using oil revenues, Sultan Qaboos built universal schools, clinics, and highways while preserving absolute monarchy and banning parties. During the 2011 Arab Spring, Omani industrial workers and unemployed youth staged sit-ins in **Sohar** and Muscat demanding jobs and anti-corruption reforms, winning public-sector hiring and limited council powers. [2]

Under Sultan **Haitham bin Tariq** (since 2020), Muscat introduced VAT and cut subsidies amid youth job protests in 2021 while maintaining balanced regional diplomacy alongside US and UK port access at Duqm. [2]`,
      keyFigures: ['Qaboos bin Said', 'Haitham bin Tariq'],
      citationIds: [2],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Fred Halliday, Arabia Without Sultans (and Abdel Razzaq Takriti, Monsoon Revolution: Republicans, Sultans, and Empires in Oman, 1965 to 1976)',
      publisher: 'Oxford University Press / Saqi',
      year: '2013',
      excerpt: 'Definitive historical study of the Dhofar Revolution, PFLOAG, and the 1970 British coup.',
    },
    {
      id: 2,
      label: 'MERIP and Marc Valeri: Oman\'s 2011 Sohar Protests, Kafala Labor, and Post-Qaboos Reforms',
      url: 'https://merip.org/',
      publisher: 'MERIP',
      year: '2023',
      excerpt: 'Analyzes oil dependency, migrant worker conditions, and youth unemployment protests.',
    },
  ],
};
