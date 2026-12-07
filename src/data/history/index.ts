import type { CountryData, CountryCategory } from './types';
export { IMPERIALISM_RELATIONS, getImperialismForCountry } from './imperialismRelations';
export { ALLIED_RELATIONS, getAlliedForCountry } from './alliedRelations';
export type {
  ImperialismRelation,
  AlliedRelation,
  ImperialismStatus,
  ImperialismMechanismItem,
  ImperialismMechanismSector,
  ImperialismMetric,
} from './types';
import { ussrData } from './countries/ussr';
import { cubaData } from './countries/cuba';
import { chinaData } from './countries/china';
import { vietnamData } from './countries/vietnam';
import { laosData } from './countries/laos';
import { myanmarData } from './countries/myanmar';
import { iranData } from './countries/iran';
import { lebanonData } from './countries/lebanon';
import { israelData } from './countries/israel';
import { panamaData } from './countries/panama';
import { bulgariaData } from './countries/bulgaria';
import { ukraineData } from './countries/ukraine';
import { japanData } from './countries/japan';
import { southKoreaData } from './countries/southKorea';
import { taiwanData } from './countries/taiwan';
import { canadaData } from './countries/canada';
import { yugoslaviaData } from './countries/yugoslavia';
import { scotlandData } from './countries/scotland';
import { haitiData } from './countries/haiti';
import { jamaicaData } from './countries/jamaica';
import { dominicaData } from './countries/dominica';
import { dominicanRepublicData } from './countries/dominicanRepublic';
import { puertoRicoData } from './countries/puertoRico';
import { hawaiiData } from './countries/hawaii';
import { guatemalaData } from './countries/guatemala';
import { hondurasData } from './countries/honduras';
import { costaRicaData } from './countries/costaRica';
import { colombiaData } from './countries/colombia';
import { nicaraguaData } from './countries/nicaragua';
import { indiaData } from './countries/india';
import { pakistanData } from './countries/pakistan';
import { bangladeshData } from './countries/bangladesh';
import { nepalData } from './countries/nepal';
import { italyData } from './countries/italy';
import { spainData } from './countries/spain';
import { greeceData } from './countries/greece';
import { ghanaData } from './countries/ghana';
import { nigeriaData } from './countries/nigeria';
import { sierraLeoneData } from './countries/sierraLeone';
import { beninData } from './countries/benin';
import { senegalData } from './countries/senegal';
import { angolaData } from './countries/angola';
import { australiaData } from './countries/australia';
import { philippinesData } from './countries/philippines';
import { malaysiaData } from './countries/malaysia';
import { ethiopiaData } from './countries/ethiopia';
import { algeriaData } from './countries/algeria';
import { mozambiqueData } from './countries/mozambique';
import { zimbabweData } from './countries/zimbabwe';
import { southAfricaData } from './countries/southAfrica';
import { tanzaniaData } from './countries/tanzania';
import { dprkData } from './countries/dprk';
import { venezuelaData } from './countries/venezuela';
import { venezuelaBolivarianData } from './countries/venezuelaBolivarian';
import { libyaData } from './countries/libya';
import { afghanistanData } from './countries/afghanistan';
import { palestineData } from './countries/palestine';
import { irelandData } from './countries/ireland';
import { burkinaFasoData } from './countries/burkinaFaso';
import { germanyData } from './countries/germany';
import { franceData } from './countries/france';
import { ukData } from './countries/uk';
import { usaData } from './countries/usa';
import { saudiArabiaData } from './countries/saudiArabia';
import { uaeData } from './countries/uae';
import { syriaData } from './countries/syria';
import { egyptData } from './countries/egypt';
import { georgiaData } from './countries/georgia';
import { belarusData } from './countries/belarus';
import { boliviaData } from './countries/bolivia';
import { argentinaData } from './countries/argentina';
import { brazilData } from './countries/brazil';
import { chileData } from './countries/chile';
import { ecuadorData } from './countries/ecuador';
import { paraguayData } from './countries/paraguay';
import { peruData } from './countries/peru';
import { uruguayData } from './countries/uruguay';
import { turkeyData } from './countries/turkey';
import { iraqData } from './countries/iraq';
import { indonesiaData } from './countries/indonesia';
import { mexicoData } from './countries/mexico';
import { madagascarData } from './countries/madagascar';
import { drcData } from './countries/drc';
import { kenyaData } from './countries/kenya';
import { sudanData } from './countries/sudan';
import { maliData } from './countries/mali';
import { nigerData } from './countries/niger';
import { guineaData } from './countries/guinea';
import { guineaBissauData } from './countries/guineaBissau';
import { namibiaData } from './countries/namibia';
import { moroccoData } from './countries/morocco';
import { tunisiaData } from './countries/tunisia';
import { zambiaData } from './countries/zambia';
import { ugandaData } from './countries/uganda';
import { rwandaData } from './countries/rwanda';
import { cameroonData } from './countries/cameroon';
import { ivoryCoastData } from './countries/ivoryCoast';
import { eritreaData } from './countries/eritrea';
import { botswanaData } from './countries/botswana';
import { chadData } from './countries/chad';
import { liberiaData } from './countries/liberia';
import { malawiData } from './countries/malawi';
import { mauritaniaData } from './countries/mauritania';
import { southSudanData } from './countries/southSudan';
import { togoData } from './countries/togo';
import { westernSaharaData } from './countries/westernSahara';
import { burundiData } from './countries/burundi';
import { carData } from './countries/car';
import { djiboutiData } from './countries/djibouti';
import { equatorialGuineaData } from './countries/equatorialGuinea';
import { eswatiniData } from './countries/eswatini';
import { gabonData } from './countries/gabon';
import { gambiaData } from './countries/gambia';
import { lesothoData } from './countries/lesotho';
import { capeVerdeData } from './countries/capeVerde';
import { comorosData } from './countries/comoros';
import { mauritiusData } from './countries/mauritius';
import { saoTomeAndPrincipeData } from './countries/saoTomeAndPrincipe';
import { seychellesData } from './countries/seychelles';
import { newZealandData } from './countries/newZealand';
import { papuaNewGuineaData } from './countries/papuaNewGuinea';
import { fijiData } from './countries/fiji';
import { solomonIslandsData } from './countries/solomonIslands';
import { vanuatuData } from './countries/vanuatu';
import { newCaledoniaData } from './countries/newCaledonia';
import { elSalvadorData } from './countries/elSalvador';
import { kazakhstanData } from './countries/kazakhstan';
import { uzbekistanData } from './countries/uzbekistan';
import { turkmenistanData } from './countries/turkmenistan';
import { kyrgyzstanData } from './countries/kyrgyzstan';
import { tajikistanData } from './countries/tajikistan';
import { azerbaijanData } from './countries/azerbaijan';
import { armeniaData } from './countries/armenia';
import { omanData } from './countries/oman';
import { somalilandData } from './countries/somaliland';
import { bhutanData } from './countries/bhutan';
import { thailandData } from './countries/thailand';
import { sriLankaData } from './countries/sriLanka';
import { jordanData } from './countries/jordan';
import { portugalData } from './countries/portugal';
import { falklandIslandsData } from './countries/falklandIslands';
import { russiaData } from './countries/russia';
import { serbiaData } from './countries/serbia';
import { swedenData } from './countries/sweden';
import { norwayData } from './countries/norway';
import { finlandData } from './countries/finland';
import { denmarkData } from './countries/denmark';
import { greenlandData } from './countries/greenland';
import { gdrData } from './countries/gdr';
import { albaniaData } from './countries/albania';
import { polandData } from './countries/poland';
import { czechoslovakiaData } from './countries/czechoslovakia';
import { hungaryData } from './countries/hungary';
import { icelandData } from './countries/iceland';
import { romaniaData } from './countries/romania';
import { southYemenData } from './countries/southYemen';
import { grenadaData } from './countries/grenada';
import { mongoliaData } from './countries/mongolia';
import { cambodiaData } from './countries/cambodia';
import { czechiaData } from './countries/czechia';
import { yemenModernData } from './countries/yemenModern';
import { parisCommuneData } from './countries/parisCommune';
import { congoPRData } from './countries/congoPR';
import { congoModernData } from './countries/congoModern';
import { somaliaHistoricData } from './countries/somaliaHistoric';
import { somaliaModernData } from './countries/somaliaModern';
import { grenadaModernData } from './countries/grenadaModern';
import { barbadosData } from './countries/barbados';
import { trinidadAndTobagoData } from './countries/trinidadAndTobago';
import { guyanaData } from './countries/guyana';
import { surinameData } from './countries/suriname';
import { belizeData } from './countries/belize';
import { stKittsAndNevisData } from './countries/stKittsAndNevis';
import { stLuciaData } from './countries/stLucia';
import { stVincentAndTheGrenadinesData } from './countries/stVincentAndTheGrenadines';
import { antiguaAndBarbudaData } from './countries/antiguaAndBarbuda';
import { bahamasData } from './countries/bahamas';
import { estoniaData } from './countries/estonia';
import { latviaData } from './countries/latvia';
import { lithuaniaData } from './countries/lithuania';
import { moldovaData } from './countries/moldova';
import { slovakiaData } from './countries/slovakia';
import { bosniaAndHerzegovinaData } from './countries/bosniaAndHerzegovina';
import { croatiaData } from './countries/croatia';
import { montenegroData } from './countries/montenegro';
import { sloveniaData } from './countries/slovenia';
import { northMacedoniaData } from './countries/northMacedonia';
import { frenchGuianaData } from './countries/frenchGuiana';

