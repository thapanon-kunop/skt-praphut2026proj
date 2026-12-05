/* ---------------------------------------------------------
 * A. EDITORIAL SCROLL REVEAL & ACCORDION INTERACTIONS
 * --------------------------------------------------------- */
const revealEls = document.querySelectorAll<HTMLElement>('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

document.querySelectorAll<HTMLButtonElement>('.accordion-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.accordion-item');
    if (!item) return;
    const isOpen = item.getAttribute('data-open') === 'true';
    item.setAttribute('data-open', String(!isOpen));
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
});

/* ---------------------------------------------------------
 * B. GAME DATA: 32 PRE-GENERATED MONK PROFILE CARDS
 * --------------------------------------------------------- */
type Pillar = 'date' | 'arrival' | 'attainment' | 'ordination';

interface TrapTrait {
  text: string;
  reason: string;
}

interface MonkProfile {
  name: string;
  origin: string;
}

interface MonkCard {
  id: string;
  code: string;
  name: string;
  origin: string;
  avatarIndex: number;
  date: string;
  arrival: string;
  attainment: string;
  ordination: string;
  isValid: boolean;
  violatedPillars: Pillar[];
  reason: string;
}

const CORRECT_TRAITS: Record<Pillar, string[]> = {
  date: [
    'วันเพ็ญขึ้น 15 ค่ำ เดือน 3 (ดวงจันทร์เสวยมาฆฤกษ์)',
    'วันขึ้น 15 ค่ำ เดือน 3 เพ็ญมาฆฤกษ์',
    'วันเพ็ญเดือน 3 ขึ้น 15 ค่ำ เสวยมาฆฤกษ์'
  ],
  arrival: [
    'มาประชุมพร้อมกันโดยมิได้นัดหมาย',
    'เดินทางมาเฝ้าโดยมิได้นัดหมายล่วงหน้า',
    'มาพร้อมกัน ณ วัดเวฬุวันโดยมิได้นัดแนะ'
  ],
  attainment: [
    'เป็นพระอรหันต์ (ผู้ได้อภิญญา 6)',
    'พระอรหันต์ขีณาสพ ผู้ทรงอภิญญา 6',
    'สำเร็จเป็นพระอรหันต์ อภิญญา 6'
  ],
  ordination: [
    'เอหิภิกขุอุปสัมปทา (พระพุทธเจ้าประทานบวชให้โดยตรง)',
    'เอหิภิกขุอุปสัมปทา โดยพระพุทธองค์',
    'อุปสมบทแบบเอหิภิกขุอุปสัมปทา'
  ]
};

const TRAP_TRAITS: Record<Pillar, TrapTrait[]> = {
  date: [
    { text: 'วันแรม 1 ค่ำ เดือน 3', reason: 'ผิด: เป็นวันแรม 1 ค่ำ ไม่ใช่วันเพ็ญขึ้น 15 ค่ำ เดือน 3' },
    { text: 'วันขึ้น 15 ค่ำ เดือน 6 (วันวิสาขบูชา)', reason: 'ผิด: วันขึ้น 15 ค่ำ เดือน 6 คือวันวิสาขบูชา ไม่ใช่วันมาฆบูชา' },
    { text: 'วันขึ้น 15 ค่ำ เดือน 8 (วันอาสาฬหบูชา)', reason: 'ผิด: วันขึ้น 15 ค่ำ เดือน 8 คือวันอาสาฬหบูชา ไม่ใช่เดือน 3' },
    { text: 'วันขึ้น 14 ค่ำ เดือน 3 (ก่อนวันเพ็ญ)', reason: 'ผิด: เป็นวันขึ้น 14 ค่ำ ยังไม่ถึงวันเพ็ญขึ้น 15 ค่ำ เดือน 3' },
    { text: 'วันแรม 8 ค่ำ เดือน 6 (วันอัฏฐมีบูชา)', reason: 'ผิด: เป็นวันอัฏฐมีบูชา ไม่ใช่วันเพ็ญขึ้น 15 ค่ำ เดือน 3' },
    { text: 'วันขึ้น 15 ค่ำ เดือน 11 (วันออกพรรษา)', reason: 'ผิด: เป็นวันออกพรรษา ไม่ใช่วันเพ็ญขึ้น 15 ค่ำ เดือน 3' }
  ],
  arrival: [
    { text: 'นัดหมายล่วงหน้าทางจดหมาย', reason: 'ผิด: มีการนัดหมายล่วงหน้า ไม่ใช่มาโดยมิได้นัดหมาย' },
    { text: 'พระสารีบุตรส่งสารเรียกประชุม', reason: 'ผิด: มีผู้ส่งสารเรียกประชุม ไม่ใช่มาโดยมิได้นัดหมาย' },
    { text: 'ได้รับสารแจ้งเตือนนัดรวมพลล่วงหน้า', reason: 'ผิด: ได้รับสารแจ้งเตือนล่วงหน้า ผิดเงื่อนไขการมาโดยมิได้นัดหมาย' },
    { text: 'นัดแนะกับสหธรรมิกล่วงหน้า 7 วัน', reason: 'ผิด: นัดแนะกันมาก่อน ไม่ใช่มาประชุมพร้อมกันโดยมิได้นัดหมาย' },
    { text: 'เดินทางมาตามหมายเรียกจากวัดเวฬุวัน', reason: 'ผิด: มาตามหมายเรียก ไม่ใช่มาโดยมิได้นัดหมาย' }
  ],
  attainment: [
    { text: 'พระโสดาบัน (ผู้เข้าถึงกระแสธรรม)', reason: 'ผิด: เป็นพระโสดาบัน ไม่ใช่พระอรหันต์' },
    { text: 'พระสกทาคามี', reason: 'ผิด: เป็นพระสกทาคามี ไม่ใช่พระอรหันต์' },
    { text: 'พระอนาคามี', reason: 'ผิด: เป็นพระอนาคามี ยังไม่บรรลุพระอรหันต์' },
    { text: 'ภิกษุผู้กำลังฝึกสติและสมาธิ', reason: 'ผิด: เป็นภิกษุผู้กำลังฝึกสติ ไม่ใช่พระอรหันต์' },
    { text: 'พระเสขบุคคลผู้ยังไม่สิ้นกิเลสอาสวะ', reason: 'ผิด: ยังไม่สิ้นอาสวะ ไม่ใช่พระอรหันต์ผู้ได้อภิญญา 6' }
  ],
  ordination: [
    { text: 'ญัตติจตุตถกรรมวาจา (สงฆ์บวชให้)', reason: 'ผิด: เป็นญัตติจตุตถกรรมวาจา ไม่ใช่เอหิภิกขุอุปสัมปทา' },
    { text: 'ติสรณคมนูปสัมปทา (รับไตรสรณคมน์)', reason: 'ผิด: เป็นติสรณคมนูปสัมปทา ไม่ใช่เอหิภิกขุอุปสัมปทา' },
    { text: 'อุปสมบทโดยพระอุปัชฌาย์ประจำแคว้น', reason: 'ผิด: พระอุปัชฌาย์บวชให้ ไม่ใช่เอหิภิกขุอุปสัมปทาโดยพระพุทธเจ้า' },
    { text: 'บรรพชาเป็นสามเณรผู้ทรงศีล 10', reason: 'ผิด: เป็นสามเณร ไม่ใช่พระภิกษุเอหิภิกขุอุปสัมปทา' }
  ]
};

