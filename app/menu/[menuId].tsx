import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { MENUS } from '../../constants/menus';
import { SPORTS } from '../../constants/sports';
import { TIMING_LABELS } from '../../constants/colors';
import { generateRecipe, getMenuImageUrl, GeneratedRecipe } from '../../services/recipeGenerator';

const C = {
  bg: '#FAF7F4', white: '#FFFFFF',
  text: '#2C2416', text2: '#6B5E54', muted: '#9A8A7A',
  border: '#EDE5DC',
};

export default function MenuDetailScreen() {
  const { menuId } = useLocalSearchParams<{ menuId: string }>();
  const navigation = useNavigation();

  const [recipe, setRecipe]         = useState<GeneratedRecipe | null>(null);
  const [loading, setLoading]       = useState(true);
  const [imageError, setImageError] = useState(false);

  const menu  = MENUS.find(m => m.id === menuId);
  const sport = menu ? SPORTS.find(s => s.id === menu.sportId) : null;

  useEffect(() => {
    if (menu) {
      navigation.setOptions({ title: menu.name });
      loadRecipe();
    }
  }, [menuId]);

  async function loadRecipe() {
    if (!menu || !sport) return;
    setLoading(true);
    const generated = await generateRecipe(menu, sport);
    setRecipe(generated);
    setLoading(false);
  }

  if (!menu || !sport) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>メニューが見つかりません</Text>
      </View>
    );
  }

  const timing    = TIMING_LABELS.find(t => t.key === menu.timing);
  const imageUri  = getMenuImageUrl(menu.id);
  const diffColor =
    menu.difficulty === '簡単'      ? '#3D8B5E' :
    menu.difficulty === '普通'      ? '#A07030' : '#944444';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ── Hero ── */}
      <View style={styles.heroContainer}>
        {!imageError && imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={StyleSheet.absoluteFillObject as any}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <LinearGradient colors={sport.colors} style={StyleSheet.absoluteFillObject} />
        )}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.72)']}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.heroContent}>
          {timing && <Text style={styles.heroTiming}>{timing.label}</Text>}
          <Text style={styles.heroTitle}>{menu.name}</Text>
          <Text style={styles.heroDesc}>{menu.shortDesc}</Text>
        </View>
        <View style={[styles.diffBadge, { backgroundColor: diffColor }]}>
          <Text style={styles.diffBadgeText}>{menu.difficulty}</Text>
        </View>
      </View>

      {/* ── Nutrition Card ── */}
      <LinearGradient
        colors={[sport.colors[0], sport.colors[1]]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
        style={styles.nutriCard}
      >
        <Text style={styles.nutriCardLabel}>栄養バランス</Text>
        <View style={styles.nutriRow}>
          {[
            { label: 'カロリー', value: `${menu.calories}`, unit: 'kcal' },
            { label: 'タンパク質', value: `${menu.protein}`, unit: 'g' },
            { label: '炭水化物',  value: `${menu.carbs}`,   unit: 'g' },
            { label: '脂質',     value: `${menu.fat}`,     unit: 'g' },
          ].map((n, i, arr) => (
            <React.Fragment key={n.label}>
              <View style={styles.nutriItem}>
                <Text style={styles.nutriValue}>{n.value}</Text>
                <Text style={styles.nutriUnit}>{n.unit}</Text>
                <Text style={styles.nutriLabel}>{n.label}</Text>
              </View>
              {i < arr.length - 1 && <View style={styles.nutriDivider} />}
            </React.Fragment>
          ))}
        </View>
      </LinearGradient>

      {loading ? (
        <View style={styles.loadingSection}>
          <ActivityIndicator size="large" color={sport.colors[0]} />
          <Text style={styles.loadingText}>レシピを準備しています...</Text>
        </View>
      ) : recipe ? (
        <>
          {/* Basic Info */}
          <View style={styles.card}>
            <View style={styles.infoRow}>
              <InfoChip emoji="👥" label="分量"  value={recipe.servings}  />
              <InfoChip emoji="⏱️" label="準備"  value={recipe.prepTime} />
              <InfoChip emoji="🔥" label="調理"  value={recipe.cookTime} />
              <InfoChip emoji="📊" label="難易度" value={menu.difficulty} />
            </View>
          </View>

          {/* Sport Match */}
          <View style={[styles.card, { backgroundColor: '#FFF8F5' }]}>
            <Text style={styles.cardLabel}>{sport.emoji} {sport.name}との相性</Text>
            <Text style={styles.cardText}>{recipe.sportReason}</Text>
          </View>

          {/* Nutrition Point */}
          <View style={[styles.card, { backgroundColor: '#F5FBF7' }]}>
            <Text style={styles.cardLabel}>💡 栄養ポイント</Text>
            <Text style={styles.cardText}>{recipe.nutritionPoint}</Text>
          </View>

          {/* Ingredients */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>🛒 材料（{recipe.servings}）</Text>
            {recipe.ingredients.map((ing, i) => (
              <View
                key={i}
                style={[styles.ingredientRow, i < recipe.ingredients.length - 1 && styles.ingredientRowBorder]}
              >
                <View style={[styles.dot, { backgroundColor: sport.colors[0] }]} />
                <Text style={styles.ingredientAmount}>{ing.amount}</Text>
                <Text style={styles.ingredientName}>{ing.name}</Text>
              </View>
            ))}
          </View>

          {/* Steps */}
          <View style={styles.card}>
            <Text style={styles.cardLabel}>👨‍🍳 作り方</Text>
            {recipe.steps.map((step, i) => (
              <View key={i} style={styles.stepRow}>
                <LinearGradient colors={sport.colors} style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{i + 1}</Text>
                </LinearGradient>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          {/* Tips */}
          <View style={[styles.card, { backgroundColor: '#FFFBF2' }]}>
            <Text style={styles.cardLabel}>🌿 作るコツ</Text>
            <Text style={styles.cardText}>{recipe.tips}</Text>
          </View>
        </>
      ) : null}

      <View style={{ height: 48 }} />
    </ScrollView>
  );
}

function InfoChip({ emoji, label, value }: { emoji: string; label: string; value: string }) {
  return (
    <View style={styles.infoChip}>
      <Text style={styles.infoEmoji}>{emoji}</Text>
      <Text style={styles.infoValue}>{value}</Text>
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorText: { fontSize: 16, color: C.muted },

  heroContainer: { height: 300, justifyContent: 'flex-end', overflow: 'hidden', position: 'relative' },
  heroContent: { padding: 20, paddingBottom: 24 },
  heroTiming: {
    fontSize: 9, letterSpacing: 3, color: 'rgba(255,255,255,0.65)',
    fontWeight: '600', marginBottom: 8, textTransform: 'uppercase',
  },
  heroTitle: { fontSize: 22, fontWeight: '700', color: '#FFFFFF', lineHeight: 30, letterSpacing: 0.2, marginBottom: 6 },
  heroDesc: { fontSize: 11, color: 'rgba(255,255,255,0.75)', lineHeight: 17, fontWeight: '300' },
  diffBadge: {
    position: 'absolute', top: 16, right: 16,
    borderRadius: 5, paddingHorizontal: 10, paddingVertical: 4,
  },
  diffBadgeText: { color: '#FFF', fontSize: 10, fontWeight: '700' },

  nutriCard: { marginHorizontal: 16, marginTop: 16, borderRadius: 14, padding: 18 },
  nutriCardLabel: {
    fontSize: 9, color: 'rgba(255,255,255,0.70)', fontWeight: '700',
    letterSpacing: 3, textTransform: 'uppercase', marginBottom: 12,
  },
  nutriRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  nutriItem: { flex: 1, alignItems: 'center' },
  nutriValue: { fontSize: 22, fontWeight: '700', color: '#FFFFFF', marginBottom: 2 },
  nutriUnit: { fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: '400' },
  nutriLabel: { fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 2, fontWeight: '300' },
  nutriDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.22)' },

  loadingSection: { paddingVertical: 56, alignItems: 'center' },
  loadingText: { marginTop: 16, fontSize: 13, color: C.muted, fontWeight: '400' },

  card: {
    backgroundColor: C.white, borderRadius: 14,
    marginHorizontal: 16, marginTop: 12, padding: 18,
    elevation: 1, shadowColor: '#2C2416', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8,
    borderWidth: 1, borderColor: C.border,
  },
  cardLabel: {
    fontSize: 10, fontWeight: '700', color: C.muted,
    letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12,
  },
  cardText: { fontSize: 14, color: C.text2, lineHeight: 22, fontWeight: '300' },

  infoRow: { flexDirection: 'row', justifyContent: 'space-around' },
  infoChip: { alignItems: 'center' },
  infoEmoji: { fontSize: 20, marginBottom: 4 },
  infoValue: { fontSize: 13, fontWeight: '700', color: C.text, marginBottom: 2 },
  infoLabel: { fontSize: 10, color: C.muted, letterSpacing: 0.5 },

  ingredientRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 9 },
  ingredientRowBorder: { borderBottomWidth: 1, borderBottomColor: '#F2EEE8' },
  dot: { width: 5, height: 5, borderRadius: 3, marginRight: 12, flexShrink: 0 },
  ingredientAmount: { fontSize: 12, fontWeight: '700', color: C.text, width: 68, flexShrink: 0 },
  ingredientName: { fontSize: 13, color: C.text2, flex: 1, fontWeight: '300' },

  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 },
  stepNumber: {
    width: 24, height: 24, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12, marginTop: 2, flexShrink: 0,
  },
  stepNumberText: { color: '#FFF', fontSize: 11, fontWeight: '700' },
  stepText: { fontSize: 14, color: C.text2, flex: 1, lineHeight: 22, fontWeight: '300' },
});