export * from './types';
export * from './continents';

export const allCountries: CountryData[] = [
  vietnamData,
  laosData,
  chinaData,
  parisCommuneData,
  gdrData,
  albaniaData,
  polandData,
  czechoslovakiaData,
  czechiaData,
  hungaryData,
  icelandData,
  romaniaData,
  southYemenData,
  yemenModernData,
  grenadaData,
  grenadaModernData,
  congoPRData,
  congoModernData,
  somaliaHistoricData,
  somaliaModernData,
  mongoliaData,
  cambodiaData,
  myanmarData,
  iranData,
  lebanonData,
  panamaData,
  bulgariaData,
  ukraineData,
  japanData,
  southKoreaData,
  taiwanData,
  canadaData,
  yugoslaviaData,
  scotlandData,
  haitiData,
  jamaicaData,
  dominicaData,
  dominicanRepublicData,
  puertoRicoData,
  barbadosData,
  trinidadAndTobagoData,
  guyanaData,
  surinameData,
  belizeData,
  stKittsAndNevisData,
  stLuciaData,
  stVincentAndTheGrenadinesData,
  antiguaAndBarbudaData,
  bahamasData,
  hawaiiData,
  guatemalaData,
  hondurasData,
  costaRicaData,
  colombiaData,
  nicaraguaData,
  indiaData,
  pakistanData,
  bangladeshData,
  nepalData,
  italyData,
  spainData,
  greeceData,
  ghanaData,
  nigeriaData,
  sierraLeoneData,
  beninData,
  senegalData,
  angolaData,
  australiaData,
  philippinesData,
  malaysiaData,
  ethiopiaData,
  algeriaData,
  mozambiqueData,
  zimbabweData,
  southAfricaData,
  tanzaniaData,
  cubaData,
  dprkData,
  palestineData,
  venezuelaData,
  venezuelaBolivarianData,
  libyaData,
  afghanistanData,
  irelandData,
  ussrData,
  germanyData,
  franceData,
  burkinaFasoData,
  ukData,
  usaData,
  saudiArabiaData,
  uaeData,
  syriaData,
  egyptData,
  georgiaData,
  belarusData,
  boliviaData,
  argentinaData,
  brazilData,
  chileData,
  ecuadorData,
  paraguayData,
  peruData,
  uruguayData,
  turkeyData,
  iraqData,
  indonesiaData,
  mexicoData,
  madagascarData,
  drcData,
  kenyaData,
  sudanData,
  maliData,
  nigerData,
  guineaData,
  guineaBissauData,
  namibiaData,
  moroccoData,
  tunisiaData,
  zambiaData,
  ugandaData,
  rwandaData,
  cameroonData,
  ivoryCoastData,
  eritreaData,
  botswanaData,
  chadData,
  liberiaData,
  malawiData,
  mauritaniaData,
  southSudanData,
  togoData,
  westernSaharaData,
  burundiData,
  carData,
  djiboutiData,
  equatorialGuineaData,
  eswatiniData,
  gabonData,
  gambiaData,
  lesothoData,
  capeVerdeData,
  comorosData,
  mauritiusData,
  saoTomeAndPrincipeData,
  seychellesData,
  newZealandData,
  papuaNewGuineaData,
  fijiData,
  solomonIslandsData,
  vanuatuData,
  newCaledoniaData,
  elSalvadorData,
  kazakhstanData,
  uzbekistanData,
  turkmenistanData,
  kyrgyzstanData,
  tajikistanData,
  azerbaijanData,
  armeniaData,
  omanData,
  somalilandData,
  bhutanData,
  thailandData,
  sriLankaData,
  jordanData,
  portugalData,
  falklandIslandsData,
  russiaData,
  serbiaData,
  swedenData,
  norwayData,
  finlandData,
  denmarkData,
  greenlandData,
  israelData,
  estoniaData,
  latviaData,
  lithuaniaData,
  moldovaData,
  slovakiaData,
  bosniaAndHerzegovinaData,
  croatiaData,
  montenegroData,
  sloveniaData,
  northMacedoniaData,
  frenchGuianaData,
];