const MONK_PROFILES: MonkProfile[] = [
  { name: 'พระอุรุเวลกัสสปะ', origin: 'จากตำบลอุรุเวลา แคว้นมคธ' },
  { name: 'พระนทีกัสสปะ', origin: 'จากคุ้งแม่น้ำเนรัญชรา' },
  { name: 'พระคยากัสสปะ', origin: 'จากตำบลคยาสีสะ' },
  { name: 'พระยสเถระ', origin: 'จากเมืองพาราณสี' },
  { name: 'พระวิมลเถระ', origin: 'จากแคว้นกาสี' },
  { name: 'พระสุพาหุเถระ', origin: 'จากเมืองพาราณสี' },
  { name: 'พระปุณณชิเถระ', origin: 'จากแคว้นมคธ' },
  { name: 'พระควัมปติเถระ', origin: 'จากป่าอิสิปตนมฤคทายวัน' },
  { name: 'พระสารีบุตร (ศิษย์สายตรง)', origin: 'จากหมู่บ้านนาลันทะ' },
  { name: 'พระมหาโมคคัลลานะ (ศิษย์สายตรง)', origin: 'จากหมู่บ้านโกลิตคาม' },
  { name: 'พระอัญญาโกณฑัญญะ', origin: 'จากพราหมณคาม แคว้นกบิลพัสดุ์' },
  { name: 'พระวัปปเถระ', origin: 'จากกรุงราชคฤห์' },
  { name: 'พระภัททิยเถระ', origin: 'จากแคว้นมคธ' },
  { name: 'พระมหานามเถระ', origin: 'จากป่าไผ่ชานเมืองราชคฤห์' },
  { name: 'พระอัสสชิเถระ', origin: 'จากกรุงราชคฤห์' },
  { name: 'พระภัททวัคคีย์รูปที่ 1', origin: 'จากไร่ฝ้าย แคว้นโกศล' },
  { name: 'พระภัททวัคคีย์รูปที่ 9', origin: 'จากชายแดนแคว้นมคธ' },
  { name: 'พระภัททวัคคีย์รูปที่ 18', origin: 'จากเส้นทางสู่กรุงราชคฤห์' },
  { name: 'พระชฎิลเก่าแห่งอุรุเวลา', origin: 'จากลุ่มน้ำเนรัญชรา' },
  { name: 'พระชฎิลเก่าแห่งคยาสีสะ', origin: 'จากเนินเขาคยาสีสะ' },
  { name: 'พระปริพาชกเก่าสายสญชัย', origin: 'จากชานกรุงราชคฤห์' },
  { name: 'พระธัมมทินนเถระ', origin: 'จากแคว้นมคธตอนเหนือ' },
  { name: 'พระโสภิตเถระ', origin: 'จากกรุงสาวัตถี' },
  { name: 'พระสุภูติเถระ', origin: 'จากแคว้นโกศล' },
  { name: 'พระเรวตเถระ', origin: 'จากป่าสะแก แคว้นมคธ' },
  { name: 'พระปิลินทวัจฉะ', origin: 'จากกรุงราชคฤห์' },
  { name: 'พระพากุลเถระ', origin: 'จากเมืองโกสัมพี' },
  { name: 'พระกังขาเรวตะ', origin: 'จากแคว้นอังคะ' },
  { name: 'พระสีวลีเถระ', origin: 'จากแคว้นโกลิยะ' },
  { name: 'พระราธเถระ', origin: 'จากกรุงราชคฤห์' },
  { name: 'พระวังคีสะ', origin: 'จากเมืองอาฬวี' },
  { name: 'พระอุปเสนเถระ', origin: 'จากถ้ำสัปปโสณฑิกะ' }
];

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildDeck(): MonkCard[] {
  const cards: MonkCard[] = [];
  const trapOrder: Pillar[][] = [
    ['date'], ['arrival'], ['attainment'], ['ordination'],
    ['date'], ['arrival'], ['attainment'], ['ordination'],
    ['date'], ['arrival'], ['attainment'], ['ordination'],
    ['date'], ['arrival'], ['attainment'], ['ordination'],
    ['date', 'ordination'], ['arrival', 'attainment']
  ];

  const shuffledProfiles = [...MONK_PROFILES].sort(() => Math.random() - 0.5);

  shuffledProfiles.forEach((profile, idx) => {
    const isValid = idx < 14;
    const id = 'MK-' + String(idx + 1).padStart(2, '0');
    const card: MonkCard = {
      id,
      code: id,
      name: profile.name,
      origin: profile.origin,
      avatarIndex: MONK_PROFILES.indexOf(profile),
      date: pickRandom(CORRECT_TRAITS.date),
      arrival: pickRandom(CORRECT_TRAITS.arrival),
      attainment: pickRandom(CORRECT_TRAITS.attainment),
      ordination: pickRandom(CORRECT_TRAITS.ordination),
      isValid,
      violatedPillars: [],
      reason: 'ครบองค์ 4 แห่งจาตุรงคสันนิบาตแล้ว ต้องนิมนต์เข้าประชุม'
    };

    if (!isValid) {
      const traps = trapOrder[(idx - 14) % trapOrder.length];
      const reasons: string[] = [];
      traps.forEach((pillar) => {
        const trap = pickRandom(TRAP_TRAITS[pillar]);
        card[pillar] = trap.text;
        card.violatedPillars.push(pillar);
        reasons.push(trap.reason);
      });
      card.reason = reasons[0];
    }
    cards.push(card);
  });

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  cards.forEach((c, i) => {
    c.code = 'MK-' + String(i + 1).padStart(2, '0');
  });
  return cards;
}

