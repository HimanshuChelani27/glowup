import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import colors from '../../constants/colors';
import api from '../../api/client';

export default function ServiceDetailScreen({ route, navigation }) {
  const { serviceId } = route.params;
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/services/${serviceId}`);
        setService(res.data);
      } catch (e) {
        console.log('Error:', e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [serviceId]);

  if (loading || !service) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.heroIcon}>{service.name.charAt(0)}</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.name}>{service.name}</Text>
          <View style={styles.tags}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{service.duration_mins} min</Text>
            </View>
            <View style={[styles.tag, { backgroundColor: colors.primaryLight }]}>
              <Text style={[styles.tagText, { color: colors.primary }]}>At Home</Text>
            </View>
          </View>
          <Text style={styles.desc}>{service.description}</Text>

          <Text style={styles.sectionTitle}>What's Included</Text>
          <View style={styles.included}>
            <Text style={styles.bullet}>{'\u2022'} Professional service at your doorstep</Text>
            <Text style={styles.bullet}>{'\u2022'} Premium quality products</Text>
            <Text style={styles.bullet}>{'\u2022'} Hygiene kit & sanitized equipment</Text>
            <Text style={styles.bullet}>{'\u2022'} {service.duration_mins} minutes session</Text>
          </View>

          <Text style={styles.sectionTitle}>Pricing</Text>
          <View style={styles.priceBox}>
            <Text style={styles.priceLabel}>Service Price</Text>
            <Text style={styles.priceValue}>{'\u20B9'}{service.price}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomPrice}>{'\u20B9'}{service.price}</Text>
          <Text style={styles.bottomDuration}>{service.duration_mins} min</Text>
        </View>
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => navigation.navigate('SelectProfessional', { service })}
        >
          <Text style={styles.bookBtnText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { paddingBottom: 100 },
  hero: {
    height: 200,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroIcon: { fontSize: 72, fontWeight: '800', color: colors.primary },
  body: { padding: 20 },
  name: { fontSize: 24, fontWeight: '700', color: colors.text, marginBottom: 12 },
  tags: { flexDirection: 'row', marginBottom: 16 },
  tag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 10,
  },
  tagText: { fontSize: 13, fontWeight: '600', color: '#1976D2' },
  desc: { fontSize: 15, color: colors.textSecondary, lineHeight: 22, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 12 },
  included: { marginBottom: 24 },
  bullet: { fontSize: 14, color: colors.textSecondary, lineHeight: 24 },
  priceBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  priceLabel: { fontSize: 16, color: colors.text },
  priceValue: { fontSize: 22, fontWeight: '700', color: colors.primary },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    elevation: 8,
  },
  bottomPrice: { fontSize: 22, fontWeight: '700', color: colors.text },
  bottomDuration: { fontSize: 13, color: colors.textSecondary },
  bookBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 32,
    paddingVertical: 14,
  },
  bookBtnText: { color: colors.white, fontSize: 16, fontWeight: '700' },
});
