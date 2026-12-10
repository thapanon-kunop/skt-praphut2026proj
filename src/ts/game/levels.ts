  import type { LevelDefinition, LevelId } from './types.ts';

export const LEVEL_IDS: readonly LevelId[] = [1, 2, 3, 4, 5, 6];

export const QUESTIONS_PER_LEVEL = 5;
export const POINTS_PER_CORRECT = 10;
export const COINS_PER_CORRECT = 2;
export const HINT_COST = 5;
export const SECONDS_PER_QUESTION = 25;
export const FULL_SCORE = QUESTIONS_PER_LEVEL * POINTS_PER_CORRECT;
export const PASS_SCORE = 30;
export const TOTAL_KEYS = LEVEL_IDS.length;
export const MAX_TOTAL_SCORE = TOTAL_KEYS * FULL_SCORE;

export const LEVELS: readonly LevelDefinition[] = [
  {
    id: 1,
    name: 'ป่าแห่งความรู้',
    landmark: 'forest',
    subtitle: 'ภารกิจที่ 01 · จุดเริ่มต้นแห่งการเดินทาง',
  },
  {
    id: 2,
    name: 'วิหารจาตุรงคสันนิบาต',
    landmark: 'temple',
    subtitle: 'ภารกิจที่ 02 · มหาวิหารกลางไพร',
  },
  {
    id: 3,
    name: 'ถ้ำโอวาทปาติโมกข์',
    landmark: 'cave',
    subtitle: 'ภารกิจที่ 03 · ศิลาจารึกแห่งแก่นธรรม',
  },
  {
    id: 4,
    name: 'หุบเขาแห่งธรรม',
    landmark: 'valley',
    subtitle: 'ภารกิจที่ 04 · ช่องเขาอันสงบนิ่ง',
  },
  {
    id: 5,
    name: 'ปราสาทแห่งปัญญา',
    landmark: 'castle',
    subtitle: 'ภารกิจที่ 05 · ป้อมปราการแห่งสติ',
  },
  {
    id: 6,
    name: 'วิหารขุมทรัพย์',
    landmark: 'sanctuary',
    subtitle: 'ภารกิจที่ 06 · ด่านสุดท้ายก่อนเปิดหีบสมบัติ',
  },
];

export function getLevelById(id: LevelId): LevelDefinition {
  const found = LEVELS.find((level) => level.id === id);
  if (!found) {
    throw new Error(`Unknown level id: ${String(id)}`);
  }
  return found;
}