/* ---------------------------------------------------------
 * C. 2D FLAT SVG MONK AVATAR GENERATOR
 * --------------------------------------------------------- */
interface AvatarHeadSpec {
  rx: number;
  ry: number;
}

const AVATAR_PARTS: {
  skin: string[];
  skinShade: string[];
  robe: string[];
  robeDark: string[];
  bg: string[];
  head: AvatarHeadSpec[];
} = {
  skin: ['#F3D2B3', '#E6B98F', '#D19A6A', '#B07A4F', '#8A5A3B'],
  skinShade: ['#E2BB98', '#D2A276', '#BB8355', '#97643D', '#71472D'],
  robe: ['#C59B27', '#B45309', '#A67E19', '#9A3412'],
  robeDark: ['#967218', '#8C4006', '#7A5B10', '#7C2D12'],
  bg: ['#F7F1DF', '#EFECE6', '#E6F4EA', '#F5F5F4', '#F3EFE6', '#EDE9DF'],
  head: [
    { rx: 13, ry: 14 },
    { rx: 12, ry: 15.5 },
    { rx: 14.5, ry: 13.5 }
  ]
};

function monkAvatarSVG(i: number): string {
  const ink = '#1A1A1A';
  const s = i % 5;
  const r = i % 4;
  const eyes = i % 3;
  const age = Math.floor(i / 3) % 3;
  const head = AVATAR_PARTS.head[Math.floor(i / 5) % 3];
  const bareShoulder = Math.floor(i / 2) % 2 === 0;
  const smile = Math.floor(i / 4) % 2 === 0;
  const bg = AVATAR_PARTS.bg[(i * 7) % AVATAR_PARTS.bg.length];
  const skin = AVATAR_PARTS.skin[s];
  const shade = AVATAR_PARTS.skinShade[s];
  const robe = AVATAR_PARTS.robe[r];
  const robeDark = AVATAR_PARTS.robeDark[r];

  const cx = 32;
  const cy = 26;
  const eyeY = cy + 1;
  const browColor = age === 2 ? '#FBFBFA' : ink;

  let body = `<path d="M6 66 C6 50 18 43 32 43 C46 43 58 50 58 66 Z" fill="${skin}" stroke="${ink}" stroke-width="2.2"/>`;
  if (bareShoulder) {
    body += `<path d="M6 66 C6 50 18 43 30 43 L36 46 L52 66 Z" fill="${robe}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
    body += `<path d="M22 50 L38 66" stroke="${robeDark}" stroke-width="1.8"/>`;
  } else {
    body += `<path d="M6 66 C6 50 18 43 32 43 C46 43 58 50 58 66 Z" fill="${robe}" stroke="${ink}" stroke-width="2.2"/>`;
    body += `<path d="M24 44 L32 54 L40 44" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>`;
    body += `<path d="M18 52 L22 66 M46 52 L42 66" stroke="${robeDark}" stroke-width="1.8"/>`;
  }

  const neck = `<rect x="28" y="36" width="8" height="8" fill="${skin}" stroke="${ink}" stroke-width="2"/>`;
  const earX = head.rx + 1;
  const ears =
    `<ellipse cx="${cx - earX}" cy="${cy + 2}" rx="3" ry="4.5" fill="${skin}" stroke="${ink}" stroke-width="2"/>` +
    `<ellipse cx="${cx + earX}" cy="${cy + 2}" rx="3" ry="4.5" fill="${skin}" stroke="${ink}" stroke-width="2"/>`;
  const headShape =
    `<ellipse cx="${cx}" cy="${cy}" rx="${head.rx}" ry="${head.ry}" fill="${skin}" stroke="${ink}" stroke-width="2.2"/>` +
    `<path d="M${cx - head.rx + 2} ${cy - 4} Q${cx} ${cy - head.ry - 4} ${cx + head.rx - 2} ${cy - 4} Q${cx} ${cy - head.ry + 3} ${cx - head.rx + 2} ${cy - 4} Z" fill="${shade}" opacity="0.65"/>`;

  const browW = age === 2 ? 2.8 : 1.7;
  const brows =
    `<path d="M${cx - 9} ${eyeY - 5} q3 -2 6 0" fill="none" stroke="${browColor}" stroke-width="${browW}" stroke-linecap="round"/>` +
    `<path d="M${cx + 3} ${eyeY - 5} q3 -2 6 0" fill="none" stroke="${browColor}" stroke-width="${browW}" stroke-linecap="round"/>` +
    (age === 2 ? `<path d="M${cx - 9} ${eyeY - 5} q3 -2 6 0 M${cx + 3} ${eyeY - 5} q3 -2 6 0" fill="none" stroke="${ink}" stroke-width="0.8"/>` : '');

  let eyesSvg = '';
  if (eyes === 0) {
    eyesSvg = `<path d="M${cx - 9} ${eyeY} q3 2.5 6 0 M${cx + 3} ${eyeY} q3 2.5 6 0" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`;
  } else if (eyes === 1) {
    eyesSvg = `<circle cx="${cx - 6}" cy="${eyeY}" r="1.9" fill="${ink}"/><circle cx="${cx + 6}" cy="${eyeY}" r="1.9" fill="${ink}"/>`;
  } else {
    eyesSvg = `<path d="M${cx - 9} ${eyeY} h6 M${cx + 3} ${eyeY} h6" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>` +
      `<circle cx="${cx - 6}" cy="${eyeY + 1.2}" r="1.2" fill="${ink}"/><circle cx="${cx + 6}" cy="${eyeY + 1.2}" r="1.2" fill="${ink}"/>`;
  }

  const nose = `<path d="M${cx} ${eyeY + 2} l-1.5 4.5 h3" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const mouth = smile
    ? `<path d="M${cx - 4} ${eyeY + 9} q4 3 8 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`
    : `<path d="M${cx - 3} ${eyeY + 10} h6" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`;

  let ageLines = '';
  if (age >= 1) {
    ageLines += `<path d="M${cx - 6} ${cy - 8} q6 -1.5 12 0" fill="none" stroke="${shade}" stroke-width="1.4" stroke-linecap="round"/>`;
  }
  if (age === 2) {
    ageLines += `<path d="M${cx - 7} ${cy - 11} q7 -1.5 14 0" fill="none" stroke="${shade}" stroke-width="1.4" stroke-linecap="round"/>` +
      `<path d="M${cx - 9} ${eyeY + 5} q1 3 2 5 M${cx + 9} ${eyeY + 5} q-1 3 -2 5" fill="none" stroke="${shade}" stroke-width="1.4" stroke-linecap="round"/>`;
  }

  return `<svg viewBox="0 0 64 64" class="w-full h-full block" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">` +
    `<rect width="64" height="64" fill="${bg}"/>` +
    body + neck + ears + headShape + ageLines + brows + eyesSvg + nose + mouth +
    `</svg>`;
}

/* ---------------------------------------------------------
 * D. FUNNY MONK DIALOGUES & WEB AUDIO SYNTHESIS
 * --------------------------------------------------------- */
const DECLINE_DIALOGUES: readonly string[] = [
  'เจริญพรโยม... เดี๋ยวไปร้องเรียนเพจดัง',
  'เช็กดีๆ อาตมามีใบเซอร์อรหันต์นะ!',
  'รู้งี้ไปวัดอื่นดีกว่า คิวยาวแถมการ์ดดุ',
  'เดี๋ยวจะแผ่เมตตาแบบ Passive-Aggressive ใส่โยม'
];

const ACCEPT_DIALOGUES: readonly string[] = [
  'สาธุโยม ตาแหลมคมแท้',
  'ทางไปบุฟเฟต์ เอ๊ย ที่นั่งโอวาทปาติโมกข์ไปทางไหนนะ?',
  'โยมรอรับพรเลย เลขท้ายงวดนี้มาแน่'
];

let lastAcceptQuoteIdx = -1;
let lastDeclineQuoteIdx = -1;
let dialogueTimerId: number | null = null;

function pickNonRepeating(arr: readonly string[], lastIdx: number): number {
  if (arr.length <= 1) return 0;
  let idx = Math.floor(Math.random() * arr.length);
  if (idx === lastIdx) idx = (idx + 1) % arr.length;
  return idx;
}

function showMonkDialogue(accepted: boolean, monkName: string): void {
  let quote = '';
  if (accepted) {
    lastAcceptQuoteIdx = pickNonRepeating(ACCEPT_DIALOGUES, lastAcceptQuoteIdx);
    quote = ACCEPT_DIALOGUES[lastAcceptQuoteIdx];
  } else {
    lastDeclineQuoteIdx = pickNonRepeating(DECLINE_DIALOGUES, lastDeclineQuoteIdx);
    quote = DECLINE_DIALOGUES[lastDeclineQuoteIdx];
  }

  if (dialogueTimerId !== null) window.clearTimeout(dialogueTimerId);
  el.dialogueSpeaker.textContent = monkName + ' กล่าวว่า:';
  el.dialogueQuote.textContent = '“' + quote + '”';
  el.dialogueBubble.className = 'dialogue-bubble ' + (accepted ? 'pos-right' : 'pos-left');
  void el.dialogueBubble.offsetWidth;
  el.dialogueBubble.classList.add('show');

  dialogueTimerId = window.setTimeout(() => {
    el.dialogueBubble.classList.remove('show');
  }, 1650);
}

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

type ToneType = 'accept' | 'decline' | 'comboBreak' | 'wrong' | 'end';

let soundEnabled = true;
let audioCtx: AudioContext | null = null;
let declineSfxToggle = 0;

function ensureAudio(): AudioContext | null {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playNoiseBurst(
  ctx: AudioContext,
  startTime: number,
  duration: number,
  freq: number,
  volume: number
): void {
  const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(freq, startTime);
  filter.Q.setValueAtTime(1.2, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(startTime);
}

function playWoodKnock(
  ctx: AudioContext,
  startTime: number,
  startFreq: number,
  endFreq: number,
  vol: number
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(startFreq, startTime);
  osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + 0.065);
  gain.gain.setValueAtTime(vol, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.08);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + 0.085);
}

function playTone(type: ToneType): void {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === 'accept') {
    const partials = [
      { freq: 1046.5, amp: 0.14, dur: 0.42 },
      { freq: 2888.0, amp: 0.06, dur: 0.28 },
      { freq: 1568.0, amp: 0.08, dur: 0.32 }
    ];
    partials.forEach((p, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now + idx * 0.015);
      gain.gain.setValueAtTime(p.amp, now + idx * 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.015);
      osc.stop(now + p.dur + 0.02);
    });
  } else if (type === 'decline') {
    declineSfxToggle = (declineSfxToggle + 1) % 2;
    if (declineSfxToggle === 1) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
      playNoiseBurst(ctx, now, 0.09, 850, 0.24);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1180, now);
      osc.frequency.exponentialRampToValueAtTime(290, now + 0.26);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.29);
    }
  } else if (type === 'comboBreak' || type === 'wrong') {
    playWoodKnock(ctx, now, 430, 230, 0.22);
    playWoodKnock(ctx, now + 0.09, 560, 290, 0.2);

    if (type === 'comboBreak') {
      [311.13, 332.5].forEach((f) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now + 0.16);
        osc.frequency.linearRampToValueAtTime(f * 0.88, now + 0.42);
        gain.gain.setValueAtTime(0.07, now + 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + 0.16);
        osc.stop(now + 0.45);
      });
    }
  } else if (type === 'end') {
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.09);
      gain.gain.setValueAtTime(0.13, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.36);
    });
  }
}

