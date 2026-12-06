import type { CountryData } from '../types';

export const vanuatuData: CountryData = {
  id: 'vanuatu',
  name: 'Vanuatu',
  shortName: 'Vanuatu',
  flagEmoji: '🇻🇺',
  flagUrl: '/images/flags/vanuatu.svg',
  coverImage: '/images/history/vanuatu.jpg',
  category: 'global-south',
  continent: 'Oceania',
  era: '1980 to Present',
  capital: 'Port Vila',
  keyLeaders: [
    'Walter Lini',
    'Barak Sopé',
    'Charlot Salwai',
  ],
  governingParty: 'Coalition Government',
  governingIdeology: 'Capitalism (Customary Land Republic)',
  isHistoricState: false,
  officialGovUrl: 'https://www.gov.vu/',
  overviewText: `Vanuatu won independence in 1980 from a bizarre **Anglo-French Condominium** ("the Pandemonium") under Father **Walter Lini**, whose **"Melanesian Socialism"** restored all stolen colonial land to Indigenous *kastom* owners, championed **Kanak** liberation in neighboring New Caledonia, and established a nuclear-free, non-aligned republic.

After nineteenth-century *blackbirding* raids and French/British planters seizing over a third of the archipelago's arable land, Britain and France governed the "New Hebrides" jointly from 1906 to 1980 with two separate police forces, courts, and currencies while neglecting ni-Vanuatu schools and clinics. **Walter Lini's Vanua'aku Pati** mobilized rural communities and won independence in July 1980, crushing a French-backed secessionist revolt on Espiritu Santo with Papua New Guinean solidarity troops.

At independence, Vanuatu abolished freehold land ownership outright, returning all alienated land to traditional Indigenous *kastom* stewards, joined the **Non-Aligned Movement**, recognized **Cuba**, **SWAPO**, and the **FLNKS**, and banned nuclear warships. Though later governments turned toward offshore banking, tourism, and citizenship-by-investment schemes, Vanuatu remains a global leader demanding climate reparations at the International Court of Justice.`,

  contradictions: [
    'Long-term resort and real estate leases along Efate and Espiritu Santo coasts bypass the spirit of 1980 customary land restoration.',
    'Offshore tax-haven banking and citizenship-by-investment passport sales create external financial-sanction pressures.',
    'Super-cyclones (such as Pam in 2015 and Judy/Kevin in 2023) and rising seas inflict massive GDP losses on communities with near-zero emissions.',
    'High import costs for fuel and food strain outer-island households.'
  ],

  quickFacts: [
    { label: 'Anglo-French Condominium', value: 'Ruled jointly by Britain and France (1906 to 1980) while planters seized Indigenous land [1]' },
    { label: '1980 Land Restoration', value: 'Constitution abolished foreign freehold land, returning all territory to Indigenous kastom owners [1]' },
    { label: 'Melanesian Socialism', value: 'Walter Lini joined the Non-Aligned Movement, banned nuclear ships, and backed Kanak independence [2]' },
    { label: 'ICJ Climate Justice Case', value: 'Vanuatu spearheaded the historic UN General Assembly request for an ICJ climate ruling [3]' },
  ],

  timeline: [
    {
      id: 'vanuatu-1906-condominium-1980-lini',
      title: '1. 1906 to 1980: Anglo-French Condominium and Walter Lini\'s Liberation Struggle',
      period: '1906 to 1980',
      categoryTag: 'revolution',
      summary: 'French and British planters seize land; Vanua\'aku Pati wins 1980 independence and crushes Santo secession.',
      details: `Under the 1906 Anglo-French Condominium, French and British settlers grabbed fertile coastal land for copra and cattle while ni-Vanuatu workers faced harsh plantation discipline. In the 1970s, **Walter Lini** and **Barak Sopé** organized the **Vanua'aku Pati**, uniting villagers to demand immediate independence and full return of stolen land. [1]

On the eve of July 30, 1980 independence, French settlers and US libertarian Phoenix Foundation speculators backed Jimmy Stevens' secession on Espiritu Santo, which Lini defeated with Papua New Guinea's Kumul Force. [1]`,
      keyFigures: ['Walter Lini', 'Barak Sopé', 'Grace Mera Molisa'],
      citationIds: [1],
    },
    {
      id: 'vanuatu-1980-melanesian-socialism-nonaligned',
      title: '2. 1980 to 1991: Melanesian Socialism, Non-Alignment, and Nuclear-Free Pacific',
      period: '1980 to 1991',
      categoryTag: 'policies',
      summary: 'Constitution restores kastom land; Vanuatu joins Non-Aligned Movement, backs Kanaky, and bans US warships.',
      details: `Guided by **Melanesian Socialism** (blending Christian communalism, Indigenous *kastom* land stewardship, and anti-imperialism), Lini's government abolished foreign freehold title, joined the **Non-Aligned Movement** in 1983, established diplomatic relations with **Cuba** and the **USSR**, banned US nuclear warships, and co-founded the **Melanesian Spearhead Group** to back Kanak liberation in New Caledonia. [2]`,
      keyFigures: ['Walter Lini', 'Hilda Lini'],
      citationIds: [2],
    },
    {
      id: 'vanuatu-1991-tax-haven-climate-present',
      title: '3. 1991 to Present: Tourism, Offshore Finance, and Global Climate Advocacy',
      period: '1991 to Present',
      categoryTag: 'challenges',
      summary: 'Coalitions expand tourism and passport schemes; cyclones spur Vanuatu\'s historic UN ICJ climate case.',
      details: `Following a 1991 split in the Vanua'aku Pati, shifting coalitions expanded resort tourism, long-term coastal land leases, and citizenship-by-investment revenues while partnering with China and Australia on ports and roads. [3]

Devastated repeatedly by Category 5 cyclones, Vanuatu mobilized youth activists and global South allies to win a unanimous 2023 UN General Assembly vote bringing major polluters before the **International Court of Justice** on climate obligations. [3]`,
      keyFigures: ['Ralph Regenvanu', 'Charlot Salwai'],
      citationIds: [3],
    },
  ],

  sources: [
    {
      id: 1,
      label: 'Jeremy MacClancy, To Kill a Bird with Two Stones: A Short History of Vanuatu',
      publisher: 'Vanuatu Cultural Centre',
      year: '2002',
      excerpt: 'Covers the Anglo-French Condominium, Phoenix Foundation plot, and 1980 independence.',
    },
    {
      id: 2,
      label: 'Howard Van Trease, Melanesian Politics: Stael Blong Vanuatu (Walter Lini\'s Melanesian Socialism)',
      publisher: 'Macmillan Brown Centre / USP',
      year: '1995',
      excerpt: 'Documents the 1980 land restoration, Non-Aligned Movement entry, and Kanak solidarity.',
    },
    {
      id: 3,
      label: 'ICJ and Pacific Islands Climate Action Network: Vanuatu\'s Historic Climate Justice Campaign',
      url: 'https://www.icj-cij.org/',
      publisher: 'ICJ / PICAN',
      year: '2024',
      excerpt: 'Examines cyclone devastation, customary land pressures, and Vanuatu\'s UN ICJ climate initiative.',
    },
  ],
};
