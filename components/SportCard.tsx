import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
import { Sport } from '../constants/sports';

interface SportCardProps {
  sport: Sport;
  onPress: () => void;
}

export default function SportCard({ sport, onPress }: SportCardProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.88}>
      <View style={[styles.colorBar, { backgroundColor: sport.colors[0] }]} />
      <View style={styles.inner}>
        <Image source={{ uri: sport.imageUrl }} style={styles.image} resizeMode="cover" />
        <View style={styles.content}>
          <Text style={styles.name}>{sport.name}</Text>
          <Text style={styles.focus}>{sport.nutritionFocus}</Text>
          <View style={styles.tags}>
            {sport.keyNutrients.slice(0, 2).map(n => (
              <View key={n} style={[styles.tag, { borderColor: sport.colors[0] + '70' }]}>
                <Text style={[styles.tagText, { color: sport.colors[0] }]}>{n}</Text>
              </View>
            ))}
          </View>
        </View>
        <Text style={styles.arrow}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 14,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#2C2416',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#EDE5DC',
  },
  colorBar: { width: 4 },
  inner: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 12, gap: 14,
  },
  image: { width: 68, height: 68, borderRadius: 10, flexShrink: 0 },
  content: { flex: 1 },
  name: { fontSize: 15, fontWeight: '700', color: '#2C2416', marginBottom: 3 },
  focus: { fontSize: 11, color: '#9A8A7A', fontWeight: '300', marginBottom: 7 },
  tags: { flexDirection: 'row', gap: 5 },
  tag: {
    borderWidth: 1, borderRadius: 4,
    paddingHorizontal: 7, paddingVertical: 2,
  },
  tagText: { fontSize: 9, fontWeight: '600' },
  arrow: { color: '#C8BEB4', fontSize: 22 },
});
