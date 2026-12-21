/**
 * Cute Kawaii Storybook SVG Art Library for "My Fun English Adventure" (Kelas 2 SD)
 */
const CuteSVG = (() => {
  const kawaiiFace = (cx = 50, cy = 54, scale = 1, mood = 'happy') => {
    const s = scale;
    const eyeY = cy - 4 * s;
    const eyeDX = 10 * s;
    const cheekY = cy + 2 * s;
    const cheekDX = 15 * s;
    let mouth = `<path d="M ${cx - 6 * s} ${cy + 2 * s} Q ${cx} ${cy + 9 * s} ${cx + 6 * s} ${cy + 2 * s}" fill="none" stroke="#3b2820" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
    if (mood === 'sad') {
      mouth = `<path d="M ${cx - 6 * s} ${cy + 7 * s} Q ${cx} ${cy + 1 * s} ${cx + 6 * s} ${cy + 7 * s}" fill="none" stroke="#3b2820" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
    }
    return `
      <circle cx="${cx - eyeDX}" cy="${eyeY}" r="${3.4 * s}" fill="#3b2820"/>
      <circle cx="${cx - eyeDX - 1 * s}" cy="${eyeY - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>
      <circle cx="${cx + eyeDX}" cy="${eyeY}" r="${3.4 * s}" fill="#3b2820"/>
      <circle cx="${cx + eyeDX - 1 * s}" cy="${eyeY - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>
      <ellipse cx="${cx - cheekDX}" cy="${cheekY}" rx="${4 * s}" ry="${2.4 * s}" fill="#ff8fab" opacity="0.65"/>
      <ellipse cx="${cx + cheekDX}" cy="${cheekY}" rx="${4 * s}" ry="${2.4 * s}" fill="#ff8fab" opacity="0.65"/>
      ${mouth}
    `;
  };

  const cardWrap = (bg, inner, vb = '0 0 100 100') =>
    `<svg viewBox="${vb}" class="cute-svg"><rect width="100" height="100" rx="22" fill="${bg}"/>${inner}</svg>`;

  const personSvg = (shirt, hair, style = 'short', glasses = false, bg = '#eef2ff') => {
    let hairEl = `<path d="M26 44 Q34 20 50 20 Q66 20 74 44 Q62 34 50 36 Q38 34 26 44 Z" fill="${hair}"/>`;
    if (style === 'hijab') {
      hairEl = `<path d="M22 52 C22 16, 78 16, 78 52 L82 82 L18 82 Z" fill="${shirt}" stroke="#3b2820" stroke-width="2.2"/>`;
    } else if (style === 'pigtails') {
      hairEl += `<circle cx="22" cy="44" r="9" fill="${hair}"/><circle cx="78" cy="44" r="9" fill="${hair}"/>`;
    } else if (style === 'bun') {
      hairEl += `<circle cx="50" cy="18" r="9" fill="${hair}"/>`;
    }
    const gl = glasses
      ? `<circle cx="41" cy="49" r="7" fill="none" stroke="#3b2820" stroke-width="2"/><circle cx="59" cy="49" r="7" fill="none" stroke="#3b2820" stroke-width="2"/><line x1="48" y1="49" x2="52" y2="49" stroke="#3b2820" stroke-width="2"/>`
      : '';
    return cardWrap(
      bg,
      `<path d="M20 96 C20 70, 80 70, 80 96 Z" fill="${shirt}" stroke="#3b2820" stroke-width="2.4"/>
       ${hairEl}
       <circle cx="50" cy="50" r="22" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.4"/>
       ${kawaiiFace(50, 52, 0.78)}
       ${gl}`
    );
  };

  const icons = {
    // Expressions
    happy_yes: () => cardWrap('#ebfbee', `<circle cx="50" cy="50" r="34" fill="#ffd43b" stroke="#f59f00" stroke-width="3"/>${kawaiiFace(50, 50, 1.05, 'happy')}`),
    sad_no: () => cardWrap('#fff5f5', `<circle cx="50" cy="50" r="34" fill="#ffa8a8" stroke="#e03131" stroke-width="3"/>${kawaiiFace(50, 50, 1.05, 'sad')}`),

    // Fruits (Units 1 & 2)
    fruit_apple: () => cardWrap('#fff5f5', `
      <path d="M50 25 Q52 14 60 12" stroke="#78350f" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M52 20 Q66 10 72 20 Q60 26 52 20 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
      <path d="M50 28 C34 20 18 32 20 56 C22 78 38 88 47 84 C49 83 51 83 53 84 C62 88 78 78 80 56 C82 32 66 20 50 28 Z" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.5"/>
      ${kawaiiFace(50, 56, 0.85)}`),
    fruit_banana: () => cardWrap('#fff9db', `
      <path d="M22 72 C32 86 68 82 82 46 C86 34 82 20 75 16 L70 22 C73 34 64 60 32 64 C26 65 20 68 22 72 Z" fill="#ffd43b" stroke="#e67700" stroke-width="2.5"/>
      <rect x="73" y="13" width="6" height="7" rx="2" fill="#78350f"/>
      ${kawaiiFace(52, 58, 0.68)}`),
    fruit_watermelon: () => cardWrap('#ebfbee', `
      <path d="M14 36 A38 38 0 0 0 86 36 Z" fill="#2b8a3e" stroke="#1b4332" stroke-width="2.5"/>
      <path d="M20 36 A32 32 0 0 0 80 36 Z" fill="#ff6b6b"/>
      <circle cx="34" cy="46" r="2" fill="#2b2d42"/><circle cx="66" cy="46" r="2" fill="#2b2d42"/><circle cx="50" cy="60" r="2" fill="#2b2d42"/>
      ${kawaiiFace(50, 48, 0.72)}`),
    fruit_orange: () => cardWrap('#fff4e6', `
      <circle cx="50" cy="54" r="30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <path d="M52 22 Q64 12 70 22 Q59 27 52 22 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
      ${kawaiiFace(50, 54, 0.85)}`),
    fruit_mango: () => cardWrap('#fff9db', `
      <path d="M54 22 C72 22 82 38 76 58 C70 78 44 86 28 76 C18 70 20 50 32 36 C40 26 46 22 54 22 Z" fill="#fab005" stroke="#e67700" stroke-width="2.5"/>
      <path d="M53 22 Q63 12 69 20 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
      ${kawaiiFace(48, 54, 0.75)}`),
    fruit_strawberry: () => cardWrap('#fff0f6', `
      <path d="M50 84 C28 76 20 52 25 36 C28 26 72 26 75 36 C80 52 72 76 50 84 Z" fill="#ff4d6d" stroke="#c9184a" stroke-width="2.5"/>
      <path d="M30 32 L40 20 L50 28 L60 20 L70 32 L50 36 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
      ${kawaiiFace(50, 52, 0.78)}`),
    fruit_grapes: () => cardWrap('#f3f0ff', `
      <path d="M50 28 L50 14" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M51 20 Q64 12 68 20 Q58 25 51 20 Z" fill="#40c057"/>
      <circle cx="38" cy="40" r="11" fill="#9775fa" stroke="#5f3dc4" stroke-width="2"/>
      <circle cx="50" cy="40" r="11" fill="#9775fa" stroke="#5f3dc4" stroke-width="2"/>
      <circle cx="62" cy="40" r="11" fill="#9775fa" stroke="#5f3dc4" stroke-width="2"/>
      <circle cx="44" cy="54" r="11" fill="#9775fa" stroke="#5f3dc4" stroke-width="2"/>
      <circle cx="56" cy="54" r="11" fill="#9775fa" stroke="#5f3dc4" stroke-width="2"/>
      <circle cx="50" cy="68" r="11" fill="#9775fa" stroke="#5f3dc4" stroke-width="2"/>
      ${kawaiiFace(50, 52, 0.65)}`),
    fruit_pineapple: () => cardWrap('#fff9db', `
      <path d="M38 34 L32 14 L46 26 L50 10 L54 26 L68 14 L62 34 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
      <ellipse cx="50" cy="58" rx="24" ry="27" fill="#fcc419" stroke="#e67700" stroke-width="2.5"/>
      ${kawaiiFace(50, 58, 0.78)}`),

    // People / Family (Units 2, 6, 7)
    kid_boy: () => personSvg('#339af0', '#3b2820', 'short', false, '#e7f5ff'),
    kid_girl: () => personSvg('#ff6b6b', '#3b2820', 'pigtails', false, '#fff0f6'),
    fam_father: () => personSvg('#228be6', '#1e293b', 'short', false, '#e7f5ff'),
    fam_mother: () => personSvg('#f06595', '#334155', 'hijab', false, '#fff0f6'),
    fam_grandpa: () => personSvg('#40c057', '#cbd5e1', 'short', true, '#ebfbee'),
    fam_grandma: () => personSvg('#845ef7', '#cbd5e1', 'bun', true, '#f3f0ff'),
    mochi_cat: () => cardWrap('#fff4e6', `
      <polygon points="24,42 28,16 46,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <polygon points="76,42 72,16 54,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <ellipse cx="50" cy="56" rx="29" ry="26" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      <circle cx="40" cy="50" r="7" fill="none" stroke="#3b2820" stroke-width="2"/>
      <circle cx="60" cy="50" r="7" fill="none" stroke="#3b2820" stroke-width="2"/>
      <line x1="47" y1="50" x2="53" y2="50" stroke="#3b2820" stroke-width="2"/>
      ${kawaiiFace(50, 55, 0.75)}`),

    // Classroom Objects (Units 3, 4, 5)
    thing_pencil: () => cardWrap('#fff9db', `
      <g transform="rotate(-30 50 50)">
        <rect x="39" y="18" width="22" height="11" rx="3" fill="#ff8fab" stroke="#3b2820" stroke-width="2"/>
        <rect x="39" y="29" width="22" height="6" fill="#dee2e6" stroke="#3b2820" stroke-width="2"/>
        <rect x="39" y="35" width="22" height="38" fill="#ffd43b" stroke="#3b2820" stroke-width="2"/>
        <polygon points="39,73 61,73 50,90" fill="#ffe8cc" stroke="#3b2820" stroke-width="2"/>
        <polygon points="46,83 54,83 50,90" fill="#3b2820"/>
      </g>${kawaiiFace(50, 52, 0.65)}`),
    thing_pen: () => cardWrap('#e7f5ff', `
      <g transform="rotate(-25 50 50)">
        <rect x="40" y="15" width="20" height="20" rx="5" fill="#1c7ed6" stroke="#1864ab" stroke-width="2"/>
        <rect x="40" y="35" width="20" height="38" fill="#4dabf7" stroke="#1864ab" stroke-width="2"/>
        <polygon points="40,73 60,73 50,89" fill="#e9ecef" stroke="#1864ab" stroke-width="2"/>
      </g>${kawaiiFace(50, 54, 0.65)}`),
    thing_book: () => cardWrap('#e3fafc', `
      <rect x="22" y="18" width="56" height="66" rx="8" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>
      <rect x="22" y="18" width="12" height="66" rx="4" fill="#1864ab"/>
      <rect x="40" y="26" width="32" height="13" rx="3" fill="#fff"/>
      ${kawaiiFace(55, 58, 0.72)}`),
    thing_bag: () => cardWrap('#fff0f6', `
      <path d="M36 26 C36 14 64 14 64 26" fill="none" stroke="#a61e4d" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="20" y="26" width="60" height="60" rx="16" fill="#f06595" stroke="#a61e4d" stroke-width="2.5"/>
      <rect x="29" y="54" width="42" height="24" rx="8" fill="#faa2c1" stroke="#a61e4d" stroke-width="2"/>
      ${kawaiiFace(50, 42, 0.72)}`),
    thing_eraser: () => cardWrap('#f3f0ff', `
      <g transform="rotate(-14 50 50)">
        <rect x="18" y="32" width="36" height="36" rx="5" fill="#ff8fab" stroke="#3b2820" stroke-width="2.5"/>
        <rect x="48" y="32" width="34" height="36" rx="5" fill="#74c0fc" stroke="#3b2820" stroke-width="2.5"/>
      </g>${kawaiiFace(50, 50, 0.72)}`),
    thing_ruler: () => cardWrap('#fff9db', `
      <rect x="12" y="34" width="76" height="32" rx="6" fill="#ffe066" stroke="#e67700" stroke-width="2.5"/>
      <line x1="22" y1="34" x2="22" y2="43" stroke="#3b2820" stroke-width="2"/>
      <line x1="36" y1="34" x2="36" y2="43" stroke="#3b2820" stroke-width="2"/>
      <line x1="50" y1="34" x2="50" y2="43" stroke="#3b2820" stroke-width="2"/>
      <line x1="64" y1="34" x2="64" y2="43" stroke="#3b2820" stroke-width="2"/>
      <line x1="78" y1="34" x2="78" y2="43" stroke="#3b2820" stroke-width="2"/>
      ${kawaiiFace(50, 52, 0.7)}`),
    thing_bottle: () => cardWrap('#e7f5ff', `
      <rect x="40" y="12" width="20" height="10" rx="3" fill="#1c7ed6" stroke="#1864ab" stroke-width="2"/>
      <path d="M37 22 L63 22 L70 36 L70 82 C70 86 66 89 62 89 L38 89 C34 89 30 86 30 82 L30 36 Z" fill="#74c0fc" stroke="#1864ab" stroke-width="2.5"/>
      <rect x="32" y="44" width="36" height="22" fill="#e7f5ff" stroke="#1864ab" stroke-width="1.5"/>
      ${kawaiiFace(50, 54, 0.68)}`),
    thing_box: () => cardWrap('#fff4e6', `
      <rect x="18" y="34" width="64" height="52" rx="6" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      <rect x="14" y="24" width="72" height="14" rx="4" fill="#ffd8a8" stroke="#d9480f" stroke-width="2.5"/>
      ${kawaiiFace(50, 58, 0.78)}`),

    // Prepositions (Unit 5)
    prep_on: () => cardWrap('#fff9db', `
      <rect x="14" y="54" width="72" height="10" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <rect x="20" y="64" width="8" height="26" fill="#b45309"/><rect x="72" y="64" width="8" height="26" fill="#b45309"/>
      <rect x="34" y="42" width="32" height="10" rx="3" fill="#ffd43b" stroke="#3b2820" stroke-width="2"/>
      <polygon points="66,42 66,52 74,47" fill="#ffe8cc" stroke="#3b2820" stroke-width="2"/>`),
    prep_under: () => cardWrap('#e7f5ff', `
      <rect x="14" y="38" width="72" height="10" rx="3" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <rect x="20" y="48" width="8" height="36" fill="#b45309"/><rect x="72" y="48" width="8" height="36" fill="#b45309"/>
      <rect x="36" y="72" width="28" height="8" rx="3" fill="#339af0" stroke="#1864ab" stroke-width="2"/>
      <rect x="42" y="62" width="28" height="8" rx="3" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2"/>`),
    prep_in: () => cardWrap('#fff0f6', `
      <rect x="24" y="32" width="52" height="54" rx="14" fill="#f06595" stroke="#a61e4d" stroke-width="2.5"/>
      <rect x="34" y="16" width="32" height="24" rx="4" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>
      <rect x="32" y="48" width="36" height="28" rx="7" fill="#faa2c1" stroke="#a61e4d" stroke-width="2"/>`),

    // Size & Height (Unit 7)
    adj_tall: () => cardWrap('#e6fcf5', `<rect x="36" y="14" width="28" height="76" rx="10" fill="#20c997" stroke="#087f5b" stroke-width="2.5"/><circle cx="50" cy="24" r="13" fill="#ffe0bd" stroke="#3b2820" stroke-width="2"/>${kawaiiFace(50, 25, 0.55)}`),
    adj_short: () => cardWrap('#fff9db', `<rect x="36" y="50" width="28" height="40" rx="10" fill="#fab005" stroke="#e67700" stroke-width="2.5"/><circle cx="50" cy="52" r="13" fill="#ffe0bd" stroke="#3b2820" stroke-width="2"/>${kawaiiFace(50, 53, 0.55)}`),
    adj_big: () => cardWrap('#eef2ff', `<circle cx="50" cy="52" r="36" fill="#748ffc" stroke="#3b5bdb" stroke-width="3"/>${kawaiiFace(50, 52, 1.05)}`),
    adj_small: () => cardWrap('#fff0f6', `<circle cx="50" cy="58" r="17" fill="#ff8fab" stroke="#c9184a" stroke-width="2.5"/>${kawaiiFace(50, 58, 0.55)}`),

    // Zoo Animals & Parts (Units 8 & 9)
    anim_elephant: () => cardWrap('#edf2ff', `
      <ellipse cx="20" cy="50" rx="14" ry="22" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
      <ellipse cx="80" cy="50" rx="14" ry="22" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
      <circle cx="50" cy="48" r="24" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>
      <path d="M46 54 Q45 80 60 78 Q66 76 62 70 Q54 70 54 54 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.2"/>
      ${kawaiiFace(50, 44, 0.72)}`),
    anim_lion: () => cardWrap('#fff4e6', `
      <circle cx="50" cy="50" r="35" fill="#e8590c" stroke="#9c3608" stroke-width="2.5"/>
      <circle cx="28" cy="26" r="9" fill="#fcc419" stroke="#9c3608" stroke-width="2"/>
      <circle cx="72" cy="26" r="9" fill="#fcc419" stroke="#9c3608" stroke-width="2"/>
      <circle cx="50" cy="50" r="24" fill="#ffd43b" stroke="#9c3608" stroke-width="2"/>
      ${kawaiiFace(50, 50, 0.75)}`),
    anim_cow: () => cardWrap('#ebfbee', `
      <ellipse cx="22" cy="36" rx="10" ry="6" fill="#fff" stroke="#3b2820" stroke-width="2"/>
      <ellipse cx="78" cy="36" rx="10" ry="6" fill="#fff" stroke="#3b2820" stroke-width="2"/>
      <circle cx="50" cy="50" r="25" fill="#fff" stroke="#3b2820" stroke-width="2.5"/>
      <circle cx="36" cy="34" r="7" fill="#334155"/>
      <ellipse cx="50" cy="60" rx="18" ry="11" fill="#faa2c1" stroke="#3b2820" stroke-width="2"/>
      ${kawaiiFace(50, 44, 0.7)}`),
    anim_giraffe: () => cardWrap('#fff9db', `
      <line x1="40" y1="22" x2="36" y2="12" stroke="#78350f" stroke-width="3"/>
      <line x1="60" y1="22" x2="64" y2="12" stroke="#78350f" stroke-width="3"/>
      <rect x="37" y="56" width="26" height="34" rx="6" fill="#ffd43b" stroke="#b45309" stroke-width="2.5"/>
      <circle cx="46" cy="70" r="4" fill="#b45309"/><circle cx="56" cy="80" r="3.5" fill="#b45309"/>
      <ellipse cx="50" cy="40" rx="22" ry="20" fill="#ffd43b" stroke="#b45309" stroke-width="2.5"/>
      ${kawaiiFace(50, 40, 0.7)}`),
    anim_monkey: () => cardWrap('#fff4e6', `
      <circle cx="20" cy="48" r="10" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
      <circle cx="80" cy="48" r="10" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
      <circle cx="50" cy="50" r="25" fill="#92400e" stroke="#451a03" stroke-width="2.2"/>
      <ellipse cx="50" cy="58" rx="18" ry="13" fill="#fde68a"/>
      <circle cx="40" cy="42" r="9" fill="#fde68a"/><circle cx="60" cy="42" r="9" fill="#fde68a"/>
      ${kawaiiFace(50, 46, 0.7)}`),
    anim_cat: () => cardWrap('#fff4e6', `
      <polygon points="24,42 28,16 46,30" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      <polygon points="76,42 72,16 54,30" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      <ellipse cx="50" cy="56" rx="28" ry="24" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      ${kawaiiFace(50, 54, 0.78)}`),
    anim_mouse: () => cardWrap('#f1f5f9', `
      <circle cx="28" cy="34" r="13" fill="#cbd5e1" stroke="#475569" stroke-width="2.2"/>
      <circle cx="72" cy="34" r="13" fill="#cbd5e1" stroke="#475569" stroke-width="2.2"/>
      <ellipse cx="50" cy="58" rx="24" ry="20" fill="#cbd5e1" stroke="#475569" stroke-width="2.2"/>
      <circle cx="50" cy="60" r="3.5" fill="#ff6b6b"/>
      ${kawaiiFace(50, 52, 0.68)}`),
    part_ears: () => cardWrap('#edf2ff', `<ellipse cx="32" cy="50" rx="15" ry="26" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><ellipse cx="68" cy="50" rx="15" ry="26" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>`),
    part_legs: () => cardWrap('#fff4e6', `<rect x="24" y="22" width="12" height="58" rx="5" fill="#ffd43b" stroke="#b45309" stroke-width="2.2"/><rect x="44" y="22" width="12" height="58" rx="5" fill="#ffd43b" stroke="#b45309" stroke-width="2.2"/><rect x="64" y="22" width="12" height="58" rx="5" fill="#ffd43b" stroke="#b45309" stroke-width="2.2"/>`),

    // Food & Drinks (Unit 10)
    food_chicken: () => cardWrap('#fff4e6', `
      <g transform="rotate(-25 50 50)">
        <rect x="44" y="54" width="12" height="28" rx="5" fill="#fef3c7" stroke="#78350f" stroke-width="2.2"/>
        <ellipse cx="50" cy="38" rx="22" ry="24" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
      </g>${kawaiiFace(48, 42, 0.65)}`),
    food_rice: () => cardWrap('#e7f5ff', `
      <path d="M22 50 C22 28 78 28 78 50 Z" fill="#fff" stroke="#1864ab" stroke-width="2.5"/>
      <path d="M18 50 L82 50 C78 76 64 84 50 84 C36 84 22 76 18 50 Z" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>
      ${kawaiiFace(50, 64, 0.72)}`),
    food_milk: () => cardWrap('#e7f5ff', `
      <polygon points="28,32 50,16 72,32" fill="#4dabf7" stroke="#1864ab" stroke-width="2.2"/>
      <rect x="28" y="32" width="44" height="54" rx="5" fill="#bae6fd" stroke="#1864ab" stroke-width="2.5"/>
      <rect x="34" y="46" width="32" height="20" rx="3" fill="#fff" stroke="#1864ab" stroke-width="1.8"/>
      ${kawaiiFace(50, 56, 0.68)}`),
    food_fish: () => cardWrap('#e3fafc', `
      <polygon points="68,50 86,34 86,66" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
      <ellipse cx="45" cy="50" rx="28" ry="20" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
      ${kawaiiFace(34, 48, 0.6)}`),
    food_bread: () => cardWrap('#fff9db', `
      <path d="M22 38 C18 22 82 22 78 38 L74 78 L26 78 Z" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
      <path d="M28 42 C26 28 74 28 72 42 L69 72 L31 72 Z" fill="#fef3c7"/>
      ${kawaiiFace(50, 54, 0.7)}`),

    numberBadge: (num, bg = '#339af0') => cardWrap(bg, `
      <circle cx="50" cy="50" r="34" fill="#fff" opacity="0.25"/>
      <text x="50" y="64" text-anchor="middle" font-family="Fredoka, Comic Sans MS, sans-serif" font-size="42" font-weight="700" fill="#fff">${num}</text>
    `),
    colorBlob: (hex, stroke = 'rgba(0,0,0,0.2)') => cardWrap('#f8f9fa', `
      <circle cx="50" cy="50" r="32" fill="${hex}" stroke="${stroke}" stroke-width="3"/>
      ${kawaiiFace(50, 52, 0.78)}
    `),
  };

  function get(name, ...args) {
    if (icons[name]) return icons[name](...args);
    return icons.mochi_cat();
  }

  function getScene(key) {
    return icons[key] ? icons[key]() : icons.mochi_cat();
  }

  return { get, getScene };
})();