/* ---------------------------------------------------------
 * E. GAME STATE, DOM & CORE FLOW
 * --------------------------------------------------------- */
type ScreenName = 'start' | 'game' | 'results';
type GamePhase = 'start' | 'playing' | 'results';
type FeedbackKind = 'idle' | 'correct' | 'wrong';

interface GameState {
  phase: GamePhase;
  timeLeft: number;
  timerId: number | null;
  score: number;
  combo: number;
  maxCombo: number;
  screened: number;
  correctCount: number;
  deck: MonkCard[];
  cardIndex: number;
  isAnimating: boolean;
  missesByPillar: Record<Pillar, number>;
}

const ROUND_SECONDS = 60;
let state: GameState = {
  phase: 'start',
  timeLeft: ROUND_SECONDS,
  timerId: null,
  score: 0,
  combo: 0,
  maxCombo: 0,
  screened: 0,
  correctCount: 0,
  deck: [],
  cardIndex: 0,
  isAnimating: false,
  missesByPillar: { date: 0, arrival: 0, attainment: 0, ordination: 0 }
};

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) {
    throw new Error(`Missing required element #${id}`);
  }
  return node as T;
}

const screens: Record<ScreenName, HTMLElement> = {
  start: $('screen-start'),
  game: $('screen-game'),
  results: $('screen-results')
};

