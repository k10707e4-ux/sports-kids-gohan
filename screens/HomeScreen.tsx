import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import { SPORTS } from '../constants/sports';
import { MENUS } from '../constants/menus';
import { WEEKLY_PLAN } from '../constants/weeklyPlan';
import SportCard from '../components/SportCard';
import { RootStackParamList } from '../App';

type Props = { navigation: StackNavigationProp<RootStackParamList, 'Home'> };

const TABS = [
  { key: 'sports', label: '種目別' },
  { key: 'weekly', label: '週間献立' },
  { key: 'beginner', label: '初心者向け' },
];

const NUTRITION_TIPS = [
  { emoji: '💪', title: 'タンパク質', desc: '筋肉をつくる主要栄養素。肉・魚・卵・豆腐に豊富' },
  { emoji: '🌾', title: '炭水化物', desc: '体を動かすエネルギーの源。ご飯・パン・パスタが中心' },
  { emoji: '🦴', title: 'カルシウム', desc: '骨を丈夫にする成長に不可欠なミネラル。牛乳・チーズ・小魚' },
  { emoji: '🩸', title: '鉄分', desc: '貧血を予防し持久力を支える。レバー・ほうれん草・赤身肉' },
];

const BEGINNER_RULES = [
  { step: '1', title: '練習1〜2時間前', body: '消化の良い炭水化物を中心に。おにぎり・パン・バナナなど軽めの食事で体を準備する。' },
  { step: '2', title: '練習後30分以内', body: 'タンパク質をすぐに補給。鶏むね肉・卵・牛乳・プロテインを活用して筋肉の修復を早める。' },
  { step: '3', title: '毎日の食事で骨を強く', body: 'カルシウムをしっかり摂る。牛乳・ヨーグルト・チーズ・小魚を毎食に取り入れる習慣をつける。' },
  { step: '4', title: '水分補給を忘れずに', body: '1日2L以上が目安。練習中は20〜30分ごとに水・スポーツドリンクで水分と電解質を補給する。' },
];

const EASY_MENUS = MENUS.filter(m => m.difficulty === '簡単').slice(0, 4);

