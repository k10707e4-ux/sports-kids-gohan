export interface Sport {
  id: string;
  name: string;
  emoji: string;
  imageUrl: string;
  colors: [string, string];
  description: string;
  nutritionFocus: string;
  keyNutrients: string[];
}

export const SPORTS: Sport[] = [
  {
    id: 'basketball',
    name: 'バスケットボール',
    emoji: '🏀',
    imageUrl: 'https://images.unsplash.com/photo-1546519638405-a9f1921ce3d3?w=300&h=200&fit=crop&auto=format&q=75',
    colors: ['#B8714F', '#D4956A'],
    description: '瞬発力と持久力を鍛える',
    nutritionFocus: '炭水化物・タンパク質重視',
    keyNutrients: ['炭水化物', 'タンパク質', 'カルシウム'],
  },
  {
    id: 'badminton',
    name: 'バドミントン',
    emoji: '🏸',
    imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=300&h=200&fit=crop&auto=format&q=75',
    colors: ['#4F8C6A', '#6AAB85'],
    description: '敏捷性と持久力を鍛える',
    nutritionFocus: '低脂質・高タンパク重視',
    keyNutrients: ['タンパク質', 'ビタミンB群', '鉄分'],
  },
  {
    id: 'baseball',
    name: '野球',
    emoji: '⚾',
    imageUrl: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?w=300&h=200&fit=crop&auto=format&q=75',
    colors: ['#2D6E7E', '#4A9B8A'],
    description: '筋力とスタミナを鍛える',
    nutritionFocus: '高タンパク・スタミナ重視',
    keyNutrients: ['タンパク質', '鉄分', '亜鉛'],
  },
  {
    id: 'soccer',
    name: 'サッカー',
    emoji: '⚽',
    imageUrl: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=300&h=200&fit=crop&auto=format&q=75',
    colors: ['#7A4A5A', '#A07080'],
    description: '持久力と回復力を高める',
    nutritionFocus: '炭水化物・回復栄養重視',
    keyNutrients: ['炭水化物', '鉄分', 'ビタミンC'],
  },
  {
    id: 'tennis',
    name: 'テニス',
    emoji: '🎾',
    imageUrl: 'https://images.unsplash.com/photo-1554068865-24ceec73d5b4?w=300&h=200&fit=crop&auto=format&q=75',
    colors: ['#8A7030', '#B09A50'],
    description: '俊敏性と集中力を高める',
    nutritionFocus: 'バランス栄養・集中力重視',
    keyNutrients: ['炭水化物', 'マグネシウム', 'ビタミンE'],
  },
];
