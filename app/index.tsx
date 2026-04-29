import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, StatusBar, Image, ImageStyle,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SPORTS } from '../constants/sports';
import { MENUS, MenuItem } from '../constants/menus';
import { WEEKLY_PLAN, MealEntry } from '../constants/weeklyPlan';
import SportCard from '../components/SportCard';

const C = {
  bg:       '#FAF7F4',
  white:    '#FFFFFF',
  sage:     '#4A6751',
  sage2:    '#5B7D65',
  sageBg:   '#EAF0EC',
  terra:    '#A8724A',
  terra2:   '#C49070',
  lightBg:  '#F5EDE5',
  text:     '#2C2416',
  text2:    '#6B5E54',
  muted:    '#9A8A7A',
  border:   '#EDE5DC',
};

const TABS = [
  { key: 'menu',    label: 'メニュー' },
  { key: 'weekly',  label: '週間献立' },
  { key: 'planner', label: 'わたしの献立' },
];

const NUTRITION_TIPS = [
  { emoji: '💪', title: 'タンパク質', desc: '筋肉をつくる主要栄養素。肉・魚・卵・豆腐に豊富' },
  { emoji: '🌾', title: '炭水化物',  desc: '体を動かすエネルギーの源。ご飯・パン・パスタが中心' },
  { emoji: '🦴', title: 'カルシウム', desc: '骨を丈夫にする成長に不可欠なミネラル。牛乳・チーズ・小魚' },
  { emoji: '🩸', title: '鉄分',      desc: '貧血を予防し持久力を支える。レバー・ほうれん草・赤身肉' },
];

const FREQ_OPTIONS = [
  { key: 'low',  label: '週1〜2回', sub: 'のんびりペース' },
  { key: 'mid',  label: '週3〜4回', sub: 'しっかり練習' },
  { key: 'high', label: 'ほぼ毎日',  sub: '本格的に頑張っています' },
];

const CONCERN_OPTIONS = [
  { key: 'energy', label: '体力・スタミナUP',    emoji: '⚡' },
  { key: 'muscle', label: '筋肉・体づくり',      emoji: '💪' },
  { key: 'bone',   label: '骨の成長をサポート',  emoji: '🦴' },
  { key: 'focus',  label: '集中力・脳の栄養',    emoji: '🧠' },
];

const DAYS = ['月', '火', '水', '木', '金', '土', '日'];
const DAY_THEMES = [
  '週の始まり・エネルギー補給',
  '練習日・スタミナ強化',
  'タンパク質でしっかり回復',
  '骨と成長をサポート',
  '週後半・持久力を高める',
  '練習日のエネルギーチャージ',
  'リカバリー・免疫力UP',
];

type PlanDay = { day: string; theme: string; morning: MenuItem; evening: MenuItem };

function buildPlan(sportId: string, concern: string): PlanDay[] {
  const menus = MENUS.filter(m => m.sportId === sportId);
  if (!menus.length) return [];

  const sorted = [...menus].sort((a, b) =>
    concern === 'energy' ? b.carbs - a.carbs :
    (concern === 'muscle' || concern === 'focus') ? b.protein - a.protein :
    0
  );

  const before = sorted.filter(m =>
    m.timing === 'before_practice' || m.timing === 'before_match' || m.timing === 'snack'
  );
  const after = sorted.filter(m =>
    m.timing === 'after_practice' || m.timing === 'after_match'
  );
  const ms = before.length ? before : sorted;
  const ev = after.length  ? after  : sorted;

  return DAYS.map((day, i) => ({
    day,
    theme:   DAY_THEMES[i],
    morning: ms[i % ms.length],
    evening: ev[(i + 1) % ev.length],
  }));
}

