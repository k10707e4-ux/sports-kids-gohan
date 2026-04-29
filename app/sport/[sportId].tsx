import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter, useNavigation } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SPORTS } from '../../constants/sports';
import { MENUS } from '../../constants/menus';
import { TIMING_LABELS } from '../../constants/colors';
import MenuCard from '../../components/MenuCard';

const C = {
  bg: '#FAF7F4', white: '#FFFFFF',
  text: '#2C2416', muted: '#9A8A7A', text2: '#6B5E54',
  border: '#EDE5DC',
};

export default function SportScreen() {
  const { sportId } = useLocalSearchParams<{ sportId: string }>();
  const router = useRouter();
  const navigation = useNavigation();
  const [selectedTiming, setSelectedTiming] = useState('all');

  const sport = SPORTS.find(s => s.id === sportId);

  useEffect(() => {
    if (sport) navigation.setOptions({ title: `${sport.emoji} ${sport.name}` });
  }, [sport]);

  const filteredMenus = useMemo(() =>
    MENUS.filter(m => m.sportId === sportId && (selectedTiming === 'all' || m.timing === selectedTiming)),
    [sportId, selectedTiming]
  );

  if (!sport) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>スポーツが見つかりません</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ── Hero ── */}
      <View style={styles.heroContainer}>
        <LinearGradient
          colors={[sport.colors[0] + 'EE', sport.colors[1] + 'CC']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.heroEyebrow}>SPORTS NUTRITION</Text>
          <Text style={styles.heroEmoji}>{sport.emoji}</Text>
          <Text style={styles.heroTitle}>{sport.name}</Text>
          <Text style={styles.heroSub}>{sport.nutritionFocus}</Text>
          <View style={styles.badges}>
            {sport.keyNutrients.map(n => (
              <View key={n} style={styles.badge}>
                <Text style={styles.badgeText}>✓ {n}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* ── Timing Filter ── */}
      <View style={styles.filterBar}>
        <Text style={styles.filterLabel}>タイミング</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {TIMING_LABELS.map(t => {
            const active = t.key === selectedTiming;
            return (
              <TouchableOpacity
                key={t.key}
                style={[styles.filterPill, active && { backgroundColor: sport.colors[0], borderColor: sport.colors[0] }]}
                onPress={() => setSelectedTiming(t.key)}
                activeOpacity={0.75}
              >
                <Text style={[styles.filterPillText, active && styles.filterPillTextActive]}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* ── Menu List ── */}
      <View style={styles.menuSection}>
        <Text style={styles.menuCount}>{filteredMenus.length}件のメニュー</Text>
        {filteredMenus.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🍽️</Text>
            <Text style={styles.emptyText}>このタイミングのメニューはありません</Text>
          </View>
        ) : (
          filteredMenus.map(menu => (
            <MenuCard
              key={menu.id}
              menu={menu}
              sportColor={sport.colors[0]}
              onPress={() => router.push(`/menu/${menu.id}`)}
            />
          ))
        )}
      </View>

      <View style={{ height: 48 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorText: { fontSize: 16, color: C.muted },

  heroContainer: { height: 240, justifyContent: 'flex-end', overflow: 'hidden' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
  heroContent: { padding: 20, paddingBottom: 24 },
  heroEyebrow: {
    fontSize: 9, fontWeight: '600', color: 'rgba(255,255,255,0.60)',
    letterSpacing: 3, marginBottom: 6, textTransform: 'uppercase',
  },
  heroEmoji: { fontSize: 28, marginBottom: 6 },
  heroTitle: { fontSize: 22, fontWeight: '700', color: '#FFFFFF', marginBottom: 4, letterSpacing: 0.3 },
  heroSub: { fontSize: 11, color: 'rgba(255,255,255,0.72)', marginBottom: 12, fontWeight: '300' },
  badges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 5, paddingHorizontal: 10, paddingVertical: 4,
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '600', letterSpacing: 0.3 },

  filterBar: {
    backgroundColor: C.white, paddingTop: 14, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  filterLabel: {
    fontSize: 9, color: C.muted, fontWeight: '700',
    marginBottom: 8, paddingHorizontal: 16,
    letterSpacing: 2, textTransform: 'uppercase',
  },
  filterScroll: { paddingHorizontal: 14, gap: 8 },
  filterPill: {
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7,
    borderWidth: 1.5, borderColor: C.border, backgroundColor: C.white,
  },
  filterPillText: { fontSize: 11, fontWeight: '600', color: C.muted },
  filterPillTextActive: { color: '#FFFFFF' },

  menuSection: { padding: 16 },
  menuCount: {
    fontSize: 11, color: C.muted, fontWeight: '600',
    marginBottom: 14, letterSpacing: 0.5, textTransform: 'uppercase',
  },

  emptyState: { alignItems: 'center', paddingVertical: 48 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 14, color: C.muted, fontWeight: '400' },
});
