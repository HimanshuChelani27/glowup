import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert,
} from 'react-native';
import colors from '../../constants/colors';
import api from '../../api/client';
import RatingStars from '../../components/RatingStars';

export default function BookingFormScreen({ route, navigation }) {
  const { service, professional } = route.params;
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    if (!address) return Alert.alert('Error', 'Please enter your address');
    if (!date || !time) return Alert.alert('Error', 'Please enter date and time');

    const scheduledAt = new Date(`${date}T${time}:00`);
    if (isNaN(scheduledAt.getTime())) return Alert.alert('Error', 'Invalid date or time format');

    setLoading(true);
    try {
      const res = await api.post('/bookings/', {
        professional_id: professional.id,
        service_id: service.id,
        scheduled_at: scheduledAt.toISOString(),
        address,
        notes: notes || null,
      });
      navigation.navigate('BookingConfirm', { booking: res.data });
    } catch (e) {
      Alert.alert('Booking Failed', e.response?.data?.detail || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Booking Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Service</Text>
          <Text style={styles.value}>{service.name}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Professional</Text>
          <Text style={styles.value}>{professional.name}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Rating</Text>
          <RatingStars rating={professional.rating} size={14} />
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.label}>Duration</Text>
          <Text style={styles.value}>{service.duration_mins} min</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{'\u20B9'}{service.price}</Text>
        </View>
      </View>

      <Text style={styles.formTitle}>Appointment Details</Text>

      <Text style={styles.inputLabel}>Date *</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD (e.g. 2026-04-01)"
        placeholderTextColor={colors.textLight}
        value={date}
        onChangeText={setDate}
      />

      <Text style={styles.inputLabel}>Time *</Text>
      <TextInput
        style={styles.input}
        placeholder="HH:MM (e.g. 14:30)"
        placeholderTextColor={colors.textLight}
        value={time}
        onChangeText={setTime}
      />

      <Text style={styles.inputLabel}>Address *</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter your full address"
        placeholderTextColor={colors.textLight}
        value={address}
        onChangeText={setAddress}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.inputLabel}>Notes (optional)</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Any special instructions..."
        placeholderTextColor={colors.textLight}
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={2}
      />

      <TouchableOpacity
        style={[styles.bookBtn, loading && styles.btnDisabled]}
        onPress={handleBook}
        disabled={loading}
      >
        <Text style={styles.bookBtnText}>{loading ? 'Booking...' : `Confirm Booking \u00B7 \u20B9${service.price}`}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  summaryCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: { fontSize: 14, color: colors.textSecondary },
  value: { fontSize: 14, fontWeight: '600', color: colors.text },
  totalRow: { borderBottomWidth: 0, paddingTop: 12 },
  totalLabel: { fontSize: 16, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 20, fontWeight: '700', color: colors.primary },
  formTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 16 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 6 },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.text,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  bookBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  btnDisabled: { opacity: 0.7 },
  bookBtnText: { color: colors.white, fontSize: 17, fontWeight: '700' },
});