export const getCountryById = (id: string): CountryData | undefined => {
  return allCountries.find((c) => c.id.toLowerCase() === id.toLowerCase());
};

export const SETTLER_STATE_IDS = new Set([
  'usa',
  'canada',
  'australia',
  'new-zealand',
  'israel',
  'falkland-islands',
  'south-africa',
]);

export const isSettlerState = (country: CountryData): boolean => {
  return SETTLER_STATE_IDS.has(country.id.toLowerCase());
};

export const getCountriesByCategory = (category: CountryCategory | 'all' | 'settler'): CountryData[] => {
  if (category === 'all') return allCountries;
  if (category === 'settler') return allCountries.filter((c) => isSettlerState(c));
  return allCountries.filter((c) => c.category === category);
};

export const CATEGORY_LABELS: Record<CountryCategory | 'all' | 'settler', { label: string; description: string; icon: string }> = {
  all: {
    label: 'All Nations',
    description: 'Explore all 73 socialist, Global South, and Global North state histories.',
    icon: '',
  },
  aes: {
    label: 'AES / Socialist States',
    description: 'Currently existing and historical socialist states (Actually Existing Socialism).',
    icon: '',
  },
  'anti-imperialist': {
    label: 'Anti-Imperialist States',
    description: 'Sovereign states actively resisting Western imperialism, sanctions, and neocolonial domination without necessarily operating a Marxist-Leninist socialist system.',
    icon: '',
  },
  'global-south': {
    label: 'Global South / Dependent Nations',
    description: 'Developing and semi-colonial nations, anti-colonial liberation histories, and non-aligned sovereignty movements.',
    icon: '',
  },
  'global-north': {
    label: 'Global North / Imperial Core',
    description: 'Capitalist superpower economies, NATO partners, and Western imperial core states.',
    icon: '',
  },
  settler: {
    label: 'Settler States',
    description: 'States founded through settler-colonial land dispossession and replacement of Indigenous populations.',
    icon: '',
  },
};
