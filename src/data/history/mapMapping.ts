import type { CountryData } from './types';

export interface MapPin {
  id: string;
  label: string;
  coordinates: [number, number]; // [longitude, latitude]
  countryIds: string[];
}

/**
 * Maps ISO 3166-1 numeric country IDs (from world-atlas/countries-110m.json)
 * to one or more CountryData IDs in src/data/history/countries/.
 * Multiple IDs represent current and former/historic states occupying the same territory.
 */
export const GEO_ID_TO_COUNTRY_IDS: Record<string, string[]> = {
  '004': ['afghanistan'],
  '008': ['albania'],
  '012': ['algeria'],
  '024': ['angola'],
  '031': ['ussr'], // Azerbaijan (former Soviet republic)
  '036': ['australia'],
  '044': ['bahamas'],
  '050': ['bangladesh'],
  '051': ['ussr'], // Armenia (former Soviet republic)
  '068': ['bolivia'],
  '070': ['yugoslavia'], // Bosnia and Herzegovina (former Yugoslavia)
  '084': ['belize'],
  '100': ['bulgaria'],
  '104': ['myanmar'],
  '112': ['belarus', 'ussr'],
  '116': ['cambodia'],
  '124': ['canada'],
  '156': ['china'],
  '158': ['taiwan'],
  '170': ['colombia'],
  '178': ['congo-pr'], // Republic of the Congo / PR Congo
  '188': ['costa-rica'],
  '191': ['yugoslavia'], // Croatia (former Yugoslavia)
  '192': ['cuba'],
  '203': ['czechia', 'czechoslovakia'],
  '204': ['benin'],
  '208': ['denmark'],
  '214': ['dominican-republic'],
  '231': ['ethiopia'],
  '233': ['ussr'], // Estonia (former Soviet republic)
  '246': ['finland'],
  '250': ['france', 'paris-commune'],
  '268': ['georgia', 'ussr'],
  '275': ['palestine'],
  '276': ['germany', 'gdr'],
  '288': ['ghana'],
  '300': ['greece'],
  '304': ['greenland'],
  '320': ['guatemala'],
  '328': ['guyana'],
  '332': ['haiti'],
  '340': ['honduras'],
  '348': ['hungary'],
  '352': ['iceland'],
  '356': ['india'],
  '364': ['iran'],
  '372': ['ireland'],
  '376': ['israel', 'palestine'],
  '380': ['italy'],
  '388': ['jamaica'],
  '392': ['japan'],
  '398': ['ussr'], // Kazakhstan (former Soviet republic)
  '408': ['dprk'],
  '410': ['south-korea'],
  '417': ['ussr'], // Kyrgyzstan (former Soviet republic)
  '418': ['laos'],
  '422': ['lebanon'],
  '428': ['ussr'], // Latvia (former Soviet republic)
  '434': ['libya'],
  '440': ['ussr'], // Lithuania (former Soviet republic)
  '458': ['malaysia'],
  '496': ['mongolia'],
  '498': ['ussr'], // Moldova (former Soviet republic)
  '499': ['yugoslavia'], // Montenegro (former Yugoslavia)
  '508': ['mozambique'],
  '524': ['nepal'],
  '558': ['nicaragua'],
  '566': ['nigeria'],
  '578': ['norway'],
  '586': ['pakistan'],
  '591': ['panama'],
  '608': ['philippines'],
  '616': ['poland'],
  '630': ['puerto-rico'],
  '642': ['romania'],
  '643': ['russia', 'ussr'],
  '682': ['saudi-arabia'],
  '686': ['senegal'],
  '688': ['serbia', 'yugoslavia'],
  '694': ['sierra-leone'],
  '703': ['czechoslovakia'], // Slovakia (former Czechoslovakia)
  '704': ['vietnam'],
  '705': ['yugoslavia'], // Slovenia (former Yugoslavia)
  '706': ['somalia-historic'],
  '710': ['south-africa'],
  '716': ['zimbabwe'],
  '724': ['spain'],
  '740': ['suriname'],
  '752': ['sweden'],
  '760': ['syria'],
  '762': ['ussr'], // Tajikistan (former Soviet republic)
  '780': ['trinidad-and-tobago'],
  '784': ['uae'],
  '795': ['ussr'], // Turkmenistan (former Soviet republic)
  '804': ['ukraine', 'ussr'],
  '807': ['yugoslavia'], // North Macedonia (former Yugoslavia)
  '818': ['egypt'],
  '826': ['uk', 'scotland'],
  '834': ['tanzania'],
  '840': ['usa', 'hawaii'],
  '854': ['burkina-faso'],
  '860': ['ussr'], // Uzbekistan (former Soviet republic)
  '862': ['venezuela', 'venezuela-bolivarian'],
  '887': ['yemen-modern', 'southYemen'],
};

/**
 * Interactive pins for small island nations, territories, and sub-regions
 * that are too small or omitted in 110m world-atlas geometry.
 */
export const MAP_ISLAND_PINS: MapPin[] = [
  { id: 'pin-hawaii', label: 'Hawaii', coordinates: [-155.5, 19.9], countryIds: ['hawaii'] },
  { id: 'pin-bahamas', label: 'The Bahamas', coordinates: [-77.35, 25.03], countryIds: ['bahamas'] },
  { id: 'pin-jamaica', label: 'Jamaica', coordinates: [-77.3, 18.1], countryIds: ['jamaica'] },
  { id: 'pin-puerto-rico', label: 'Puerto Rico', coordinates: [-66.59, 18.22], countryIds: ['puerto-rico'] },
  { id: 'pin-st-kitts', label: 'Saint Kitts and Nevis', coordinates: [-62.78, 17.36], countryIds: ['st-kitts-and-nevis'] },
  { id: 'pin-antigua', label: 'Antigua and Barbuda', coordinates: [-61.8, 17.1], countryIds: ['antigua-and-barbuda'] },
  { id: 'pin-dominica', label: 'Dominica', coordinates: [-61.37, 15.41], countryIds: ['dominica'] },
  { id: 'pin-st-lucia', label: 'Saint Lucia', coordinates: [-60.98, 13.91], countryIds: ['st-lucia'] },
  { id: 'pin-st-vincent', label: 'Saint Vincent and the Grenadines', coordinates: [-61.2, 13.25], countryIds: ['st-vincent-and-the-grenadines'] },
  { id: 'pin-barbados', label: 'Barbados', coordinates: [-59.54, 13.19], countryIds: ['barbados'] },
  { id: 'pin-grenada', label: 'Grenada', coordinates: [-61.68, 12.12], countryIds: ['grenada'] },
  { id: 'pin-trinidad', label: 'Trinidad and Tobago', coordinates: [-61.22, 10.69], countryIds: ['trinidad-and-tobago'] },
  { id: 'pin-palestine', label: 'Palestine', coordinates: [35.23, 31.95], countryIds: ['palestine'] },
];

export function resolveCountriesByIds(
  ids: string[],
  countryById: Map<string, CountryData>
): CountryData[] {
  const seen = new Set<string>();
  const result: CountryData[] = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const match = countryById.get(id);
    if (match) {
      seen.add(id);
      result.push(match);
    }
  }
  return result;
}
