import React from 'react';
import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import colors from '../constants/colors';

const iconMap = {
  spa: '\uD83E\uDDD6',
  cut: '\u2702\uFE0F',
  leaf: '\uD83C\uDF43',
  hand: '\uD83D\uDC85',
  star: '\u2B50',
  heart: '\uD83D\uDC86',
  gift: '\uD83C\uDF81',
  user: '\uD83D\uDC68',
  brush: '\uD83C\uDFA8',
  eye: '\uD83D\uDC41\uFE0F',
};

export default function CategoryChip({ category, onPress }) {
  return (
    <TouchableOpacity style={styles.chip} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>{iconMap[category.icon] || '\uD83D\uDC8E'}</Text>
      </View>
      <Text style={styles.label} numberOfLines={2}>{category.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    width: 90,
    alignItems: 'center',
    marginRight: 12,
    marginBottom: 12,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: { fontSize: 28 },
  label: { fontSize: 12, color: colors.text, textAlign: 'center', fontWeight: '500' },
});
