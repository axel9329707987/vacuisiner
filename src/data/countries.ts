import type { Region } from '@/domain/types'

const CODES: Record<Region, string> = {
  Europe: 'Albania AL,Andorra AD,Armenia AM,Austria AT,Azerbaijan AZ,Belarus BY,Belgium BE,Bosnia and Herzegovina BA,Bulgaria BG,Croatia HR,Cyprus CY,Czech Republic CZ,Czechia CZ,Denmark DK,Estonia EE,Finland FI,France FR,Georgia GE,Germany DE,Greece GR,Hungary HU,Iceland IS,Ireland IE,Italy IT,Latvia LV,Lithuania LT,Luxembourg LU,Malta MT,Moldova MD,Monaco MC,Montenegro ME,Netherlands NL,Norway NO,Poland PL,Portugal PT,Romania RO,Russia RU,Scotland GB,Serbia RS,Slovakia SK,Slovenia SI,Spain ES,Sweden SE,Switzerland CH,Ukraine UA,United Kingdom GB,England GB,Wales GB',
  Asie: 'Afghanistan AF,Bangladesh BD,Bhutan BT,Brunei BN,Cambodia KH,China CN,Hong Kong HK,India IN,Indonesia ID,Japan JP,Kazakhstan KZ,Kyrgyzstan KG,Laos LA,Malaysia MY,Maldives MV,Mongolia MN,Myanmar MM,Nepal NP,North Korea KP,Pakistan PK,Philippines PH,Singapore SG,South Korea KR,Sri Lanka LK,Taiwan TW,Tajikistan TJ,Thailand TH,Turkmenistan TM,Uzbekistan UZ,Vietnam VN',
  Afrique: 'Algeria DZ,Angola AO,Benin BJ,Botswana BW,Burkina Faso BF,Burundi BI,Cameroon CM,Cape Verde CV,Central African Republic CF,Chad TD,Comoros KM,Djibouti DJ,Equatorial Guinea GQ,Eritrea ER,Eswatini SZ,Ethiopia ET,Gabon GA,Gambia GM,Ghana GH,Guinea GN,Ivory Coast CI,Kenya KE,Lesotho LS,Liberia LR,Libya LY,Madagascar MG,Malawi MW,Mali ML,Mauritania MR,Mauritius MU,Morocco MA,Mozambique MZ,Namibia NA,Niger NE,Nigeria NG,Rwanda RW,Senegal SN,Seychelles SC,Sierra Leone SL,Somalia SO,South Africa ZA,Sudan SD,Tanzania TZ,Togo TG,Tunisia TN,Uganda UG,Zambia ZM,Zimbabwe ZW',
  'Moyen-Orient': 'Bahrain BH,Egypt EG,Iran IR,Iraq IQ,Israel IL,Jordan JO,Kuwait KW,Lebanon LB,Oman OM,Palestine PS,Qatar QA,Saudi Arabia SA,Syria SY,Turkey TR,United Arab Emirates AE,Yemen YE',
  Amériques: 'Argentina AR,Antigua and Barbuda AG,Bahamas BS,Barbados BB,Belize BZ,Bermuda BM,Bolivia BO,Brazil BR,Canada CA,Chile CL,Colombia CO,Costa Rica CR,Cuba CU,Dominica DM,Dominican Republic DO,Ecuador EC,El Salvador SV,Grenada GD,Guatemala GT,Guyana GY,Haiti HT,Honduras HN,Jamaica JM,Mexico MX,Nicaragua NI,Panama PA,Paraguay PY,Peru PE,Puerto Rico PR,Suriname SR,Trinidad and Tobago TT,United States US,Uruguay UY,Venezuela VE',
  Océanie: 'Australia AU,Fiji FJ,New Zealand NZ,Papua New Guinea PG,Samoa WS,Tonga TO,Vanuatu VU',
}

const names = new Intl.DisplayNames(['fr'], { type: 'region' })
const table = new Map<string, { country: string; region: Region }>()
for (const [region, list] of Object.entries(CODES) as [Region, string][]) {
  for (const entry of list.split(',')) {
    const country = names.of(entry.slice(-2)) ?? entry.slice(0, -3)
    table.set(entry.slice(0, -3).toLowerCase(), { country, region })
    table.set(country.toLowerCase(), { country, region })
  }
}

/** Traduit un pays anglais (ou français) et donne sa région. */
export function locate(name: string | null | undefined): { country: string; region?: Region } {
  if (!name || /^unknown$/i.test(name)) return { country: 'Monde' }
  return table.get(name.trim().toLowerCase()) ?? { country: name.trim() }
}

/** Cuisines en adjectif renvoyées par Spoonacular et Edamam. */
const CUISINES: Record<string, string> = {
  italian: 'Italy', french: 'France', mexican: 'Mexico', chinese: 'China', japanese: 'Japan', thai: 'Thailand', indian: 'India', greek: 'Greece',
  spanish: 'Spain', vietnamese: 'Vietnam', korean: 'South Korea', british: 'United Kingdom', irish: 'Ireland', german: 'Germany',
  american: 'United States', cajun: 'United States', southern: 'United States', moroccan: 'Morocco', ethiopian: 'Ethiopia', caribbean: 'Jamaica',
}
const CUISINE_REGIONS: Record<string, { country: string; region: Region }> = {
  'middle eastern': { country: 'Moyen-Orient', region: 'Moyen-Orient' }, african: { country: 'Afrique', region: 'Afrique' },
  asian: { country: 'Asie', region: 'Asie' }, 'south east asian': { country: 'Asie du Sud-Est', region: 'Asie' },
  european: { country: 'Europe', region: 'Europe' }, 'eastern european': { country: 'Europe de l’Est', region: 'Europe' },
  nordic: { country: 'Pays nordiques', region: 'Europe' }, mediterranean: { country: 'Méditerranée', region: 'Europe' },
  'latin american': { country: 'Amérique latine', region: 'Amériques' }, 'south american': { country: 'Amérique du Sud', region: 'Amériques' },
}
export function locateCuisine(c?: string) {
  const k = c?.toLowerCase() ?? ''
  return CUISINE_REGIONS[k] ?? locate(CUISINES[k] ?? c)
}