const el = {
  hudTimer: $('hud-timer'),
  hudTimerBox: $('hud-timer-box'),
  timerFill: $('timer-fill'),
  hudScore: $('hud-score'),
  hudCombo: $('hud-combo'),
  hudComboBadge: $('hud-combo-badge'),
  card: $('monk-card'),
  dialogueBubble: $('dialogue-bubble'),
  dialogueSpeaker: $('dialogue-speaker'),
  dialogueQuote: $('dialogue-quote'),
  stampAccept: $('stamp-accept'),
  stampDecline: $('stamp-decline'),
  cardName: $('card-name'),
  cardAvatar: $('card-avatar'),
  cardOrigin: $('card-origin'),
  cardCode: $('card-code'),
  traitDate: $('trait-date'),
  traitArrival: $('trait-arrival'),
  traitAttainment: $('trait-attainment'),
  traitOrdination: $('trait-ordination'),
  feedbackBar: $('feedback-bar'),
  feedbackText: $('feedback-text'),
  feedbackDelta: $('feedback-delta'),
  btnStart: $<HTMLButtonElement>('btn-start'),
  btnPlayAgain: $<HTMLButtonElement>('btn-play-again'),
  btnAccept: $<HTMLButtonElement>('btn-accept'),
  btnDecline: $<HTMLButtonElement>('btn-decline'),
  btnRules: $<HTMLButtonElement>('btn-rules'),
  btnCloseModal: $<HTMLButtonElement>('btn-close-modal'),
  rulesModal: $('rules-modal'),
  btnSound: $<HTMLButtonElement>('btn-sound'),
  iconSoundOn: $('icon-sound-on'),
  iconSoundOff: $('icon-sound-off'),
  resScore: $('res-score'),
  resTotal: $('res-total'),
  resAccuracy: $('res-accuracy'),
  resRank: $('res-rank'),
  resRankDesc: $('res-rank-desc'),
  resComboNote: $('res-combo-note'),
  missDate: $('miss-date'),
  missArrival: $('miss-arrival'),
  missAttainment: $('miss-attainment'),
  missOrdination: $('miss-ordination')
};