export default function HomeScreen({ navigation }: Props) {
  const [activeTab, setActiveTab] = useState('sports');

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" />

      {/* ── Hero ── */}
      <View style={styles.heroContainer}>
        <LinearGradient
          colors={['#1A2A24', '#2D4A3E', '#3D6A58']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.heroEyebrow}>Sports Nutrition for Kids</Text>
          <Text style={styles.heroTitle}>スポーツキッズ{'\n'}ごはん</Text>
          <Text style={styles.heroDesc}>
            スポーツ栄養学で子どもの力を引き出す{'\n'}種目別レシピ・食育サポート
          </Text>
        </View>
      </View>

      {/* ── Tabs ── */}
      <View style={styles.tabBar}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={styles.tabItem}
            onPress={() => setActiveTab(tab.key)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>
              {tab.label}
            </Text>
            {activeTab === tab.key && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* ── 種目別タブ ── */}
      {activeTab === 'sports' && (
        <View>
          <View style={styles.section}>
            <Text style={styles.eyebrow}>Sport Type</Text>
            <Text style={styles.sectionTitle}>種目を選ぶ</Text>
            <Text style={styles.sectionSub}>種目に合わせた食事メニューをご提案します</Text>
            <View style={styles.grid}>
              {SPORTS.map(sport => (
                <SportCard
                  key={sport.id}
                  sport={sport}
                  onPress={() => navigation.navigate('Sport', { sportId: sport.id })}
                />
              ))}
            </View>
          </View>

          <View style={[styles.section, { paddingTop: 0 }]}>
            <Text style={styles.eyebrow}>Nutrition Guide</Text>
            <Text style={styles.sectionTitle}>スポーツ栄養の基本</Text>
            <Text style={styles.sectionSub}>知っておきたい4つの栄養素</Text>
            <View style={styles.tipList}>
              {NUTRITION_TIPS.map((tip, i) => (
                <View
                  key={tip.title}
                  style={[styles.tipRow, i < NUTRITION_TIPS.length - 1 && styles.tipRowBorder]}
                >
                  <Text style={styles.tipEmoji}>{tip.emoji}</Text>
                  <View style={styles.tipContent}>
                    <Text style={styles.tipTitle}>{tip.title}</Text>
                    <Text style={styles.tipDesc}>{tip.desc}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={{ height: 32 }} />
        </View>
      )}

      {/* ── 週間献立タブ ── */}
      {activeTab === 'weekly' && (
        <View>
          <LinearGradient
            colors={['#1A2A24', '#2D4A3E']}
            style={styles.weeklyHero}
          >
            <Text style={styles.weeklyHeroEyebrow}>Meal Planner</Text>
            <Text style={styles.weeklyHeroTitle}>今週の献立</Text>
            <Text style={styles.weeklyHeroSub}>スポーツ栄養を意識した月〜日の朝食・夕食プラン</Text>
          </LinearGradient>

          <View style={styles.weekSection}>
            {WEEKLY_PLAN.map((day) => (
              <View key={day.day} style={styles.dayCard}>
                <View style={styles.dayLabel}>
                  <Text style={styles.dayName}>{day.day}曜日</Text>
                  <Text style={styles.dayTheme}>{day.theme}</Text>
                </View>
                <MealRow
                  type="breakfast"
                  meal={day.breakfast}
                  onPress={day.breakfast.menuId
                    ? () => navigation.navigate('MenuDetail', { menuId: day.breakfast.menuId! })
                    : undefined
                  }
                />
                <MealRow
                  type="dinner"
                  meal={day.dinner}
                  onPress={day.dinner.menuId
                    ? () => navigation.navigate('MenuDetail', { menuId: day.dinner.menuId! })
                    : undefined
                  }
                />
              </View>
            ))}
          </View>
          <View style={{ height: 32 }} />
        </View>
      )}

      {/* ── 初心者向けタブ ── */}
      {activeTab === 'beginner' && (
        <View>
          <LinearGradient
            colors={['#2D4A3E', '#3D6A58']}
            style={styles.beginnerHero}
          >
            <Text style={styles.beginnerHeroTag}>For Beginners</Text>
            <Text style={styles.beginnerHeroTitle}>スポーツ栄養の{'\n'}はじめかた</Text>
            <Text style={styles.beginnerHeroSub}>
              この4つのルールを守るだけで{'\n'}子どもの力が最大限に引き出せます
            </Text>
          </LinearGradient>

          <View style={styles.section}>
            <Text style={styles.eyebrow}>Basic Rules</Text>
            <Text style={styles.sectionTitle}>4つの基本ルール</Text>
            <View style={styles.ruleList}>
              {BEGINNER_RULES.map((rule) => (
                <View key={rule.step} style={styles.ruleRow}>
                  <View style={styles.ruleNumWrap}>
                    <LinearGradient colors={['#2D4A3E', '#3D6A58']} style={styles.ruleNum}>
                      <Text style={styles.ruleNumText}>{rule.step}</Text>
                    </LinearGradient>
                  </View>
                  <View style={styles.ruleBody}>
                    <Text style={styles.ruleTitle}>{rule.title}</Text>
                    <Text style={styles.ruleText}>{rule.body}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.section, { paddingTop: 0 }]}>
            <Text style={styles.eyebrow}>Easy Recipes</Text>
            <Text style={styles.sectionTitle}>まず作ってみよう</Text>
            <Text style={styles.sectionSub}>簡単に作れるおすすめメニュー</Text>
            {EASY_MENUS.map((menu) => {
              const sport = SPORTS.find(s => s.id === menu.sportId);
              return (
                <TouchableOpacity
                  key={menu.id}
                  style={styles.easyCard}
                  onPress={() => navigation.navigate('MenuDetail', { menuId: menu.id })}
                  activeOpacity={0.85}
                >
                  <View style={styles.easyCardLeft}>
                    <Text style={styles.easyEmoji}>{sport?.emoji}</Text>
                    <View style={styles.easyInfo}>
                      <Text style={styles.easyName} numberOfLines={1}>{menu.name}</Text>
                      <Text style={styles.easySub}>{menu.calories}kcal · {menu.shortDesc.slice(0, 20)}...</Text>
                    </View>
                  </View>
                  <View style={styles.easyBadges}>
                    <View style={styles.easyBadgeGreen}>
                      <Text style={styles.easyBadgeText}>簡単</Text>
                    </View>
                    <Text style={styles.easyArrow}>›</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={{ height: 32 }} />
        </View>
      )}
    </ScrollView>
  );
}

interface MealRowProps {
  type: 'breakfast' | 'dinner';
  meal: { name: string; emoji: string; time: string; cal: number; tip: string };
  onPress?: () => void;
}
function MealRow({ type, meal, onPress }: MealRowProps) {
  const isBreakfast = type === 'breakfast';
  const El = onPress ? TouchableOpacity : View;
  return (
    <El
      style={[styles.mealRow, !onPress && styles.mealRowNoLink]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.mealTimeBadge, isBreakfast ? styles.mealBreakfast : styles.mealDinner]}>
        <Text style={[styles.mealTimeBadgeText, isBreakfast ? styles.mealBreakfastText : styles.mealDinnerText]}>
          {isBreakfast ? '朝食' : '夕食'}
        </Text>
      </View>
      <Text style={styles.mealEmoji}>{meal.emoji}</Text>
      <View style={styles.mealInfo}>
        <Text style={styles.mealName}>{meal.name}</Text>
        <Text style={styles.mealMeta}>{meal.time} · {meal.cal}kcal · {meal.tip}</Text>
      </View>
      {onPress && <Text style={styles.mealArrow}>›</Text>}
    </El>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },

  heroContainer: { height: 300, justifyContent: 'flex-end', overflow: 'hidden' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.30)' },
  heroContent: { padding: 24, paddingBottom: 36 },
  heroEyebrow: {
    fontSize: 10, fontWeight: '500', color: 'rgba(255,255,255,0.65)',
    letterSpacing: 3, marginBottom: 10, textTransform: 'uppercase',
  },
  heroTitle: {
    fontSize: 32, fontWeight: '700', color: '#FFFFFF',
    lineHeight: 44, marginBottom: 12, letterSpacing: 0.5,
  },
  heroDesc: {
    fontSize: 12, color: 'rgba(255,255,255,0.70)', lineHeight: 20, fontWeight: '300',
  },

  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#ECEAE4',
    paddingHorizontal: 20,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 14,
    position: 'relative',
  },
  tabLabel: {
    fontSize: 12, fontWeight: '600', color: '#8A8A7A',
    paddingBottom: 14, letterSpacing: 0.4,
  },
  tabLabelActive: { fontWeight: '700', color: '#1C1C1C' },
  tabUnderline: {
    position: 'absolute', bottom: 0, left: 12, right: 12,
    height: 2, backgroundColor: '#1C1C1C', borderRadius: 2,
  },

  section: { padding: 20, paddingBottom: 0 },
  eyebrow: {
    fontSize: 10, fontWeight: '600', color: '#8A8A7A',
    letterSpacing: 3, marginBottom: 5, textTransform: 'uppercase',
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1C1C1C', marginBottom: 5 },
  sectionSub: { fontSize: 12, color: '#9A9A8A', marginBottom: 18, fontWeight: '300' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },

  tipList: {
    borderWidth: 1, borderColor: '#E4E0DA', borderRadius: 12, overflow: 'hidden',
  },
  tipRow: {
    backgroundColor: '#FFFFFF', paddingVertical: 14, paddingHorizontal: 16,
    flexDirection: 'row', alignItems: 'flex-start', gap: 14,
  },
  tipRowBorder: { borderBottomWidth: 1, borderBottomColor: '#F0EDE8' },
  tipEmoji: { fontSize: 20, flexShrink: 0, marginTop: 1 },
  tipContent: { flex: 1 },
  tipTitle: { fontSize: 13, fontWeight: '700', color: '#1C1C1C', marginBottom: 3 },
  tipDesc: { fontSize: 12, color: '#6A6A5A', lineHeight: 18, fontWeight: '300' },

  // Weekly
  weeklyHero: { padding: 24, paddingBottom: 28 },
  weeklyHeroEyebrow: {
    fontSize: 10, color: 'rgba(255,255,255,0.55)', letterSpacing: 3,
    textTransform: 'uppercase', fontWeight: '500', marginBottom: 8,
  },
  weeklyHeroTitle: { fontSize: 20, fontWeight: '700', color: '#FFF', marginBottom: 6, lineHeight: 28 },
  weeklyHeroSub: { fontSize: 12, color: 'rgba(255,255,255,0.68)', fontWeight: '300', lineHeight: 18 },

  weekSection: { padding: 16, paddingBottom: 0 },
  dayCard: {
    backgroundColor: '#FFFFFF', borderRadius: 12, marginBottom: 12,
    elevation: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 6,
    borderWidth: 1, borderColor: '#ECEAE4', overflow: 'hidden',
  },
  dayLabel: {
    paddingHorizontal: 16, paddingVertical: 10,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    borderBottomWidth: 1, borderBottomColor: '#F2EEE8',
    backgroundColor: '#FAFAF8',
  },
  dayName: { fontSize: 14, fontWeight: '700', color: '#1C1C1C' },
  dayTheme: { fontSize: 11, color: '#8A8A7A', fontWeight: '300', flex: 1 },

  mealRow: {
    paddingHorizontal: 16, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderBottomWidth: 1, borderBottomColor: '#F8F6F2',
  },
  mealRowNoLink: {},
  mealTimeBadge: {
    borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3, flexShrink: 0,
  },
  mealBreakfast: { backgroundColor: '#FFF0D6' },
  mealBreakfastText: { color: '#B87030' },
  mealDinner: { backgroundColor: '#E8F0EE' },
  mealDinnerText: { color: '#2D6A5A' },
  mealTimeBadgeText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.6 },
  mealEmoji: { fontSize: 22, flexShrink: 0 },
  mealInfo: { flex: 1 },
  mealName: { fontSize: 13, fontWeight: '600', color: '#1C1C1C', marginBottom: 2 },
  mealMeta: { fontSize: 11, color: '#8A8A7A', fontWeight: '300' },
  mealArrow: { color: '#C8C4BC', fontSize: 18, flexShrink: 0 },

  // Beginner
  beginnerHero: { padding: 28, paddingBottom: 32 },
  beginnerHeroTag: {
    fontSize: 10, letterSpacing: 3, color: 'rgba(255,255,255,0.6)',
    textTransform: 'uppercase', fontWeight: '500', marginBottom: 8,
  },
  beginnerHeroTitle: { fontSize: 22, fontWeight: '700', color: '#FFF', marginBottom: 10, lineHeight: 32 },
  beginnerHeroSub: { fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: '300', lineHeight: 20 },

  ruleList: { gap: 14 },
  ruleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, marginBottom: 4 },
  ruleNumWrap: { flexShrink: 0, marginTop: 2 },
  ruleNum: {
    width: 24, height: 24, borderRadius: 12,
    alignItems: 'center', justifyContent: 'center',
  },
  ruleNumText: { color: '#FFF', fontSize: 11, fontWeight: '700' },
  ruleBody: { flex: 1 },
  ruleTitle: { fontSize: 13, fontWeight: '700', color: '#1C1C1C', marginBottom: 4 },
  ruleText: { fontSize: 13, color: '#3A3A2A', lineHeight: 20, fontWeight: '300' },

  easyCard: {
    backgroundColor: '#FFFFFF', borderRadius: 12, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 12,
    elevation: 1,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05, shadowRadius: 5,
    borderWidth: 1, borderColor: '#ECEAE4',
  },
  easyCardLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  easyEmoji: { fontSize: 26 },
  easyInfo: { flex: 1 },
  easyName: { fontSize: 13, fontWeight: '600', color: '#1C1C1C', marginBottom: 2 },
  easySub: { fontSize: 11, color: '#8A8A7A', fontWeight: '300' },
  easyBadges: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  easyBadgeGreen: {
    backgroundColor: '#E4F5EC', borderRadius: 4,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  easyBadgeText: { fontSize: 10, fontWeight: '700', color: '#27A058' },
  easyArrow: { color: '#C8C4BC', fontSize: 18 },
});
