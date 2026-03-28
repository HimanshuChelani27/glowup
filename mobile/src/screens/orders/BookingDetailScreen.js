import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, TextInput,
} from 'react-native';
import colors from '../../constants/colors';
import api from '../../api/client';

export default function BookingDetailScreen({ route, navigation }) {
  const { bookingId } = route.params;
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewRating, setReviewRating] = useState('5');
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/bookings/${bookingId}`);
        setBooking(res.data);
      } catch (e) {
        console.log('Error:', e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [bookingId]);

  const handleCancel = async () => {
    Alert.alert('Cancel Booking', 'Are you sure you want to cancel?', [
      { text: 'No' },
      {
        text: 'Yes, Cancel',
        style: 'destructive',
        onPress: async () => {
          try {
            const res = await api.patch(`/bookings/${bookingId}/status`, { status: 'cancelled' });
            setBooking(res.data);
          } catch (e) {
            Alert.alert('Error', 'Could not cancel booking');
          }
        },
      },
    ]);
  };

  const handleReview = async () => {
    const rating = parseFloat(reviewRating);
    if (isNaN(rating) || rating < 1 || rating > 5) return Alert.alert('Error', 'Rating must be 1-5');
    setSubmitting(true);
    try {
      await api.post('/reviews/', {
        booking_id: bookingId,
        rating,
        comment: reviewComment || null,
      });
      Alert.alert('Thank You!', 'Your review has been submitted');
      setBooking({ ...booking, _reviewed: true });
    } catch (e) {
      Alert.alert('Error', e.response?.data?.detail || 'Could not submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !booking) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const date = new Date(booking.scheduled_at);
  const canCancel = ['pending', 'confirmed'].includes(booking.status);
  const canReview = booking.status === 'completed' && !booking._reviewed;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.service}>{booking.service_name}</Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Status: </Text>
          <Text style={[styles.status, { color: booking.status === 'cancelled' ? colors.error : colors.success }]}>
            {booking.status.replace('_', ' ').toUpperCase()}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Professional</Text>
          <Text style={styles.value}>{booking.professional_name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Date</Text>
          <Text style={styles.value}>
            {date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Time</Text>
          <Text style={styles.value}>
            {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Address</Text>
          <Text style={[styles.value, { flex: 1, textAlign: 'right' }]}>{booking.address}</Text>
        </View>
        {booking.notes && (
          <View style={styles.row}>
            <Text style={styles.label}>Notes</Text>
            <Text style={[styles.value, { flex: 1, textAlign: 'right' }]}>{booking.notes}</Text>
          </View>
        )}
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{'\u20B9'}{booking.total_price}</Text>
        </View>
      </View>

      {canCancel && (
        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
          <Text style={styles.cancelBtnText}>Cancel Booking</Text>
        </TouchableOpacity>
      )}

      {canReview && (
        <View style={styles.reviewBox}>
          <Text style={styles.reviewTitle}>Rate your experience</Text>
          <TextInput
            style={styles.input}
            placeholder="Rating (1-5)"
            placeholderTextColor={colors.textLight}
            keyboardType="numeric"
            value={reviewRating}
            onChangeText={setReviewRating}
          />
          <TextInput
            style={[styles.input, { minHeight: 80, textAlignVertical: 'top' }]}
            placeholder="Write a review (optional)"
            placeholderTextColor={colors.textLight}
            value={reviewComment}
            onChangeText={setReviewComment}
            multiline
          />
          <TouchableOpacity
            style={[styles.submitBtn, submitting && { opacity: 0.7 }]}
            onPress={handleReview}
            disabled={submitting}
          >
            <Text style={styles.submitBtnText}>{submitting ? 'Submitting...' : 'Submit Review'}</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 20,
  },
  service: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 8 },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  statusLabel: { fontSize: 14, color: colors.textSecondary },
  status: { fontSize: 14, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: { fontSize: 14, color: colors.textSecondary },
  value: { fontSize: 14, fontWeight: '600', color: colors.text },
  totalLabel: { fontSize: 16, fontWeight: '700', color: colors.text },
  totalValue: { fontSize: 22, fontWeight: '700', color: colors.primary },
  cancelBtn: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.error,
    marginBottom: 20,
  },
  cancelBtnText: { color: colors.error, fontSize: 16, fontWeight: '600' },
  reviewBox: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reviewTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 14 },
  input: {
    backgroundColor: colors.background,
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: colors.text,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  submitBtnText: { color: colors.white, fontSize: 16, fontWeight: '700' },
});
