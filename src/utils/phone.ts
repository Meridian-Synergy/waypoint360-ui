/**
 * Phone numbers, one canonical form.
 *
 * Stored as E.164 — `+33612345678`: comparable, sortable, and dialable as is.
 *
 * WHY THIS LIVES IN THE DESIGN SYSTEM: the same rule was already written twice,
 * in the API and in the app. A third copy for the public website would have made
 * three truths that diverge at the first fix — and on a phone number, a
 * divergence is silent. Both browser consumers now share this one.
 *
 * The API keeps its own copy: it runs on the server and cannot import this
 * package. Its test vectors are identical, word for word, so the two fall
 * together if either drifts.
 *
 * NORMALISING IS NOT CONSTRAINING INPUT. Spaces, dots, dashes, a leading zero
 * or an international prefix all describe the same number. Forcing a shape on
 * the person typing, to spare the code some work, is what makes forms hateful.
 */

const FR_TRUNK = /^0[1-9]\d{8}$/

/**
 * Local forms that can be read WITHOUT GUESSING, country by country.
 *
 * A local number carries no dialling code, so it can only be turned into E.164
 * when the national plan leaves one reading. That is the whole criterion for a
 * country to appear here — convenience is not.
 *
 * `trunk`: the plan dials a leading `0` inside the country and drops it abroad.
 * It is REQUIRED in the input for these countries. Without it, nine German
 * digits may be a subscriber number missing its area code, and we would build
 * someone else's number. France alone restores a lost zero (see below), because
 * that loss was measured in our own imports and its result is checked.
 *
 * `nsn`: the national significant number, i.e. what follows the dialling code.
 *
 * ⛔ ITALY IS ABSENT ON PURPOSE. It KEEPS its trunk zero in the international
 * form (`+39 06…`) and its lengths vary: no rule reads `06 1234567` without a
 * guess. Its local forms stay refused.
 *
 * Added on 2026-09-27: `936555555`, copied from a Barcelona company's website,
 * became `+33936555555` — a French number that does not exist — because the
 * field could not read a Spanish local form and fell back on France.
 */
const LOCAL_PLANS: Record<string, { code: string; trunk: boolean; nsn: RegExp; prefix?: string }> = {
  // `prefix`: a national prefix that MAY be written and is dropped, tried only when
  // the digits alone are not a valid number.
  // Nine digits, no trunk prefix: 6 and 7 mobile, 8 and 9 fixed.
  ES: { code: '34', trunk: false, nsn: /^[6-9]\d{8}$/ },
  // Eight digits for a fixed line, nine for a mobile (045x to 049x).
  // ⚠️ Liège's fixed lines ALSO start with 4 (04 xxx xx xx): the length tells
  // them apart, not the first digit.
  BE: { code: '32', trunk: true, nsn: /^(4[5-9]\d{7}|[1-9]\d{7})$/ },
  CH: { code: '41', trunk: true, nsn: /^[1-9]\d{8}$/ },
  NL: { code: '31', trunk: true, nsn: /^[1-9]\d{8}$/ },
  // Variable length: area codes of two to five digits. The conversion itself is
  // unambiguous (drop the 0, prefix +49); only the length is loose, and E.164
  // caps the whole number at fifteen digits.
  DE: { code: '49', trunk: true, nsn: /^[1-9]\d{5,12}$/ },
  // North American Numbering Plan, one plan for the US and Canada: ten digits, and
  // neither the area code nor the exchange starts with 0 or 1. The long-distance 1
  // may be written in front; it is dropped.
  US: { code: '1', trunk: false, nsn: /^[2-9]\d{2}[2-9]\d{6}$/, prefix: '1' },
  CA: { code: '1', trunk: false, nsn: /^[2-9]\d{2}[2-9]\d{6}$/, prefix: '1' },
  // Brazil: a two-digit area code (DDD, never a 0), then nine digits for a mobile
  // (starting with 9) or eight for a landline (2 to 5). A long-distance 0 may be
  // written in front; the carrier-selection form (0 + carrier + DDD) is longer and
  // stays refused, since dropping the carrier would mean guessing it.
  BR: { code: '55', trunk: false, nsn: /^[1-9]{2}(9\d{8}|[2-5]\d{7})$/, prefix: '0' },
}

/**
 * Any reasonable spelling to E.164, or `null` when it cannot be a number.
 *
 * ⚠️ `country` IS NOT A LOCK. A number already written internationally passes
 * through UNCHANGED whatever the record's country: a Swiss company near the
 * border may legitimately publish a French number, and refusing it would invent
 * a problem that does not exist.
 *
 * The parameter only governs the LOCAL form — the one carrying no dialling
 * code. `079 123 45 67` does not say where it comes from: this function used to
 * assume France and returned `+33791234567`, a number belonging to someone
 * else. Measured on 2026-08-24 while harvesting a Swiss site.
 *
 * Outside France it returns `null` rather than a plausible falsehood — except
 * for the countries of `LOCAL_PLANS`, whose plan leaves a single reading. That
 * is the principle this module already stated: reshaping what we do not
 * understand is worse than leaving it alone.
 *
 * ⚠️ An omitted `country` means FRANCE, so the 890 already-normalised French
 * records keep working. Callers that know the country MUST pass it.
 *
 * ⚠️ THE API KEEPS ITS OWN COPY of this rule, with identical test vectors. Any
 * change here must be mirrored there, or the two silently diverge — and on a
 * phone number a divergence is invisible.
 */
