import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import colors from '../../constants/colors';
import api from '../../api/client';
import ServiceCard from '../../components/ServiceCard';

export default function ServiceListScreen({ route, navigation }) {
  const { categoryId, categoryName, search } = route.params || {};
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const params = {};
        if (categoryId) params.category_id = categoryId;
        if (search) params.search = search;
        const res = await api.get('/services/', { params });
        setServices(res.data);
      } catch (e) {
        console.log('Error fetching services:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, [categoryId, search]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: categoryName || (search ? `Results: "${search}"` : 'Services'),
    });
  }, [navigation, categoryName, search]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.list}
      data={services}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <ServiceCard
          service={item}
          onPress={() => navigation.navigate('ServiceDetail', { serviceId: item.id })}
        />
      )}
      ListEmptyComponent={
        <View style={styles.center}>
          <Text style={styles.empty}>No services found</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  empty: { fontSize: 16, color: colors.textSecondary },
});