function showScreen(name: ScreenName): void {
  (Object.keys(screens) as ScreenName[]).forEach((k) => {
    screens[k].classList.toggle('active', k === name);
  });
  state.phase = name === 'game' ? 'playing' : name;
}

function startGame(): void {
  ensureAudio();
  if (state.timerId !== null) window.clearInterval(state.timerId);

  state = {
    phase: 'playing',
    timeLeft: ROUND_SECONDS,
    timerId: null,
    score: 0,
    combo: 0,
    maxCombo: 0,
    screened: 0,
    correctCount: 0,
    deck: buildDeck(),
    cardIndex: 0,
    isAnimating: false,
    missesByPillar: { date: 0, arrival: 0, attainment: 0, ordination: 0 }
  };

  showScreen('game');
  if (dialogueTimerId !== null) window.clearTimeout(dialogueTimerId);
  el.dialogueBubble.classList.remove('show');
  updateHud();
  setFeedback('idle', 'ตรวจสอบข้อมูลทั้ง 4 ข้อ แล้วปัดซ้ายหรือขวาเพื่อตัดสินใจ', '');
  renderCurrentCard();

  state.timerId = window.setInterval(() => {
    state.timeLeft -= 1;
    updateHud();
    if (state.timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame(): void {
  if (state.timerId !== null) window.clearInterval(state.timerId);
  state.timerId = null;
  playTone('end');

  const accuracy = state.screened > 0
    ? Math.round((state.correctCount / state.screened) * 100)
    : 0;

  el.resScore.textContent = String(state.score);
  el.resTotal.textContent = String(state.screened);
  el.resAccuracy.textContent = accuracy + '%';
  el.resComboNote.textContent = 'MAX COMBO: ' + state.maxCombo;

  let rank = 'สายลับต่างลัทธิ';
  let rankDesc = 'ปล่อยโยมข้างบ้านเข้าไปนั่งฟังธรรมเพียบ';

  if (accuracy === 100 && state.screened > 0 && state.maxCombo >= 5) {
    rank = 'พระอินทร์แปลงกายมาตรวจเอง';
    rankDesc = 'ตาสว่างจนกิเลสยังกลัว';
  } else if (accuracy >= 86) {
    rank = 'เครื่องสแกนกรรมเคลื่อนที่';
    rankDesc = 'เนียนแค่ไหนก็ไม่รอดสายตา';
  } else if (accuracy >= 61) {
    rank = 'ผู้ช่วยมัคนายกสายหยวน';
    rankDesc = 'ตรวจดีแต่โดนข้ออ้าง LINE กลุ่มหลอกไปหลายรูป';
  } else if (accuracy >= 31) {
    rank = 'รปภ. หลับใน';
    rankDesc = 'พระอัญญาโกณฑัญญะยังโดนโยมไล่ไปศาลาอื่น';
  }

  el.resRank.textContent = rank;
  el.resRankDesc.textContent = rankDesc;

  updateMissBadge(el.missDate, state.missesByPillar.date);
  updateMissBadge(el.missArrival, state.missesByPillar.arrival);
  updateMissBadge(el.missAttainment, state.missesByPillar.attainment);
  updateMissBadge(el.missOrdination, state.missesByPillar.ordination);

  showScreen('results');
}

function updateMissBadge(node: HTMLElement, count: number): void {
  if (count === 0) {
    node.textContent = 'แม่นยำ';
    node.className = 'font-mono text-[11px] font-semibold px-2 py-0.5 border border-emeraldGame bg-emeraldGame-soft text-emeraldGame shrink-0';
  } else {
    node.textContent = 'พลาด ' + count + ' ครั้ง';
    node.className = 'font-mono text-[11px] font-semibold px-2 py-0.5 border border-crimsonGame bg-crimsonGame-soft text-crimsonGame shrink-0';
  }
}

function updateHud(): void {
  el.hudTimer.textContent = String(Math.max(0, state.timeLeft)).padStart(2, '0');
  el.hudScore.textContent = String(state.score);
  el.hudCombo.textContent = String(state.combo);

  const pct = Math.max(0, (state.timeLeft / ROUND_SECONDS) * 100);
  el.timerFill.style.width = pct + '%';

  const isUrgent = state.timeLeft <= 10;
  el.hudTimerBox.classList.toggle('hud-timer-urgent', isUrgent);
  el.timerFill.classList.toggle('urgent', isUrgent);

  if (state.combo >= 3) {
    el.hudComboBadge.classList.remove('hidden');
    el.hudComboBadge.textContent = 'x' + state.combo;
  } else {
    el.hudComboBadge.classList.add('hidden');
  }
}

function getCurrentCard(): MonkCard {
  if (state.cardIndex >= state.deck.length) {
    const more = buildDeck();
    const offset = state.deck.length;
    more.forEach((c, i) => {
      c.code = 'MK-' + String(offset + i + 1).padStart(2, '0');
    });
    state.deck = state.deck.concat(more);
  }
  return state.deck[state.cardIndex];
}

function renderCurrentCard(): void {
  const card = getCurrentCard();
  el.card.classList.remove('snapping', 'exit-left', 'exit-right', 'shake-error');
  el.card.style.transform = 'translate(0px, 0px) rotate(0deg)';
  el.card.style.opacity = '1';
  el.stampAccept.style.opacity = '0';
  el.stampDecline.style.opacity = '0';

  el.cardAvatar.innerHTML = monkAvatarSVG(card.avatarIndex);
  el.cardAvatar.setAttribute('aria-label', 'ภาพ' + card.name);
  el.cardName.textContent = card.name;
  el.cardOrigin.textContent = card.origin;
  el.cardCode.textContent = card.code;
  el.traitDate.textContent = card.date;
  el.traitArrival.textContent = card.arrival;
  el.traitAttainment.textContent = card.attainment;
  el.traitOrdination.textContent = card.ordination;
}

function setFeedback(kind: FeedbackKind, message: string, delta: string): void {
  el.feedbackBar.className = 'feedback-bar ' + kind + ' border px-3.5 py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-xs sm:text-sm font-medium transition-colors';
  el.feedbackText.textContent = message;
  el.feedbackDelta.textContent = delta;
}

function handleDecision(accepted: boolean): void {
  if (state.phase !== 'playing' || state.isAnimating) return;
  state.isAnimating = true;

  const card = getCurrentCard();
  const isCorrect = accepted === card.isValid;
  state.screened += 1;

  showMonkDialogue(accepted, card.name);

  if (isCorrect) {
    state.score += 100;
    state.combo += 1;
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;
    state.correctCount += 1;
    playTone(accepted ? 'accept' : 'decline');

    const msg = accepted
      ? 'ถูกต้อง: ครบองค์ 4 แห่งจาตุรงคสันนิบาต นิมนต์เข้าประชุมแล้ว'
      : 'ถูกต้อง: คัดกรองออกเรียบร้อย (' + card.reason.replace(/^ผิด:\s*/, '') + ')';
    setFeedback('correct', msg, '+100');

    el.stampAccept.style.opacity = accepted ? '1' : '0';
    el.stampDecline.style.opacity = accepted ? '0' : '1';
    el.card.classList.add(accepted ? 'exit-right' : 'exit-left');

    updateHud();

    window.setTimeout(() => {
      if (state.phase !== 'playing') return;
      state.cardIndex += 1;
      renderCurrentCard();
      state.isAnimating = false;
    }, 230);
  } else {
    const hadCombo = state.combo >= 2;
    state.score -= 50;
    state.combo = 0;
    playTone(hadCombo ? 'comboBreak' : 'wrong');

    if (!card.isValid) {
      card.violatedPillars.forEach((p) => {
        state.missesByPillar[p] += 1;
      });
    }

    const wrongMsg = card.isValid ? 'ผิด: ' + card.reason : card.reason;
    setFeedback('wrong', wrongMsg, '-50');

    el.card.classList.remove('snapping', 'exit-left', 'exit-right');
    el.card.style.transform = 'translate(0px, 0px) rotate(0deg)';
    el.stampAccept.style.opacity = '0';
    el.stampDecline.style.opacity = '0';
    void el.card.offsetWidth;
    el.card.classList.add('shake-error');

    updateHud();

    window.setTimeout(() => {
      if (state.phase !== 'playing') return;
      el.card.classList.add(accepted ? 'exit-right' : 'exit-left');
      window.setTimeout(() => {
        if (state.phase !== 'playing') return;
        state.cardIndex += 1;
        renderCurrentCard();
        state.isAnimating = false;
      }, 210);
    }, 390);
  }
}

/* ---------------------------------------------------------
 * F. POINTER / TOUCH SWIPE GESTURES
 * --------------------------------------------------------- */
interface DragState {
  active: boolean;
  startX: number;
  startY: number;
  currentX: number;
  pointerId: number | null;
}

const drag: DragState = { active: false, startX: 0, startY: 0, currentX: 0, pointerId: null };
const SWIPE_THRESHOLD = 90;

el.card.addEventListener('pointerdown', (e: PointerEvent) => {
  if (state.phase !== 'playing' || state.isAnimating) return;
  drag.active = true;
  drag.startX = e.clientX;
  drag.startY = e.clientY;
  drag.currentX = 0;
  drag.pointerId = e.pointerId;
  el.card.classList.remove('snapping');
  el.card.setPointerCapture(e.pointerId);
});

el.card.addEventListener('pointermove', (e: PointerEvent) => {
  if (!drag.active || e.pointerId !== drag.pointerId) return;
  const dx = e.clientX - drag.startX;
  const dy = (e.clientY - drag.startY) * 0.22;
  drag.currentX = dx;

  const rotate = Math.max(-16, Math.min(16, dx * 0.055));
  el.card.style.transform = `translate(${dx}px, ${dy}px) rotate(${rotate}deg)`;

  const progress = Math.min(1, Math.abs(dx) / SWIPE_THRESHOLD);
  if (dx > 12) {
    el.stampAccept.style.opacity = String(progress);
    el.stampDecline.style.opacity = '0';
  } else if (dx < -12) {
    el.stampDecline.style.opacity = String(progress);
    el.stampAccept.style.opacity = '0';
  } else {
    el.stampAccept.style.opacity = '0';
    el.stampDecline.style.opacity = '0';
  }
});

function endDrag(e: PointerEvent): void {
  if (!drag.active || e.pointerId !== drag.pointerId) return;
  drag.active = false;
  try {
    el.card.releasePointerCapture(e.pointerId);
  } catch {
    // Ignore if pointer capture was already released
  }

  if (drag.currentX >= SWIPE_THRESHOLD) {
    handleDecision(true);
  } else if (drag.currentX <= -SWIPE_THRESHOLD) {
    handleDecision(false);
  } else {
    el.card.classList.add('snapping');
    el.card.style.transform = 'translate(0px, 0px) rotate(0deg)';
    el.stampAccept.style.opacity = '0';
    el.stampDecline.style.opacity = '0';
  }
}

el.card.addEventListener('pointerup', endDrag);
el.card.addEventListener('pointercancel', endDrag);

/* ---------------------------------------------------------
 * G. CONTROLS, MODAL & SCOPED KEYBOARD SHORTCUTS
 * --------------------------------------------------------- */
el.btnStart.addEventListener('click', startGame);
el.btnPlayAgain.addEventListener('click', startGame);
el.btnAccept.addEventListener('click', () => handleDecision(true));
el.btnDecline.addEventListener('click', () => handleDecision(false));

el.btnRules.addEventListener('click', () => el.rulesModal.classList.add('open'));
el.btnCloseModal.addEventListener('click', () => el.rulesModal.classList.remove('open'));
el.rulesModal.addEventListener('click', (e: MouseEvent) => {
  if (e.target === el.rulesModal) el.rulesModal.classList.remove('open');
});

el.btnSound.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  el.btnSound.setAttribute('aria-pressed', String(soundEnabled));
  el.iconSoundOn.classList.toggle('hidden', !soundEnabled);
  el.iconSoundOff.classList.toggle('hidden', soundEnabled);
});

function flashButton(btn: HTMLElement): void {
  btn.classList.add('pressed');
  window.setTimeout(() => btn.classList.remove('pressed'), 120);
}

document.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === 'Escape' && el.rulesModal.classList.contains('open')) {
    el.rulesModal.classList.remove('open');
    return;
  }
  if (el.rulesModal.classList.contains('open')) return;

  // Only bind game directional shortcuts when actively playing
  if (state.phase === 'playing') {
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      flashButton(el.btnAccept);
      handleDecision(true);
    } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      flashButton(el.btnDecline);
      handleDecision(false);
    }
  }
});
