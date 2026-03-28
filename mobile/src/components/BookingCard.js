import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import colors from '../constants/colors';

const statusColors = {
  pending: '#FF9800',
  confirmed: '#2196F3',
  in_progress: '#9C27B0',
  completed: '#4CAF50',
  cancelled: '#F44336',
};

export default function BookingCard({ booking, onPress, showCustomer }) {
  const statusColor = statusColors[booking.status] || colors.textSecondary;
  const date = new Date(booking.scheduled_at);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {showCustomer && (
        <Text style={styles.customer}>Customer: {booking.customer_name || 'Unknown'}</Text>
      )}
      <View style={styles.header}>
        <Text style={styles.service}>{booking.service_name || 'Service'}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>
            {booking.status.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      </View>
      <Text style={styles.professional}>By: {booking.professional_name || 'Professional'}</Text>
      <View style={styles.footer}>
        <Text style={styles.date}>
          {date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          {' \u00B7 '}
          {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
        </Text>
        <Text style={styles.price}>{'\u20B9'}{booking.total_price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  customer: { fontSize: 13, fontWeight: '700', color: colors.primary, marginBottom: 6 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  service: { fontSize: 16, fontWeight: '600', color: colors.text, flex: 1 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 11, fontWeight: '700' },
  professional: { fontSize: 14, color: colors.textSecondary, marginBottom: 8 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  date: { fontSize: 13, color: colors.textSecondary },
  price: { fontSize: 16, fontWeight: '700', color: colors.primary },
});
