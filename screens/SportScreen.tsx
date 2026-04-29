import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { SPORTS } from '../constants/sports';
import { MENUS } from '../constants/menus';
import { TIMING_LABELS } from '../constants/colors';
import MenuCard from '../components/MenuCard';
import { RootStackParamList } from '../App';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'Sport'>;
  route: RouteProp<RootStackParamList, 'Sport'>;
};

export default function SportScreen({ navigation, route }: Props) {
  const { sportId } = route.params;
  const [selectedTiming, setSelectedTiming] = useState('all');
  const sport = SPORTS.find(s => s.id === sportId);

  React.useLayoutEffect(() => {
    if (sport) {
      navigation.setOptions({ title: `${sport.emoji} ${sport.name}` });
    }
  }, [sport]);

  const filteredMenus = useMemo(() =>
    MENUS.filter(m => m.sportId === sportId && (selectedTiming === 'all' || m.timing === selectedTiming)),
    [sportId, selectedTiming]
  );

  if (!sport) return null;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ── Hero ── */}
      <View style={styles.heroContainer}>
        <LinearGradient
          colors={[sport.colors[0] + 'EE', sport.colors[1] + 'DD']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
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

      {/* ── Timing Filter (pill style) ── */}
      <View style={styles.filterBar}>
        <Text style={styles.filterLabel}>Timing</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {TIMING_LABELS.map(t => {
            const active = t.key === selectedTiming;
            return (
              <TouchableOpacity
                key={t.key}
                style={[
                  styles.filterPill,
                  active && { backgroundColor: t.color, borderColor: t.color },
                ]}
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
              onPress={() => navigation.navigate('MenuDetail', { menuId: menu.id })}
            />
          ))
        )}
      </View>

      <View style={{ height: 48 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },

  heroContainer: { height: 220, justifyContent: 'flex-end', overflow: 'hidden' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.38)' },
  heroContent: { padding: 20, paddingBottom: 22 },
  heroEyebrow: {
    fontSize: 10, fontWeight: '500', color: 'rgba(255,255,255,0.65)',
    letterSpacing: 3, marginBottom: 6, textTransform: 'uppercase',
  },
  heroEmoji: { fontSize: 28, marginBottom: 6 },
  heroTitle: {
    fontSize: 22, fontWeight: '700', color: '#FFFFFF',
    marginBottom: 4, letterSpacing: 0.3,
  },
  heroSub: {
    fontSize: 11, color: 'rgba(255,255,255,0.72)', marginBottom: 12, fontWeight: '300',
  },
  badges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 4, paddingHorizontal: 10, paddingVertical: 4,
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '600', letterSpacing: 0.3 },

  filterBar: {
    backgroundColor: '#FFFFFF',
    paddingTop: 14, paddingBottom: 12,
    borderBottomWidth: 1, borderBottomColor: '#ECEAE4',
  },
  filterLabel: {
    fontSize: 10, color: '#9A9A8A', fontWeight: '600',
    marginBottom: 8, paddingHorizontal: 16,
    letterSpacing: 2, textTransform: 'uppercase',
  },
  filterScroll: { paddingHorizontal: 14, gap: 8 },
  filterPill: {
    borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6,
    borderWidth: 1, borderColor: '#DDD9D2',
    backgroundColor: '#F6F3EF',
  },
  filterPillText: { fontSize: 11, fontWeight: '600', color: '#7A7A6A' },
  filterPillTextActive: { color: '#FFFFFF' },

  menuSection: { padding: 16 },
  menuCount: {
    fontSize: 13, color: '#9A9A8A', fontWeight: '600',
    marginBottom: 12, letterSpacing: 0.2,
  },

  emptyState: { alignItems: 'center', paddingVertical: 48 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 14, color: '#BBBBBB', fontWeight: '500' },
});
