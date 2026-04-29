export interface MealEntry {
  name: string;
  emoji: string;
  time: string;
  cal: number;
  tip: string;
  menuId?: string;
}

export interface DayPlan {
  day: string;
  theme: string;
  breakfast: MealEntry;
  dinner: MealEntry;
}

export const WEEKLY_PLAN: DayPlan[] = [
  {
    day: '月',
    theme: '週の始まり・エネルギー補給',
    breakfast: { name: 'バナナヨーグルト＋全粒粉トースト', emoji: '🍌', time: '5分', cal: 320, tip: 'バナナとヨーグルトで素早く栄養補給' },
    dinner:    { name: '鶏むね肉の親子丼', emoji: '🍚', time: '25分', cal: 620, tip: '高タンパクで筋肉修復に最適', menuId: 'bk_001' },
  },
  {
    day: '火',
    theme: '練習日・スタミナ重視',
    breakfast: { name: '卵かけご飯＋わかめ味噌汁', emoji: '🥚', time: '5分', cal: 380, tip: '必須アミノ酸が揃う最強の朝食' },
    dinner:    { name: '豚の生姜焼き定食', emoji: '🥩', time: '20分', cal: 600, tip: 'ビタミンB1で疲労をしっかり回復', menuId: 'sc_006' },
  },
  {
    day: '水',
    theme: '中日・バランス補給',
    breakfast: { name: '鮭おにぎり2個＋牛乳', emoji: '🍙', time: '5分', cal: 340, tip: 'DHA＋カルシウムで脳と骨を強化' },
    dinner:    { name: '焼き魚定食（サバ）', emoji: '🐟', time: '20分', cal: 540, tip: '脳の判断力と集中力をアップ', menuId: 'bb_004' },
  },
  {
    day: '木',
    theme: '練習日・タンパク質重視',
    breakfast: { name: 'バナナパンケーキ', emoji: '🥞', time: '15分', cal: 360, tip: '消化が良くエネルギーに変わりやすい', menuId: 'sc_002' },
    dinner:    { name: '野菜たっぷり鶏そぼろご飯', emoji: '🍱', time: '25分', cal: 460, tip: 'ビタミン豊富で免疫力もアップ', menuId: 'bd_005' },
  },
  {
    day: '金',
    theme: '試合前日・炭水化物チャージ',
    breakfast: { name: 'はちみつナッツトースト＋牛乳', emoji: '🍞', time: '3分', cal: 280, tip: 'ナッツとはちみつで脳に素早くエネルギー', menuId: 'tn_006' },
    dinner:    { name: 'パスタ・ボロネーゼ', emoji: '🍝', time: '40分', cal: 680, tip: '試合前日のカーボローディングに最適', menuId: 'sc_001' },
  },
  {
    day: '土',
    theme: '試合当日・パフォーマンス全開',
    breakfast: { name: 'ゆで卵＋バナナ＋牛乳', emoji: '🥚', time: '12分', cal: 280, tip: '完全栄養食の組み合わせ・胃に優しい', menuId: 'bb_006' },
    dinner:    { name: 'チキンカレーライス', emoji: '🍛', time: '50分', cal: 680, tip: '翌日に向けてエネルギーをしっかり蓄える', menuId: 'bk_006' },
  },
  {
    day: '日',
    theme: '試合後・回復デー',
    breakfast: { name: 'フルーツヨーグルト', emoji: '🍓', time: '5分', cal: 220, tip: '腸活＋ビタミン補給で体を整える', menuId: 'bd_006' },
    dinner:    { name: '野菜たっぷりポトフ', emoji: '🍲', time: '45分', cal: 420, tip: '温かいスープで体を内側からリセット', menuId: 'sc_004' },
  },
];
