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
  '031': ['azerbaijan', 'ussr'],
  '032': ['argentina'],
  '036': ['australia'],
  '044': ['bahamas'],
  '050': ['bangladesh'],
  '051': ['armenia', 'ussr'],
  '064': ['bhutan'],
  '068': ['bolivia'],
  '070': ['bosnia-and-herzegovina', 'yugoslavia'], // Bosnia and Herzegovina (former Yugoslavia)
  '072': ['botswana'],
  '076': ['brazil'],
  '084': ['belize'],
  '090': ['solomon-islands'],
  '100': ['bulgaria'],
  '104': ['myanmar'],
  '108': ['burundi'],
  '112': ['belarus', 'ussr'],
  '116': ['cambodia'],
  '120': ['cameroon'],
  '124': ['canada'],
  '140': ['car'],
  '144': ['sri-lanka'],
  '148': ['chad'],
  '152': ['chile'],
  '156': ['china'],
  '158': ['taiwan'],
  '170': ['colombia'],
  '178': ['congo-modern', 'congo-pr'], // Republic of the Congo / PR Congo
  '180': ['drc'],
  '188': ['costa-rica'],
  '191': ['croatia', 'yugoslavia'], // Croatia (former Yugoslavia)
  '192': ['cuba'],
  '203': ['czechia', 'czechoslovakia'],
  '204': ['benin'],
  '208': ['denmark'],
  '214': ['dominican-republic'],
  '218': ['ecuador'],
  '222': ['el-salvador'],
  '226': ['equatorial-guinea'],
  '231': ['ethiopia'],
  '232': ['eritrea'],
  '233': ['estonia', 'ussr'], // Estonia (former Soviet republic)
  '238': ['falkland-islands'],
  '242': ['fiji'],
  '246': ['finland'],
  '250': ['france', 'paris-commune'],
  '254': ['french-guiana'],
  '262': ['djibouti'],
  '266': ['gabon'],
  '268': ['georgia', 'ussr'],
  '270': ['gambia'],
  '275': ['palestine'],
  '276': ['germany', 'gdr'],
  '288': ['ghana'],
  '300': ['greece'],
  '304': ['greenland'],
  '320': ['guatemala'],
  '324': ['guinea'],
  '328': ['guyana'],
  '332': ['haiti'],
  '340': ['honduras'],
  '348': ['hungary'],
  '352': ['iceland'],
  '356': ['india'],
  '360': ['indonesia'],
  '364': ['iran'],
  '368': ['iraq'],
  '372': ['ireland'],
  '376': ['israel', 'palestine'],
  '380': ['italy'],
  '384': ['ivory-coast'],
  '388': ['jamaica'],
  '392': ['japan'],
  '398': ['kazakhstan', 'ussr'],
  '400': ['jordan'],
  '404': ['kenya'],
  '408': ['dprk'],
  '410': ['south-korea'],
  '417': ['kyrgyzstan', 'ussr'],
  '418': ['laos'],
  '422': ['lebanon'],
  '426': ['lesotho'],
  '428': ['latvia', 'ussr'], // Latvia (former Soviet republic)
  '430': ['liberia'],
  '434': ['libya'],
  '440': ['lithuania', 'ussr'], // Lithuania (former Soviet republic)
  '450': ['madagascar'],
  '454': ['malawi'],
  '458': ['malaysia'],
  '466': ['mali'],
  '478': ['mauritania'],
  '484': ['mexico'],
  '496': ['mongolia'],
  '498': ['moldova', 'ussr'], // Moldova (former Soviet republic)
  '499': ['montenegro', 'yugoslavia'], // Montenegro (former Yugoslavia)
  '504': ['morocco'],
  '508': ['mozambique'],
  '512': ['oman'],
  '516': ['namibia'],
  '524': ['nepal'],
  '540': ['new-caledonia'],
  '548': ['vanuatu'],
  '554': ['new-zealand'],
  '558': ['nicaragua'],
  '562': ['niger'],
  '566': ['nigeria'],
  '578': ['norway'],
  '586': ['pakistan'],
  '591': ['panama'],
  '598': ['papua-new-guinea'],
  '600': ['paraguay'],
  '604': ['peru'],
  '608': ['philippines'],
  '616': ['poland'],
  '620': ['portugal'],
  '624': ['guinea-bissau'],
  '630': ['puerto-rico'],
  '642': ['romania'],
  '643': ['russia', 'ussr'],
  '646': ['rwanda'],
  '682': ['saudi-arabia'],
  '686': ['senegal'],
  '688': ['serbia', 'yugoslavia'],
  '694': ['sierra-leone'],
  '703': ['slovakia', 'czechoslovakia'], // Slovakia (former Czechoslovakia)
  '704': ['vietnam'],
  '705': ['slovenia', 'yugoslavia'], // Slovenia (former Yugoslavia)
  '706': ['somalia-modern', 'somalia-historic'],
  '710': ['south-africa'],
  '716': ['zimbabwe'],
  '724': ['spain'],
  '728': ['south-sudan'],
  '729': ['sudan'],
  '732': ['western-sahara'],
  '740': ['suriname'],
  '748': ['eswatini'],
  '752': ['sweden'],
  '760': ['syria'],
  '762': ['tajikistan', 'ussr'],
  '764': ['thailand'],
  '768': ['togo'],
  '780': ['trinidad-and-tobago'],
  '784': ['uae'],
  '788': ['tunisia'],
  '792': ['turkey'],
  '795': ['turkmenistan', 'ussr'],
  '800': ['uganda'],
  '804': ['ukraine', 'ussr'],
  '807': ['north-macedonia', 'yugoslavia'], // North Macedonia (former Yugoslavia)
  '818': ['egypt'],
  '826': ['uk', 'scotland'],
  '834': ['tanzania'],
  '840': ['usa', 'hawaii'],
  '854': ['burkina-faso'],
  '858': ['uruguay'],
  '860': ['uzbekistan', 'ussr'],
  '862': ['venezuela', 'venezuela-bolivarian'],
  '887': ['yemen-modern', 'southYemen'],
  '894': ['zambia'],
};

/**
 * Fallback mapping by world-atlas feature name for territories that lack a numeric ISO ID
 * in countries-110m.json (such as Somaliland).
 */
export const GEO_NAME_TO_COUNTRY_IDS: Record<string, string[]> = {
  Somaliland: ['somaliland'],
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
  { id: 'pin-grenada', label: 'Grenada', coordinates: [-61.68, 12.12], countryIds: ['grenada-modern', 'grenada'] },
  { id: 'pin-trinidad', label: 'Trinidad and Tobago', coordinates: [-61.22, 10.69], countryIds: ['trinidad-and-tobago'] },
  { id: 'pin-palestine', label: 'Palestine', coordinates: [35.23, 31.95], countryIds: ['palestine'] },
  { id: 'pin-cape-verde', label: 'Cabo Verde', coordinates: [-23.51, 14.93], countryIds: ['cape-verde'] },
  { id: 'pin-sao-tome', label: 'São Tomé and Príncipe', coordinates: [6.61, 0.19], countryIds: ['sao-tome-and-principe'] },
  { id: 'pin-comoros', label: 'Comoros', coordinates: [43.33, -11.65], countryIds: ['comoros'] },
  { id: 'pin-seychelles', label: 'Seychelles', coordinates: [55.49, -4.68], countryIds: ['seychelles'] },
  { id: 'pin-mauritius', label: 'Mauritius', coordinates: [57.55, -20.35], countryIds: ['mauritius'] },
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