export default function HomeScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('menu');

  const [step,    setStep]    = useState<0 | 1 | 2 | 'result'>(0);
  const [sportId, setSportId] = useState('');
  const [freq,    setFreq]    = useState('');
  const [concern, setConcern] = useState('');
  const [plan,    setPlan]    = useState<PlanDay[] | null>(null);

  function runPlan() { setPlan(buildPlan(sportId, concern)); setStep('result'); }
  function resetPlan() { setStep(0); setSportId(''); setFreq(''); setConcern(''); setPlan(null); }

  const selectedSport   = SPORTS.find(s => s.id === sportId);
  const concernLabel    = CONCERN_OPTIONS.find(c => c.key === concern)?.label ?? '';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <View style={styles.hero}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=500&fit=crop&auto=format&q=80' }}
          style={StyleSheet.absoluteFillObject as any}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.15)', 'rgba(20,28,22,0.75)']}
          start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.heroContent}>
          <Text style={styles.heroEyebrow}>SPORTS NUTRITION FOR KIDS</Text>
          <Text style={styles.heroTitle}>スポーツキッズ{'\n'}ごはん</Text>
          <Text style={styles.heroDesc}>
            お子さんの頑張りを食から支える{'\n'}種目別レシピと献立
          </Text>
          <View style={styles.heroLine} />
        </View>
      </View>

      {/* ── Tabs ──────────────────────────────────────────────────────────── */}
      <View style={styles.tabBar}>
        {TABS.map(t => (
          <TouchableOpacity key={t.key} style={styles.tabItem} onPress={() => setActiveTab(t.key)} activeOpacity={0.7}>
            <Text style={[styles.tabLabel, activeTab === t.key && styles.tabLabelActive]}>{t.label}</Text>
            {activeTab === t.key && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* ── メニュータブ ──────────────────────────────────────────────────── */}
      {activeTab === 'menu' && (
        <>
          <View style={styles.section}>
            <Text style={styles.eyebrow}>SPORT TYPE</Text>
            <Text style={styles.sectionTitle}>種目を選ぶ</Text>
            <Text style={styles.sectionSub}>お子さんのスポーツに合わせたレシピをご提案します</Text>
          </View>
          <View style={styles.sportList}>
            {SPORTS.map(s => (
              <SportCard key={s.id} sport={s} onPress={() => router.push(`/sport/${s.id}`)} />
            ))}
          </View>

          <View style={styles.sectionDivider} />

          <View style={styles.section}>
            <Text style={styles.eyebrow}>NUTRITION GUIDE</Text>
            <Text style={styles.sectionTitle}>知っておきたい栄養素</Text>
            <Text style={styles.sectionSub}>成長期の子どもに大切な4つの栄養素</Text>
            <View style={styles.nutriList}>
              {NUTRITION_TIPS.map((tip, i) => (
                <View
                  key={tip.title}
                  style={[styles.nutriRow, i < NUTRITION_TIPS.length - 1 && styles.nutriRowBorder]}
                >
                  <View style={styles.nutriIconWrap}>
                    <Text style={styles.nutriIcon}>{tip.emoji}</Text>
                  </View>
                  <View style={styles.nutriContent}>
                    <Text style={styles.nutriTitle}>{tip.title}</Text>
                    <Text style={styles.nutriDesc}>{tip.desc}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
          <View style={{ height: 40 }} />
        </>
      )}

      {/* ── 週間献立タブ ────────────────────────────────────────────────── */}
      {activeTab === 'weekly' && (
        <>
          <LinearGradient colors={[C.sage, C.sage2]} style={styles.weekHero}>
            <Text style={styles.weekEyebrow}>WEEKLY MEAL PLAN</Text>
            <Text style={styles.weekTitle}>今週の献立</Text>
            <Text style={styles.weekSub}>スポーツ栄養を考えた月〜日の食事プラン</Text>
          </LinearGradient>
          <View style={styles.weekSection}>
            {WEEKLY_PLAN.map(day => (
              <View key={day.day} style={styles.dayCard}>
                <View style={styles.dayHeader}>
                  <View style={[styles.dayCircle, { backgroundColor: C.sage }]}>
                    <Text style={styles.dayCircleText}>{day.day}</Text>
                  </View>
                  <Text style={styles.dayTheme}>{day.theme}</Text>
                </View>
                <MealRow
                  type="breakfast" meal={day.breakfast}
                  onPress={day.breakfast.menuId ? () => router.push(`/menu/${day.breakfast.menuId}`) : undefined}
                />
                <MealRow
                  type="dinner" meal={day.dinner}
                  onPress={day.dinner.menuId ? () => router.push(`/menu/${day.dinner.menuId}`) : undefined}
                />
              </View>
            ))}
          </View>
          <View style={{ height: 40 }} />
        </>
      )}

      {/* ── わたしの献立タブ ────────────────────────────────────────────── */}
      {activeTab === 'planner' && (
        <>
          {/* Step 0: Sport */}
          {step === 0 && (
            <>
              <LinearGradient colors={[C.terra, C.terra2]} style={styles.plannerHero}>
                <Text style={styles.plannerEyebrow}>PERSONAL MEAL PLAN</Text>
                <Text style={styles.plannerHeroTitle}>わたしの献立{'\n'}をつくる</Text>
                <Text style={styles.plannerHeroSub}>
                  お子さんのスポーツと目標に合わせて{'\n'}ぴったりの1週間献立をご提案します
                </Text>
              </LinearGradient>
              <View style={styles.stepBlock}>
                <Text style={styles.stepLabel}>STEP 1 / 3</Text>
                <Text style={styles.stepQ}>取り組んでいるスポーツは？</Text>
                {SPORTS.map(s => (
                  <TouchableOpacity
                    key={s.id}
                    style={[styles.optBtn, sportId === s.id && styles.optBtnActive]}
                    onPress={() => setSportId(s.id)} activeOpacity={0.8}
                  >
                    <Image
                      source={{ uri: s.imageUrl }}
                      style={styles.optSportImage as ImageStyle}
                      resizeMode="cover"
                    />
                    <View style={styles.optText}>
                      <Text style={[styles.optLabel, sportId === s.id && styles.optLabelActive]}>{s.name}</Text>
                      <Text style={styles.optSub}>{s.description}</Text>
                    </View>
                    {sportId === s.id && <Text style={styles.checkMark}>✓</Text>}
                  </TouchableOpacity>
                ))}
                <NextBtn label="次へ →" disabled={!sportId} onPress={() => setStep(1)} color={C.sage} />
              </View>
            </>
          )}

          {/* Step 1: Frequency */}
          {step === 1 && (
            <>
              <StepNav onBack={() => setStep(0)} progress="2 / 3" />
              <View style={styles.stepBlock}>
                <Text style={styles.stepLabel}>STEP 2 / 3</Text>
                <Text style={styles.stepQ}>練習の頻度は？</Text>
                {FREQ_OPTIONS.map(f => (
                  <TouchableOpacity
                    key={f.key}
                    style={[styles.optBtn, freq === f.key && styles.optBtnActive]}
                    onPress={() => setFreq(f.key)} activeOpacity={0.8}
                  >
                    <View style={styles.optText}>
                      <Text style={[styles.optLabel, freq === f.key && styles.optLabelActive]}>{f.label}</Text>
                      <Text style={styles.optSub}>{f.sub}</Text>
                    </View>
                    {freq === f.key && <Text style={styles.checkMark}>✓</Text>}
                  </TouchableOpacity>
                ))}
                <NextBtn label="次へ →" disabled={!freq} onPress={() => setStep(2)} color={C.sage} />
              </View>
            </>
          )}

          {/* Step 2: Concern */}
          {step === 2 && (
            <>
              <StepNav onBack={() => setStep(1)} progress="3 / 3" />
              <View style={styles.stepBlock}>
                <Text style={styles.stepLabel}>STEP 3 / 3</Text>
                <Text style={styles.stepQ}>特に気になることは？</Text>
                {CONCERN_OPTIONS.map(c => (
                  <TouchableOpacity
                    key={c.key}
                    style={[styles.optBtn, concern === c.key && styles.optBtnActive]}
                    onPress={() => setConcern(c.key)} activeOpacity={0.8}
                  >
                    <Text style={styles.optEmoji}>{c.emoji}</Text>
                    <Text style={[styles.optLabel, concern === c.key && styles.optLabelActive]}>{c.label}</Text>
                    {concern === c.key && <Text style={styles.checkMark}>✓</Text>}
                  </TouchableOpacity>
                ))}
                <NextBtn label="献立プランを作る" disabled={!concern} onPress={runPlan} color={C.terra} />
              </View>
            </>
          )}

          {/* Result */}
          {step === 'result' && plan && (
            <>
              <LinearGradient colors={[C.terra, C.terra2]} style={styles.resultHero}>
                <Text style={styles.resultEyebrow}>YOUR PERSONAL PLAN</Text>
                <Text style={styles.resultTitle}>あなただけの{'\n'}1週間献立</Text>
                {selectedSport && (
                  <View style={styles.resultTags}>
                    <View style={styles.resultTag}>
                      <Text style={styles.resultTagText}>{selectedSport.emoji} {selectedSport.name}</Text>
                    </View>
                    <View style={styles.resultTag}>
                      <Text style={styles.resultTagText}>{concernLabel}</Text>
                    </View>
                  </View>
                )}
              </LinearGradient>
              <View style={styles.weekSection}>
                {plan.map(d => (
                  <View key={d.day} style={styles.dayCard}>
                    <View style={styles.dayHeader}>
                      <View style={[styles.dayCircle, { backgroundColor: C.terra }]}>
                        <Text style={styles.dayCircleText}>{d.day}</Text>
                      </View>
                      <Text style={styles.dayTheme}>{d.theme}</Text>
                    </View>
                    <PlanMealRow
                      type="朝" menu={d.morning}
                      onPress={() => router.push(`/menu/${d.morning.id}`)}
                    />
                    <PlanMealRow
                      type="夜" menu={d.evening}
                      onPress={() => router.push(`/menu/${d.evening.id}`)}
                    />
                  </View>
                ))}
              </View>
              <View style={styles.resetBlock}>
                <TouchableOpacity style={styles.resetBtn} onPress={resetPlan} activeOpacity={0.8}>
                  <Text style={styles.resetBtnText}>もう一度作る</Text>
                </TouchableOpacity>
              </View>
              <View style={{ height: 40 }} />
            </>
          )}
        </>
      )}
    </ScrollView>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

interface MealRowProps {
  type: 'breakfast' | 'dinner';
  meal: MealEntry;
  onPress?: () => void;
}
function MealRow({ type, meal, onPress }: MealRowProps) {
  const El: any = onPress ? TouchableOpacity : View;
  const isAm = type === 'breakfast';
  return (
    <El style={styles.mealRow} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.mealBadge, { backgroundColor: isAm ? '#FFF3E0' : C.sageBg }]}>
        <Text style={[styles.mealBadgeText, { color: isAm ? '#A0600A' : C.sage }]}>
          {isAm ? '朝食' : '夕食'}
        </Text>
      </View>
      <Text style={styles.mealEmoji}>{meal.emoji}</Text>
      <View style={styles.mealInfo}>
        <Text style={styles.mealName}>{meal.name}</Text>
        <Text style={styles.mealMeta}>{meal.time} · {meal.cal}kcal</Text>
      </View>
      {onPress && <Text style={styles.mealArrow}>›</Text>}
    </El>
  );
}

interface PlanMealRowProps {
  type: '朝' | '夜';
  menu: MenuItem;
  onPress: () => void;
}
function PlanMealRow({ type, menu, onPress }: PlanMealRowProps) {
  const isAm = type === '朝';
  return (
    <TouchableOpacity style={styles.mealRow} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.mealBadge, { backgroundColor: isAm ? '#FFF3E0' : C.sageBg }]}>
        <Text style={[styles.mealBadgeText, { color: isAm ? '#A0600A' : C.sage }]}>
          {isAm ? '朝食' : '夕食'}
        </Text>
      </View>
      <View style={styles.mealInfo}>
        <Text style={styles.mealName}>{menu.name}</Text>
        <Text style={styles.mealMeta}>{menu.calories}kcal · タンパク質{menu.protein}g</Text>
      </View>
      <Text style={styles.mealArrow}>›</Text>
    </TouchableOpacity>
  );
}

interface StepNavProps { onBack: () => void; progress: string; }
function StepNav({ onBack, progress }: StepNavProps) {
  return (
    <View style={styles.stepNav}>
      <TouchableOpacity onPress={onBack}><Text style={styles.backLabel}>← 戻る</Text></TouchableOpacity>
      <Text style={styles.stepProg}>{progress}</Text>
    </View>
  );
}

interface NextBtnProps { label: string; disabled: boolean; onPress: () => void; color: string; }
function NextBtn({ label, disabled, onPress, color }: NextBtnProps) {
  return (
    <TouchableOpacity
      style={[styles.nextBtn, { backgroundColor: disabled ? '#CFC7BE' : color }]}
      onPress={onPress} disabled={disabled} activeOpacity={0.85}
    >
      <Text style={styles.nextBtnText}>{label}</Text>
    </TouchableOpacity>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },

  hero: { height: 340, justifyContent: 'flex-end', overflow: 'hidden' },
  heroContent: { padding: 24, paddingBottom: 34 },
  heroEyebrow: {
    fontSize: 9, fontWeight: '600', color: 'rgba(255,255,255,0.55)',
    letterSpacing: 3, marginBottom: 10, textTransform: 'uppercase',
  },
  heroTitle: {
    fontSize: 34, fontWeight: '700', color: '#FFFFFF',
    lineHeight: 46, marginBottom: 12, letterSpacing: 0.3,
  },
  heroDesc: { fontSize: 12, color: 'rgba(255,255,255,0.72)', lineHeight: 20, fontWeight: '300' },
  heroLine: { width: 36, height: 2, backgroundColor: 'rgba(255,255,255,0.40)', marginTop: 18, borderRadius: 1 },

  tabBar: {
    flexDirection: 'row', backgroundColor: C.white,
    borderBottomWidth: 1, borderBottomColor: C.border, paddingHorizontal: 16,
  },
  tabItem: { flex: 1, alignItems: 'center', paddingTop: 14, position: 'relative' },
  tabLabel: { fontSize: 12, fontWeight: '600', color: C.muted, paddingBottom: 14, letterSpacing: 0.3 },
  tabLabelActive: { color: C.text, fontWeight: '700' },
  tabUnderline: {
    position: 'absolute', bottom: 0, left: 8, right: 8,
    height: 2, backgroundColor: C.text, borderRadius: 1,
  },

  section: { paddingHorizontal: 20, paddingTop: 26, paddingBottom: 14 },
  eyebrow: {
    fontSize: 9, fontWeight: '700', color: C.muted,
    letterSpacing: 3, marginBottom: 6, textTransform: 'uppercase',
  },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: C.text, marginBottom: 5, letterSpacing: 0.2 },
  sectionSub: { fontSize: 12, color: C.muted, fontWeight: '300', lineHeight: 18 },
  sectionDivider: {
    height: 8, marginTop: 10,
    backgroundColor: C.bg, borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.border,
  },

  sportList: { paddingTop: 4 },

  nutriList: {
    marginTop: 14, backgroundColor: C.white,
    borderRadius: 14, borderWidth: 1, borderColor: C.border, overflow: 'hidden',
  },
  nutriRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    paddingHorizontal: 16, paddingVertical: 14, gap: 14,
  },
  nutriRowBorder: { borderBottomWidth: 1, borderBottomColor: C.border },
  nutriIconWrap: {
    width: 38, height: 38, borderRadius: 10,
    backgroundColor: C.sageBg, alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  nutriIcon: { fontSize: 18 },
  nutriContent: { flex: 1, justifyContent: 'center' },
  nutriTitle: { fontSize: 13, fontWeight: '700', color: C.text, marginBottom: 3 },
  nutriDesc: { fontSize: 11, color: C.text2, lineHeight: 17, fontWeight: '300' },

  weekHero: { padding: 26, paddingBottom: 28 },
  weekEyebrow: { fontSize: 9, color: 'rgba(255,255,255,0.55)', letterSpacing: 3, textTransform: 'uppercase', fontWeight: '500', marginBottom: 8 },
  weekTitle: { fontSize: 22, fontWeight: '700', color: '#FFF', marginBottom: 6 },
  weekSub: { fontSize: 12, color: 'rgba(255,255,255,0.72)', fontWeight: '300', lineHeight: 18 },

  weekSection: { padding: 14, paddingBottom: 0 },
  dayCard: {
    backgroundColor: C.white, borderRadius: 14, marginBottom: 12,
    elevation: 1, shadowColor: '#2C2416', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8,
    borderWidth: 1, borderColor: C.border, overflow: 'hidden',
  },
  dayHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: C.bg, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  dayCircle: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  dayCircleText: { color: '#FFF', fontSize: 12, fontWeight: '700' },
  dayTheme: { fontSize: 11, color: C.muted, flex: 1, fontWeight: '300' },

  mealRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 14, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: '#F5F0EB',
  },
  mealBadge: { borderRadius: 5, paddingHorizontal: 8, paddingVertical: 3, flexShrink: 0 },
  mealBadgeText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  mealEmoji: { fontSize: 20, flexShrink: 0 },
  mealInfo: { flex: 1 },
  mealName: { fontSize: 12, fontWeight: '600', color: C.text, marginBottom: 2 },
  mealMeta: { fontSize: 10, color: C.muted, fontWeight: '300' },
  mealArrow: { color: '#C8BEB4', fontSize: 18 },

  plannerHero: { padding: 26, paddingBottom: 30 },
  plannerEyebrow: { fontSize: 9, color: 'rgba(255,255,255,0.55)', letterSpacing: 3, textTransform: 'uppercase', fontWeight: '500', marginBottom: 8 },
  plannerHeroTitle: { fontSize: 26, fontWeight: '700', color: '#FFF', lineHeight: 36, marginBottom: 10 },
  plannerHeroSub: { fontSize: 12, color: 'rgba(255,255,255,0.78)', fontWeight: '300', lineHeight: 20 },

  stepNav: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 18, paddingVertical: 12,
    backgroundColor: C.bg, borderBottomWidth: 1, borderBottomColor: C.border,
  },
  backLabel: { fontSize: 13, color: C.terra, fontWeight: '600' },
  stepProg: { fontSize: 11, color: C.muted, fontWeight: '500', letterSpacing: 1 },

  stepBlock: { padding: 18 },
  stepLabel: {
    fontSize: 9, color: C.terra, fontWeight: '700',
    letterSpacing: 3, textTransform: 'uppercase', marginBottom: 6,
  },
  stepQ: { fontSize: 18, fontWeight: '700', color: C.text, marginBottom: 18, lineHeight: 26 },

  optBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border,
    borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 10,
  },
  optBtnActive: { borderColor: C.terra, backgroundColor: C.lightBg },
  optEmoji: { fontSize: 24, flexShrink: 0 },
  optSportImage: { width: 52, height: 52, borderRadius: 8, flexShrink: 0 },
  optText: { flex: 1 },
  optLabel: { fontSize: 14, fontWeight: '600', color: C.text },
  optLabelActive: { color: C.terra },
  optSub: { fontSize: 11, color: C.muted, fontWeight: '300', marginTop: 2 },
  checkMark: { fontSize: 16, fontWeight: '700', color: C.terra, marginLeft: 4 },

  nextBtn: { borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  nextBtnText: { color: '#FFF', fontSize: 15, fontWeight: '700', letterSpacing: 0.3 },

  resultHero: { padding: 26, paddingBottom: 28 },
  resultEyebrow: { fontSize: 9, color: 'rgba(255,255,255,0.55)', letterSpacing: 3, textTransform: 'uppercase', fontWeight: '500', marginBottom: 8 },
  resultTitle: { fontSize: 26, fontWeight: '700', color: '#FFF', lineHeight: 36, marginBottom: 14 },
  resultTags: { flexDirection: 'row', gap: 8 },
  resultTag: { backgroundColor: 'rgba(255,255,255,0.22)', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 5 },
  resultTagText: { color: '#FFF', fontSize: 11, fontWeight: '600' },

  resetBlock: { padding: 18, alignItems: 'center' },
  resetBtn: {
    borderWidth: 1.5, borderColor: C.terra, borderRadius: 10,
    paddingHorizontal: 32, paddingVertical: 12,
  },
  resetBtnText: { color: C.terra, fontSize: 13, fontWeight: '600' },
});
