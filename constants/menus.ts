export interface MenuItem {
  id: string;
  sportId: string;
  name: string;
  timing: 'before_practice' | 'after_practice' | 'before_match' | 'after_match' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  imageKeyword: string;
  tags: string[];
  difficulty: '簡単' | '普通' | '少し難しい';
  shortDesc: string;
}

export const MENUS: MenuItem[] = [
  // ===== バスケットボール =====
  {
    id: 'bk_001', sportId: 'basketball', name: '鶏むね肉の親子丼',
    timing: 'after_practice', calories: 620, protein: 38, carbs: 78, fat: 12,
    imageKeyword: 'oyakodon,japanese,chicken,egg,rice,bowl', difficulty: '普通',
    tags: ['高タンパク', '筋肉回復', 'ご飯もの'],
    shortDesc: '運動後の筋肉修復に最適な高タンパク丼',
  },
  {
    id: 'bk_002', sportId: 'basketball', name: 'おにぎり盛り合わせ',
    timing: 'before_practice', calories: 380, protein: 14, carbs: 72, fat: 5,
    imageKeyword: 'onigiri,japanese,rice,ball', difficulty: '簡単',
    tags: ['エネルギー補給', '携帯食', '試合前OK'],
    shortDesc: 'すぐエネルギーになる炭水化物チャージ',
  },
  {
    id: 'bk_003', sportId: 'basketball', name: '豚汁定食',
    timing: 'after_practice', calories: 540, protein: 28, carbs: 65, fat: 16,
    imageKeyword: 'japanese,miso,soup,pork,vegetables', difficulty: '普通',
    tags: ['スタミナ', '疲労回復', '定食'],
    shortDesc: '豚肉のビタミンB1で疲労をすっきり回復',
  },
  {
    id: 'bk_004', sportId: 'basketball', name: 'バナナプロテインスムージー',
    timing: 'snack', calories: 280, protein: 22, carbs: 38, fat: 4,
    imageKeyword: 'banana,smoothie,protein,drink,healthy', difficulty: '簡単',
    tags: ['補食', 'プロテイン', '手軽'],
    shortDesc: 'バナナとタンパク質で素早くエネルギー補給',
  },
  {
    id: 'bk_005', sportId: 'basketball', name: '鮭の塩焼き定食',
    timing: 'after_practice', calories: 580, protein: 42, carbs: 68, fat: 14,
    imageKeyword: 'grilled,salmon,japanese,fish,meal', difficulty: '普通',
    tags: ['DHA', '筋肉修復', '和食'],
    shortDesc: 'DHAたっぷりの鮭で脳と筋肉をサポート',
  },
  {
    id: 'bk_006', sportId: 'basketball', name: 'チキンカレーライス',
    timing: 'before_match', calories: 680, protein: 34, carbs: 88, fat: 18,
    imageKeyword: 'japanese,curry,rice,chicken,homemade', difficulty: '少し難しい',
    tags: ['試合前', 'エネルギー', 'スタミナ'],
    shortDesc: '試合前の炭水化物ローディングに最適',
  },

  // ===== バドミントン =====
  {
    id: 'bd_001', sportId: 'badminton', name: '蒸し鶏とアボカドのサラダ丼',
    timing: 'after_practice', calories: 480, protein: 36, carbs: 52, fat: 15,
    imageKeyword: 'chicken,avocado,salad,bowl,healthy', difficulty: '簡単',
    tags: ['低脂質', '高タンパク', '疲労回復'],
    shortDesc: '良質な脂質とタンパク質で素早くリカバリー',
  },
  {
    id: 'bd_002', sportId: 'badminton', name: '豆腐チャンプルー',
    timing: 'after_practice', calories: 420, protein: 28, carbs: 38, fat: 18,
    imageKeyword: 'tofu,stir,fry,japanese,vegetables', difficulty: '普通',
    tags: ['植物性タンパク', 'カルシウム', '軽め'],
    shortDesc: '豆腐と野菜でバランスよく栄養補給',
  },
  {
    id: 'bd_003', sportId: 'badminton', name: '玄米おにぎり + 味噌汁',
    timing: 'before_practice', calories: 320, protein: 10, carbs: 62, fat: 4,
    imageKeyword: 'rice,ball,miso,soup,japanese', difficulty: '簡単',
    tags: ['持続エネルギー', '腹持ち', '練習前'],
    shortDesc: '玄米の持続エネルギーで長い練習もOK',
  },
  {
    id: 'bd_004', sportId: 'badminton', name: 'サーモン丼',
    timing: 'after_practice', calories: 520, protein: 40, carbs: 62, fat: 12,
    imageKeyword: 'salmon,sashimi,rice,bowl,japanese', difficulty: '簡単',
    tags: ['オメガ3', '脳活性', 'スタミナ'],
    shortDesc: 'オメガ3脂肪酸で集中力と反応速度アップ',
  },
  {
    id: 'bd_005', sportId: 'badminton', name: '野菜たっぷり鶏そぼろご飯',
    timing: 'after_practice', calories: 460, protein: 30, carbs: 58, fat: 10,
    imageKeyword: 'japanese,chicken,soboro,rice,vegetables', difficulty: '普通',
    tags: ['ビタミン豊富', '色鮮やか', '体づくり'],
    shortDesc: '彩り野菜でビタミンをしっかり補給',
  },
  {
    id: 'bd_006', sportId: 'badminton', name: 'フルーツヨーグルト',
    timing: 'snack', calories: 220, protein: 14, carbs: 34, fat: 3,
    imageKeyword: 'yogurt,fruit,berries,granola,healthy', difficulty: '簡単',
    tags: ['補食', 'カルシウム', '整腸作用'],
    shortDesc: '骨の強化と腸内環境を整える補食',
  },

  // ===== 野球 =====
  {
    id: 'bb_001', sportId: 'baseball', name: 'ガッツリ牛丼',
    timing: 'after_practice', calories: 720, protein: 42, carbs: 82, fat: 22,
    imageKeyword: 'gyudon,beef,rice,bowl,japanese', difficulty: '普通',
    tags: ['高タンパク', 'スタミナ', '筋肉増強'],
    shortDesc: '牛肉の鉄分とタンパクで強い体をつくる',
  },
  {
    id: 'bb_002', sportId: 'baseball', name: 'ツナたまごチャーハン',
    timing: 'after_practice', calories: 580, protein: 32, carbs: 72, fat: 16,
    imageKeyword: 'fried,rice,egg,tuna,japanese', difficulty: '普通',
    tags: ['タンパク質', '炭水化物', '手軽'],
    shortDesc: 'ツナと卵で手軽にタンパク質チャージ',
  },
  {
    id: 'bb_003', sportId: 'baseball', name: 'かつ丼',
    timing: 'before_match', calories: 760, protein: 38, carbs: 88, fat: 28,
    imageKeyword: 'katsudon,pork,cutlet,rice,japanese,egg', difficulty: '少し難しい',
    tags: ['試合前', '縁起物', 'スタミナ'],
    shortDesc: '試合前の縁起とスタミナを一緒にGET',
  },
  {
    id: 'bb_004', sportId: 'baseball', name: '焼き魚定食',
    timing: 'after_practice', calories: 540, protein: 44, carbs: 62, fat: 14,
    imageKeyword: 'grilled,mackerel,fish,japanese,set,meal', difficulty: '普通',
    tags: ['DHAたっぷり', 'カルシウム', '和食定食'],
    shortDesc: '魚のDHAで脳と筋肉を同時に強化',
  },
  {
    id: 'bb_005', sportId: 'baseball', name: 'ステーキ丼',
    timing: 'after_practice', calories: 820, protein: 52, carbs: 76, fat: 30,
    imageKeyword: 'steak,beef,rice,bowl,japanese', difficulty: '少し難しい',
    tags: ['高タンパク', '鉄分豊富', 'パワー系'],
    shortDesc: '赤身肉の鉄分で持久力と体力を底上げ',
  },
  {
    id: 'bb_006', sportId: 'baseball', name: 'ゆで卵 + バナナ',
    timing: 'snack', calories: 200, protein: 16, carbs: 24, fat: 8,
    imageKeyword: 'boiled,egg,banana,milk,snack', difficulty: '簡単',
    tags: ['補食', '手軽', '必須アミノ酸'],
    shortDesc: 'シンプルで最強の筋肉サポート補食',
  },

  // ===== サッカー =====
  {
    id: 'sc_001', sportId: 'soccer', name: 'パスタ・ボロネーゼ',
    timing: 'before_match', calories: 680, protein: 34, carbs: 92, fat: 16,
    imageKeyword: 'bolognese,pasta,spaghetti,meat,sauce', difficulty: '普通',
    tags: ['試合前', '炭水化物ローディング', 'スタミナ'],
    shortDesc: '試合前日の夕食に最適な炭水化物チャージ',
  },
  {
    id: 'sc_002', sportId: 'soccer', name: 'バナナパンケーキ',
    timing: 'before_practice', calories: 360, protein: 12, carbs: 66, fat: 8,
    imageKeyword: 'banana,pancake,breakfast,fluffy', difficulty: '普通',
    tags: ['朝食', 'エネルギー補給', '消化良好'],
    shortDesc: '消化が良くすぐエネルギーになる朝食',
  },
  {
    id: 'sc_003', sportId: 'soccer', name: '鶏の唐揚げ定食',
    timing: 'after_practice', calories: 640, protein: 44, carbs: 68, fat: 20,
    imageKeyword: 'karaage,fried,chicken,japanese,rice', difficulty: '少し難しい',
    tags: ['タンパク質', '疲労回復', '人気メニュー'],
    shortDesc: '子どもに大人気！タンパク質たっぷりの唐揚げ',
  },
  {
    id: 'sc_004', sportId: 'soccer', name: '野菜たっぷりポトフ',
    timing: 'after_match', calories: 420, protein: 26, carbs: 48, fat: 12,
    imageKeyword: 'vegetable,stew,soup,sausage,warm', difficulty: '普通',
    tags: ['試合後', 'ビタミン補給', '体温回復'],
    shortDesc: '試合後の体を温め栄養を素早く吸収',
  },
  {
    id: 'sc_005', sportId: 'soccer', name: 'チキンオムライス',
    timing: 'after_practice', calories: 560, protein: 30, carbs: 72, fat: 18,
    imageKeyword: 'omurice,omelet,rice,japanese,ketchup', difficulty: '普通',
    tags: ['子どもに人気', 'バランス食', '卵料理'],
    shortDesc: '卵と鶏肉で必須アミノ酸をフルカバー',
  },
  {
    id: 'sc_006', sportId: 'soccer', name: '豚の生姜焼き定食',
    timing: 'after_practice', calories: 600, protein: 38, carbs: 70, fat: 18,
    imageKeyword: 'ginger,pork,japanese,shogayaki,rice', difficulty: '普通',
    tags: ['ビタミンB1', '疲労回復', 'スタミナ'],
    shortDesc: '豚肉と生姜でスタミナ回復と免疫アップ',
  },

  // ===== テニス =====
  {
    id: 'tn_001', sportId: 'tennis', name: 'グリルチキンサラダ',
    timing: 'after_practice', calories: 380, protein: 40, carbs: 22, fat: 14,
    imageKeyword: 'grilled,chicken,salad,healthy,vegetables', difficulty: '簡単',
    tags: ['低カロリー', '高タンパク', '体重管理'],
    shortDesc: '体重管理しながらしっかりタンパク補給',
  },
  {
    id: 'tn_002', sportId: 'tennis', name: 'アサイーボウル',
    timing: 'snack', calories: 320, protein: 8, carbs: 54, fat: 10,
    imageKeyword: 'acai,bowl,smoothie,fruits,granola', difficulty: '簡単',
    tags: ['抗酸化', '回復', 'おしゃれ'],
    shortDesc: 'アントシアニンで筋肉の炎症を抑制',
  },
  {
    id: 'tn_003', sportId: 'tennis', name: '魚介パスタ',
    timing: 'before_match', calories: 620, protein: 36, carbs: 84, fat: 14,
    imageKeyword: 'seafood,pasta,shrimp,spaghetti,tomato', difficulty: '少し難しい',
    tags: ['試合前', '集中力UP', 'オメガ3'],
    shortDesc: '魚介のDHAで試合中の集中力を最大化',
  },
  {
    id: 'tn_004', sportId: 'tennis', name: '豆のスープ',
    timing: 'after_practice', calories: 340, protein: 18, carbs: 48, fat: 6,
    imageKeyword: 'bean,soup,minestrone,vegetable,healthy', difficulty: '普通',
    tags: ['食物繊維', '植物性タンパク', '腸活'],
    shortDesc: '食物繊維で腸内環境を整え吸収力UP',
  },
  {
    id: 'tn_005', sportId: 'tennis', name: '焼き鳥丼',
    timing: 'after_practice', calories: 520, protein: 38, carbs: 66, fat: 12,
    imageKeyword: 'yakitori,chicken,teriyaki,skewer,japanese', difficulty: '普通',
    tags: ['タンパク質', '疲労回復', '和食'],
    shortDesc: '鶏肉のタンパクと炭水化物でバランス回復',
  },
  {
    id: 'tn_006', sportId: 'tennis', name: 'ナッツ + はちみつトースト',
    timing: 'snack', calories: 280, protein: 8, carbs: 36, fat: 12,
    imageKeyword: 'toast,honey,nuts,almond,butter,breakfast', difficulty: '簡単',
    tags: ['補食', '集中力', 'ビタミンE'],
    shortDesc: 'ナッツとはちみつで脳に素早くエネルギー',
  },
];