export function toE164(raw: string | null | undefined, country = 'FR'): string | null {
  const v = String(raw ?? '').replace(/[^\d+]/g, '')
  if (!v) return null

  if (v.startsWith('+33')) {
    // `+330612…` occurs in the wild: the trunk zero survives the prefix.
    const rest = v.slice(3).replace(/^0/, '')
    return /^[1-9]\d{8}$/.test(rest) ? `+33${rest}` : null
  }
  // A foreign number passes through UNCHANGED. Reshaping what we do not
  // understand into a French pattern is worse than leaving it alone.
  if (v.startsWith('+')) return /^\+\d{8,15}$/.test(v) ? v : null
  // ── LOCAL form, no dialling code ────────────────────────────────────────────
  // The only place the country matters. A country whose plan leaves a single
  // reading is converted; any other stays refused, because guessing would
  // produce a plausible falsehood.
  const c = country.toUpperCase()
  if (c !== 'FR') {
    const plan = LOCAL_PLANS[c]
    if (!plan) return null
    let nsn = plan.trunk
      ? (v.startsWith('0') ? v.slice(1) : null)
      : v
    if (nsn && plan.prefix && !plan.nsn.test(nsn) && nsn.startsWith(plan.prefix)) nsn = nsn.slice(plan.prefix.length)
    return nsn && plan.nsn.test(nsn) ? `+${plan.code}${nsn}` : null
  }

  if (FR_TRUNK.test(v)) return `+33${v.slice(1)}`

  // The lost leading zero — usually a spreadsheet that read the number as a
  // number. Restored only when the result is a valid French number.
  if (/^[1-9]\d{8}$/.test(v)) return `+33${v}`

  return null
}

/** `+33612345678` → `06 12 34 56 78`. Foreign numbers are left as they are. */
export function formatPhone(e164: string | null | undefined): string {
  const v = String(e164 ?? '').trim()
  if (!v.startsWith('+33') || v.length !== 12) return v
  return `0${v.slice(3)}`.replace(/(\d{2})(?=\d)/g, '$1 ').trim()
}

/**
 * Dialling codes for the countries the directory loads records from. Used ONLY
 * to tell whether an already-international number matches the record's country
 * — never to build one.
 */
export const DIAL_CODES: Record<string, string[]> = {
  FR: ['33', '262', '590', '594', '596'], // mainland and overseas
  BE: ['32'],  CH: ['41'],  DE: ['49'],  ES: ['34'],  IT: ['39'],
  PT: ['351'], LU: ['352'], NL: ['31'],  GB: ['44'],  IE: ['353'],
  US: ['1'],   CA: ['1'],                // one plan for North America
  AT: ['43'],  DK: ['45'],  SE: ['46'],  NO: ['47'],  FI: ['358'], PL: ['48'],
  CZ: ['420'], SK: ['421'], HU: ['36'],  RO: ['40'],  BG: ['359'], HR: ['385'],
  SI: ['386'], GR: ['30'],  EE: ['372'], LV: ['371'], LT: ['370'], MT: ['356'],
  CY: ['357'], IS: ['354'], LI: ['423'], MC: ['377'], AD: ['376'],
  AU: ['61'],  NZ: ['64'],  JP: ['81'],  KR: ['82'],  SG: ['65'],  AE: ['971'],
  SA: ['966'], IL: ['972'], IN: ['91'],  BR: ['55'],  MX: ['52'],  ZA: ['27'],
  // WP360-4 (2026-12-27): large drone markets, and French-speaking Africa.
  CN: ['86'],  TW: ['886'], HK: ['852'], TH: ['66'],  MY: ['60'],  ID: ['62'],
  VN: ['84'],  PH: ['63'],  TR: ['90'],  QA: ['974'], UA: ['380'], RS: ['381'],
  AR: ['54'],  CL: ['56'],  CO: ['57'],  PE: ['51'],  MA: ['212'], DZ: ['213'],
  TN: ['216'], SN: ['221'], CI: ['225'], EG: ['20'],  NG: ['234'], KE: ['254'],
}

/**
 * Does the number match the record's country? `null` when the question is
 * meaningless — no number, no country, or a country outside the table.
 *
 * ⚠️ NEVER BLOCK ON THIS. A mismatch is INFORMATION, not a fault: a company near
 * a border, an offshored switchboard, a foreign subsidiary all produce one
 * legitimately. Measured across the directory's 913 numbers: 5 mismatches, of
 * which 3 were obvious junk and one possibly genuine. The signal is useful
 * precisely because it is rare.
 */
