import { MenuItem } from '../constants/menus';
import { Sport } from '../constants/sports';
import { RECIPES, Recipe } from '../constants/recipes';

export type { Recipe };
export type GeneratedRecipe = Recipe;

// Direct Unsplash CDN URLs (no redirects) — fixed per menu ID
const MENU_IMAGE_URLS: Record<string, string> = {
  // バスケットボール
  bk_001: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&auto=format', // Asian rice bowl
  bk_002: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop&auto=format', // rice
  bk_003: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&auto=format', // soup
  bk_004: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop&auto=format', // smoothie
  bk_005: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&auto=format', // grilled salmon
  bk_006: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&auto=format', // curry
  // バドミントン
  bd_001: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop&auto=format', // chicken bowl
  bd_002: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format', // tofu stir fry
  bd_003: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop&auto=format', // rice ball
  bd_004: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop&auto=format', // salmon bowl
  bd_005: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop&auto=format', // rice bowl
  bd_006: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=300&fit=crop&auto=format', // yogurt fruit
  // 野球
  bb_001: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&h=300&fit=crop&auto=format', // beef rice bowl
  bb_002: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400&h=300&fit=crop&auto=format', // fried rice
  bb_003: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&auto=format', // katsudon bowl
  bb_004: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop&auto=format', // grilled fish
  bb_005: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop&auto=format', // steak
  bb_006: 'https://images.unsplash.com/photo-1490523161701-9e32b8640f47?w=400&h=300&fit=crop&auto=format', // egg snack
  // サッカー
  sc_001: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop&auto=format', // bolognese pasta
  sc_002: 'https://images.unsplash.com/photo-1484723091739-30990046052a?w=400&h=300&fit=crop&auto=format', // banana pancakes
  sc_003: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c1?w=400&h=300&fit=crop&auto=format', // fried chicken
  sc_004: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&auto=format', // vegetable soup
  sc_005: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop&auto=format', // omurice
  sc_006: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop&auto=format', // ginger pork
  // テニス
  tn_001: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format', // grilled chicken salad
  tn_002: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400&h=300&fit=crop&auto=format', // acai bowl
  tn_003: 'https://images.unsplash.com/photo-1551183053-bf91798d792b?w=400&h=300&fit=crop&auto=format', // seafood pasta
  tn_004: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&auto=format', // bean soup
  tn_005: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop&auto=format', // yakitori bowl
  tn_006: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=300&fit=crop&auto=format', // toast
};

export function generateRecipe(
  menu: MenuItem,
  _sport: Sport
): Promise<GeneratedRecipe> {
  const recipe = RECIPES[menu.id];
  if (!recipe) {
    return Promise.reject(new Error(`レシピが見つかりません: ${menu.id}`));
  }
  return Promise.resolve(recipe);
}

export function getMenuImageUrl(menuId: string): string {
  return MENU_IMAGE_URLS[menuId] ?? '';
}

/** @deprecated Use getMenuImageUrl(menu.id) instead */
export function getImageUrl(keyword: string): string {
  if (keyword.startsWith('http')) return keyword;
  return '';
}
