import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors';

export default function RatingStars({ rating, size = 14 }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <View style={styles.container}>
      {[...Array(5)].map((_, i) => (
        <Text key={i} style={[styles.star, { fontSize: size }]}>
          {i < fullStars ? '\u2605' : i === fullStars && hasHalf ? '\u2605' : '\u2606'}
        </Text>
      ))}
      <Text style={[styles.text, { fontSize: size - 2 }]}>{rating.toFixed(1)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  star: { color: colors.star, marginRight: 1 },
  text: { color: colors.textSecondary, marginLeft: 4 },
});
