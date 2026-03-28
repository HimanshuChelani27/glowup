import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../constants/colors';
import RatingStars from './RatingStars';

export default function ProfessionalCard({ professional, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{professional.name.charAt(0)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{professional.name}</Text>
        <Text style={styles.bio} numberOfLines={2}>{professional.bio}</Text>
        <View style={styles.row}>
          <RatingStars rating={professional.rating} size={13} />
          <Text style={styles.jobs}> · {professional.total_jobs} jobs</Text>
        </View>
        {professional.verified && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Verified</Text>
          </View>
        )}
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
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: { fontSize: 22, fontWeight: '700', color: colors.primary },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: 3 },
  bio: { fontSize: 13, color: colors.textSecondary, marginBottom: 6, lineHeight: 18 },
  row: { flexDirection: 'row', alignItems: 'center' },
  jobs: { fontSize: 12, color: colors.textSecondary },
  badge: {
    backgroundColor: colors.success,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  badgeText: { color: colors.white, fontSize: 11, fontWeight: '600' },
});
