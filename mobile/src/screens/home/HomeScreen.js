import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TextInput, ActivityIndicator, TouchableOpacity, RefreshControl,
} from 'react-native';
import colors from '../../constants/colors';
import api from '../../api/client';
import CategoryChip from '../../components/CategoryChip';
import ServiceCard from '../../components/ServiceCard';
import { useAuth } from '../../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const [catRes, svcRes] = await Promise.all([
        api.get('/services/categories'),
        api.get('/services/'),
      ]);
      setCategories(catRes.data);
      setFeatured(svcRes.data.slice(0, 6));
    } catch (e) {
      console.log('Error fetching home data:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSearch = () => {
    if (search.trim()) {
      navigation.navigate('ServiceList', { search: search.trim() });
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchData(); }} colors={[colors.primary]} />}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'there'} \uD83D\uDC4B</Text>
          <Text style={styles.subtitle}>What service do you need today?</Text>
        </View>
      </View>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for services..."
          placeholderTextColor={colors.textLight}
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>First Booking Offer</Text>
        <Text style={styles.bannerText}>Get 30% OFF on your first beauty service at home!</Text>
        <TouchableOpacity style={styles.bannerBtn}>
          <Text style={styles.bannerBtnText}>Book Now</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
        {categories.map((cat) => (
          <CategoryChip
            key={cat.id}
            category={cat}
            onPress={() => navigation.navigate('ServiceList', { categoryId: cat.id, categoryName: cat.name })}
          />
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Popular Services</Text>
      {featured.map((svc) => (
        <ServiceCard
          key={svc.id}
          service={svc}
          onPress={() => navigation.navigate('ServiceDetail', { serviceId: svc.id })}
        />
      ))}

      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  greeting: { fontSize: 24, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 15, color: colors.textSecondary, marginTop: 4 },
  searchBox: { paddingHorizontal: 20, marginBottom: 16 },
  searchInput: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  banner: {
    marginHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  bannerTitle: { fontSize: 20, fontWeight: '700', color: colors.white, marginBottom: 6 },
  bannerText: { fontSize: 14, color: 'rgba(255,255,255,0.85)', marginBottom: 14, lineHeight: 20 },
  bannerBtn: { backgroundColor: colors.white, borderRadius: 8, paddingVertical: 10, paddingHorizontal: 20, alignSelf: 'flex-start' },
  bannerBtnText: { color: colors.primary, fontWeight: '700', fontSize: 14 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: colors.text, paddingHorizontal: 20, marginBottom: 14 },
  catRow: { paddingLeft: 20, marginBottom: 24 },
});
