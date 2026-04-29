import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { MENUS } from '../constants/menus';
import { SPORTS } from '../constants/sports';
import { TIMING_LABELS } from '../constants/colors';
import { generateRecipe, getMenuImageUrl, GeneratedRecipe } from '../services/recipeGenerator';
import { RootStackParamList } from '../App';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'MenuDetail'>;
  route: RouteProp<RootStackParamList, 'MenuDetail'>;
};

export default function MenuDetailScreen({ navigation, route }: Props) {
  const { menuId } = route.params;
  const [recipe, setRecipe] = useState<GeneratedRecipe | null>(null);
  const [imageError, setImageError] = useState(false);

  const menu = MENUS.find(m => m.id === menuId);
  const sport = menu ? SPORTS.find(s => s.id === menu.sportId) : null;

  useEffect(() => {
    if (menu && sport) {
      navigation.setOptions({ title: menu.name });
      generateRecipe(menu, sport).then(setRecipe);
    }
  }, [menuId]);

  if (!menu || !sport) return null;

  const timing = TIMING_LABELS.find(t => t.key === menu.timing);
  const imageUri = getMenuImageUrl(menu.id);
  const diffColor =
    menu.difficulty === '簡単' ? '#27A058' :
    menu.difficulty === '普通' ? '#B87030' : '#A04040';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ── Hero image ── */}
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
          colors={['transparent', 'rgba(0,0,0,0.70)']}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.heroContent}>
          {timing && (
            <Text style={styles.heroTimingLabel}>{timing.label}</Text>
          )}
          <Text style={styles.heroTitle}>{menu.name}</Text>
        </View>
        <View style={[styles.diffBadge, { backgroundColor: diffColor }]}>
          <Text style={styles.diffBadgeText}>{menu.difficulty}</Text>
        </View>
      </View>

      {/* ── Nutrition Card (sport color) ── */}
      <LinearGradient
        colors={[sport.colors[0], sport.colors[1]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.nutriCard}
      >
        <Text style={styles.nutriCardTitle}>栄養バランス</Text>
        <View style={styles.nutriRow}>
          {[
            { label: 'カロリー', value: `${menu.calories}`, unit: 'kcal' },
            { label: 'タンパク質', value: `${menu.protein}`, unit: 'g' },
            { label: '炭水化物', value: `${menu.carbs}`, unit: 'g' },
            { label: '脂質', value: `${menu.fat}`, unit: 'g' },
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

      {!recipe ? (
        <View style={styles.loadingSection}>
          <ActivityIndicator size="large" color={sport.colors[0]} />
          <Text style={styles.loadingText}>レシピを生成中...</Text>
        </View>
      ) : (
        <>
          {/* ── Basic Info ── */}
          <View style={styles.card}>
            <View style={styles.infoRow}>
              <InfoChip emoji="👥" label="分量" value={recipe.servings} />
              <InfoChip emoji="⏱️" label="準備" value={recipe.prepTime} />
              <InfoChip emoji="🔥" label="調理" value={recipe.cookTime} />
              <InfoChip emoji="📊" label="難易度" value={menu.difficulty} />
            </View>
          </View>

          {/* ── Sport Match ── */}
          <View style={[styles.card, styles.cardTinted]}>
            <Text style={styles.cardLabel}>{sport.emoji} {sport.name}との相性</Text>
            <Text style={styles.cardText}>{recipe.sportReason}</Text>
          </View>

          {/* ── Nutrition Point ── */}
          <View style={[styles.card, styles.cardGreen]}>
            <Text style={styles.cardLabel}>💡 栄養ポイント</Text>
            <Text style={styles.cardText}>{recipe.nutritionPoint}</Text>
          </View>

          {/* ── Ingredients ── */}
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

          {/* ── Steps ── */}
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

          {/* ── Tips ── */}
          <View style={[styles.card, styles.cardYellow]}>
            <Text style={styles.cardLabel}>🌟 作るコツ</Text>
            <Text style={styles.cardText}>{recipe.tips}</Text>
          </View>
        </>
      )}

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
  container: { flex: 1, backgroundColor: '#FAFAF8' },

  heroContainer: {
    height: 280, justifyContent: 'flex-end', overflow: 'hidden',
    position: 'relative',
  },
  heroContent: { padding: 20, paddingBottom: 22 },
  heroTimingLabel: {
    fontSize: 10, letterSpacing: 3, color: 'rgba(255,255,255,0.65)',
    fontWeight: '500', marginBottom: 7, textTransform: 'uppercase',
  },
  heroTitle: {
    fontSize: 22, fontWeight: '700', color: '#FFFFFF',
    lineHeight: 30, letterSpacing: 0.2,
  },
  diffBadge: {
    position: 'absolute', top: 16, right: 16,
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3,
  },
  diffBadgeText: { color: '#FFF', fontSize: 10, fontWeight: '700' },

  nutriCard: {
    marginHorizontal: 16, marginTop: 16, borderRadius: 12,
    padding: 18,
  },
  nutriCardTitle: {
    fontSize: 10, color: 'rgba(255,255,255,0.75)', fontWeight: '600',
    letterSpacing: 3, textTransform: 'uppercase', marginBottom: 12,
  },
  nutriRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  nutriItem: { flex: 1, alignItems: 'center' },
  nutriValue: { fontSize: 22, fontWeight: '700', color: '#FFFFFF', marginBottom: 2 },
  nutriUnit: { fontSize: 11, color: 'rgba(255,255,255,0.75)', fontWeight: '400' },
  nutriLabel: { fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 2, fontWeight: '300' },
  nutriDivider: { width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.22)' },

  loadingSection: { paddingVertical: 56, alignItems: 'center' },
  loadingText: { marginTop: 16, fontSize: 14, color: '#AAAAAA', fontWeight: '500' },

  card: {
    backgroundColor: '#FFFFFF', borderRadius: 12,
    marginHorizontal: 16, marginTop: 12,
    padding: 18,
    elevation: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 5,
    borderWidth: 1, borderColor: '#ECEAE4',
  },
  cardTinted: { backgroundColor: '#FFF5F5' },
  cardGreen: { backgroundColor: '#F0FFF4' },
  cardYellow: { backgroundColor: '#FFFBF0' },
  cardLabel: {
    fontSize: 11, fontWeight: '700', color: '#8A8A7A',
    letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12,
  },
  cardText: { fontSize: 14, color: '#4A4A3A', lineHeight: 22, fontWeight: '300' },

  infoRow: { flexDirection: 'row', justifyContent: 'space-around' },
  infoChip: { alignItems: 'center' },
  infoEmoji: { fontSize: 20, marginBottom: 4 },
  infoValue: { fontSize: 13, fontWeight: '700', color: '#1C1C1C', marginBottom: 2 },
  infoLabel: { fontSize: 10, color: '#8A8A7A', letterSpacing: 0.6 },

  ingredientRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 8,
  },
  ingredientRowBorder: { borderBottomWidth: 1, borderBottomColor: '#F2EEE8' },
  dot: { width: 5, height: 5, borderRadius: 3, marginRight: 12, flexShrink: 0 },
  ingredientAmount: {
    fontSize: 12, fontWeight: '700', color: '#1C1C1C', width: 68, flexShrink: 0,
  },
  ingredientName: { fontSize: 13, color: '#4A4A3A', flex: 1, fontWeight: '300' },

  stepRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNumber: {
    width: 24, height: 24, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12, marginTop: 2, flexShrink: 0,
  },
  stepNumberText: { color: '#FFF', fontSize: 11, fontWeight: '700' },
  stepText: { fontSize: 14, color: '#4A4A3A', flex: 1, lineHeight: 22, fontWeight: '300' },
});
