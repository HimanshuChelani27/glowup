import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../constants/colors';

export default function ServiceCard({ service, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.iconBox}>
        <Text style={styles.iconText}>{service.name.charAt(0)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{service.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{service.description}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>{'\u20B9'}{service.price}</Text>
          <Text style={styles.duration}>{service.duration_mins} min</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  iconText: { fontSize: 22, fontWeight: '700', color: colors.primary },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 4 },
  desc: { fontSize: 13, color: colors.textSecondary, marginBottom: 8, lineHeight: 18 },
  row: { flexDirection: 'row', alignItems: 'center' },
  price: { fontSize: 16, fontWeight: '700', color: colors.primary, marginRight: 12 },
  duration: { fontSize: 13, color: colors.textSecondary },
});