export function phoneCountryMismatch(
  e164: string | null | undefined,
  country: string | null | undefined,
): { expected: string[]; found: string | null } | null {
  const v = String(e164 ?? '').trim()
  const c = String(country ?? '').toUpperCase()
  if (!v.startsWith('+') || !c) return null

  const expected = DIAL_CODES[c]
  if (!expected) return null

  // Longest first: otherwise `+351…` reads as `+35`.
  const all = Object.values(DIAL_CODES).flat().sort((a, b) => b.length - a.length)
  const found = all.find(i => v.startsWith(`+${i}`)) ?? null

  if (found && expected.includes(found)) return null
  return { expected, found }
}

/**
 * Un exemple de numéro, au format INTERNATIONAL, pour le pays de la fiche.
 *
 * ⛔ LE CHAMP MONTRAIT « 06 12 34 56 78 », une forme locale française, partout,
 * y compris sur une fiche suisse ou espagnole (signalé le 2026-09-27). On veut
 * voir la forme qu'on attend : l'indicatif du pays, puis le numéro. Le champ
 * accepte toujours les formes locales sans ambiguïté (cf. `LOCAL_PLANS`) ;
 * l'exemple dit seulement la forme la plus sûre.
 *
 * Ce sont des numéros d'EXEMPLE, au format national usuel, jamais attribués à
 * quelqu'un de précis. Un pays absent de la table retombe sur son indicatif
 * seul, puis sur un « + » nu. Seule l'ABSENCE de pays vaut la France, comme
 * `toE164` : c'est le cas des numéros personnels.
 */
const EXEMPLES: Record<string, string> = {
  FR: '+33 6 12 34 56 78',
  BE: '+32 470 12 34 56',
  CH: '+41 79 123 45 67',
  LU: '+352 621 123 456',
  DE: '+49 151 23456789',
  NL: '+31 6 12345678',
  ES: '+34 612 34 56 78',
  IT: '+39 312 345 6789',
  PT: '+351 912 345 678',
  GB: '+44 7400 123456',
  IE: '+353 85 123 4567',
  AT: '+43 664 1234567',
  DK: '+45 20 12 34 56',
  SE: '+46 70 123 45 67',
  NO: '+47 412 34 567',
  FI: '+358 40 123 4567',
  PL: '+48 512 345 678',
  CZ: '+420 601 123 456',
  SK: '+421 912 345 678',
  HU: '+36 20 123 4567',
  RO: '+40 712 345 678',
  BG: '+359 87 123 4567',
  HR: '+385 91 234 5678',
  SI: '+386 31 234 567',
  GR: '+30 691 234 5678',
  EE: '+372 5123 4567',
  LV: '+371 21 234 567',
  LT: '+370 612 34567',
  MT: '+356 7912 3456',
  CY: '+357 96 123456',
  IS: '+354 611 1234',
  LI: '+423 660 1234',
  US: '+1 202 555 0123',
  CA: '+1 416 555 0123',
  MC: '+377 6 12 34 56 78',
  AD: '+376 312 345',
  AU: '+61 412 345 678',
  NZ: '+64 21 123 4567',
  JP: '+81 90 1234 5678',
  KR: '+82 10 1234 5678',
  SG: '+65 8123 4567',
  AE: '+971 50 123 4567',
  SA: '+966 50 123 4567',
  IL: '+972 50 123 4567',
  IN: '+91 98765 43210',
  BR: '+55 11 91234 5678',
  MX: '+52 55 1234 5678',
  ZA: '+27 82 123 4567',
  // WP360-4: libphonenumber's mobile examples (examples.mobile.json), grouped as usual.
  CN: '+86 131 2345 6789',
  TW: '+886 912 345 678',
  HK: '+852 5123 4567',
  TH: '+66 81 234 5678',
  MY: '+60 12 345 6789',
  ID: '+62 812 345 678',
  VN: '+84 91 234 56 78',
  PH: '+63 905 123 4567',
  TR: '+90 501 234 56 78',
  QA: '+974 3312 3456',
  UA: '+380 50 123 4567',
  RS: '+381 60 1234567',
  AR: '+54 9 11 2345 6789',
  CL: '+56 2 2123 4567',
  CO: '+57 321 1234567',
  PE: '+51 912 345 678',
  MA: '+212 650 123456',
  DZ: '+213 551 23 45 67',
  TN: '+216 20 123 456',
  SN: '+221 70 123 45 67',
  CI: '+225 01 23 45 67 89',
  EG: '+20 100 123 4567',
  NG: '+234 802 123 4567',
  KE: '+254 712 123456',
}

export function exempleInternational(country: string | null | undefined = 'FR'): string {
  const c = String(country ?? '').trim().toUpperCase() || 'FR'
  if (EXEMPLES[c]) return EXEMPLES[c]!
  // ⛔ Un pays CONNU mais absent de la table ne reçoit jamais l'exemple français :
  // un « +33 » sur une fiche suédoise enseignerait le mauvais indicatif.
  const code = DIAL_CODES[c]?.[0]
  return code ? `+${code} …` : '+…'
}
