import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import colors from '../../constants/colors';
import api from '../../api/client';
import ProfessionalCard from '../../components/ProfessionalCard';

export default function SelectProfessionalScreen({ route, navigation }) {
  const { service } = route.params;
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/professionals/');
        setProfessionals(res.data);
      } catch (e) {
        console.log('Error:', e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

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
      data={professionals}
      keyExtractor={(item) => item.id.toString()}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>Choose a Professional</Text>
          <Text style={styles.subtitle}>For: {service.name} {'\u00B7'} {'\u20B9'}{service.price}</Text>
        </View>
      }
      renderItem={({ item }) => (
        <ProfessionalCard
          professional={item}
          onPress={() => navigation.navigate('BookingForm', { service, professional: item })}
        />
      )}
      ListEmptyComponent={
        <View style={styles.center}>
          <Text style={styles.empty}>No professionals available right now</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  header: { marginBottom: 20 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text },
  subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 4 },
  empty: { fontSize: 16, color: colors.textSecondary },
});
