import React, { useState } from 'react';
import { TouchableOpacity, View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MenuItem } from '../constants/menus';
import { TIMING_LABELS } from '../constants/colors';
import { getMenuImageUrl } from '../services/recipeGenerator';

interface MenuCardProps {
  menu: MenuItem;
  sportColor: string;
  onPress: () => void;
}

export default function MenuCard({ menu, sportColor, onPress }: MenuCardProps) {
  const [imageError, setImageError] = useState(false);
  const timing = TIMING_LABELS.find(t => t.key === menu.timing);
  const imageUri = getMenuImageUrl(menu.id);

  const diffColor =
    menu.difficulty === '簡単' ? '#27A058' :
    menu.difficulty === '普通' ? '#B87030' : '#A04040';

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.88}>
      {/* ── Image with overlay ── */}
      <View style={styles.imageWrapper}>
        {!imageError && imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
            onError={() => setImageError(true)}
          />
        ) : (
          <LinearGradient
            colors={[sportColor, sportColor + '88']}
            style={styles.image}
          />
        )}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.72)']}
          style={styles.imageGradient}
        />
        <View style={styles.overlayContent}>
          <Text style={styles.overlayName} numberOfLines={2}>{menu.name}</Text>
          <Text style={styles.overlayDesc} numberOfLines={2}>{menu.shortDesc}</Text>
        </View>
        {timing && (
          <View style={[styles.timingBadge, { backgroundColor: timing.color }]}>
            <Text style={styles.timingText}>{timing.label}</Text>
          </View>
        )}
        <View style={[styles.diffBadge, { backgroundColor: diffColor }]}>
          <Text style={styles.diffText}>{menu.difficulty}</Text>
        </View>
      </View>

      {/* ── Nutrients + Tags ── */}
      <View style={styles.info}>
        <View style={styles.nutrientRow}>
          <NutrientChip label="kcal" value={`${menu.calories}`} bg="#B8714F" />
          <NutrientChip label="P" value={`${menu.protein}g`} bg="#2D6E7E" />
          <NutrientChip label="C" value={`${menu.carbs}g`} bg="#8A7030" />
          <NutrientChip label="F" value={`${menu.fat}g`} bg="#6A6A9A" />
        </View>
        <View style={styles.tags}>
          {menu.tags.slice(0, 2).map(tag => (
            <Text key={tag} style={[styles.tag, { color: sportColor, borderColor: sportColor }]}>
              {tag}
            </Text>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

function NutrientChip({ label, value, bg }: { label: string; value: string; bg: string }) {
  return (
    <View style={[styles.chip, { backgroundColor: bg }]}>
      <Text style={styles.chipLabel}>{label}</Text>
      <Text style={styles.chipValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#ECEAE4',
  },
  imageWrapper: { position: 'relative' },
  image: { width: '100%', height: 220, backgroundColor: '#E8E4DC' },
  imageGradient: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 130,
  },
  overlayContent: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 14,
  },
  overlayName: {
    fontSize: 15, fontWeight: '700', color: '#FFFFFF',
    lineHeight: 21, marginBottom: 4, letterSpacing: 0.2,
  },
  overlayDesc: {
    fontSize: 11, color: 'rgba(255,255,255,0.75)',
    lineHeight: 16, fontWeight: '300',
  },
  timingBadge: {
    position: 'absolute', top: 12, left: 12,
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3,
  },
  timingText: { color: '#FFF', fontSize: 10, fontWeight: '700', letterSpacing: 0.4 },
  diffBadge: {
    position: 'absolute', top: 12, right: 12,
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3,
  },
  diffText: { color: '#FFF', fontSize: 10, fontWeight: '700' },

  info: { padding: 12, paddingTop: 10 },
  nutrientRow: { flexDirection: 'row', gap: 5, marginBottom: 9 },
  chip: {
    flex: 1, borderRadius: 5, paddingVertical: 5, alignItems: 'center',
  },
  chipLabel: { fontSize: 9, color: 'rgba(255,255,255,0.85)', fontWeight: '600', letterSpacing: 0.4 },
  chipValue: { fontSize: 11, color: '#FFFFFF', fontWeight: '700' },

  tags: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  tag: {
    fontSize: 10, fontWeight: '600',
    borderWidth: 1, borderRadius: 4,
    paddingHorizontal: 7, paddingVertical: 3,
  },
});
