import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Package, MapPin, Clock, Star, CheckCircle, XCircle, Navigation } from 'lucide-react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeIn, FadeInRight } from 'react-native-reanimated';

const COLORS = {
  background: '#050A0F',
  card: '#0A141D',
  cardLight: '#142534',
  accent: '#2CA4CA',
  text: '#FFFFFF',
  textMuted: '#8B9BB4',
  success: '#10b981',
  danger: '#ef4444',
  border: '#1A2F45',
  gold: '#f59e0b',
};

const trips = [
  {
    id: '1', date: 'Hoy', time: '14:30',
    from: 'Col. Centro, Av. Reforma 234', to: 'Aeropuerto Internacional T2',
    price: 25, distance: '15.2 km', duration: '38 min',
    driver: 'Carlos M.', rating: 4.9, status: 'completed',
    vehicle: 'Toyota Corolla',
  },
  {
    id: '2', date: 'Hoy', time: '10:15',
    from: 'Oficinas Corp., Piso 12', to: 'Sucursal Norte, Local B4',
    price: 12, distance: '4.8 km', duration: '15 min',
    driver: 'Ana P.', rating: 5.0, status: 'completed',
    vehicle: 'Honda CB 300R',
  },
  {
    id: '3', date: 'Ayer', time: '18:45',
    from: 'Supermercado La Comer', to: 'Col. Narvarte, Calle 23 #45',
    price: 8.50, distance: '3.1 km', duration: '12 min',
    driver: 'Luis D.', rating: 4.7, status: 'completed',
    vehicle: 'Motocicleta',
  },
  {
    id: '4', date: 'Ayer', time: '09:00',
    from: 'Casa', to: 'Oficinas Corp., Piso 12',
    price: 15, distance: '7.5 km', duration: '22 min',
    driver: 'María G.', rating: 4.8, status: 'completed',
    vehicle: 'Nissan Versa',
  },
  {
    id: '5', date: '17 Abr', time: '16:30',
    from: 'Plaza Satélite', to: 'Col. Polanco, Miguel de Cervantes 12',
    price: 18, distance: '9.3 km', duration: '28 min',
    driver: 'Pedro R.', rating: 4.5, status: 'cancelled',
    vehicle: 'Auto',
  },
  {
    id: '6', date: '16 Abr', time: '12:00',
    from: 'Farmacia del Ahorro', to: 'Hospital General',
    price: 6, distance: '2.1 km', duration: '8 min',
    driver: 'Sofía L.', rating: 5.0, status: 'completed',
    vehicle: 'Motocicleta',
  },
];

export default function HistoryScreen() {
  const completedTrips = trips.filter(t => t.status === 'completed');
  const totalSpent = completedTrips.reduce((sum, t) => sum + t.price, 0);

  const renderTrip = ({ item, index }: { item: typeof trips[0]; index: number }) => (
    <Animated.View entering={FadeInRight.delay(index * 80).duration(400)} style={styles.tripCard}>
      <View style={styles.tripHeader}>
        <View style={styles.tripDateBadge}>
          <Text style={styles.tripDate}>{item.date}</Text>
          <Text style={styles.tripTime}>{item.time}</Text>
        </View>
        <View style={styles.tripPriceContainer}>
          <Text style={styles.tripPrice}>${item.price.toFixed(2)}</Text>
          {item.status === 'cancelled' ? (
            <View style={styles.cancelledBadge}>
              <XCircle color={COLORS.danger} size={12} />
              <Text style={styles.cancelledText}>Cancelado</Text>
            </View>
          ) : (
            <View style={styles.completedBadge}>
              <CheckCircle color={COLORS.success} size={12} />
              <Text style={styles.completedText}>Completado</Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.routeContainer}>
        <View style={styles.routeTimeline}>
          <View style={styles.routeDotStart} />
          <View style={styles.routeLine} />
          <View style={styles.routeDotEnd} />
        </View>
        <View style={styles.routeTexts}>
          <Text style={styles.routeFrom} numberOfLines={1}>{item.from}</Text>
          <Text style={styles.routeTo} numberOfLines={1}>{item.to}</Text>
        </View>
      </View>

      <View style={styles.tripFooter}>
        <View style={styles.tripMeta}>
          <View style={styles.metaItem}>
            <Navigation color={COLORS.accent} size={13} />
            <Text style={styles.metaText}>{item.distance}</Text>
          </View>
          <View style={styles.metaItem}>
            <Clock color={COLORS.accent} size={13} />
            <Text style={styles.metaText}>{item.duration}</Text>
          </View>
        </View>
        <View style={styles.driverMini}>
          <Text style={styles.driverMiniName}>{item.driver}</Text>
          <Star color={COLORS.gold} size={12} fill={COLORS.gold} />
          <Text style={styles.driverMiniRating}>{item.rating}</Text>
        </View>
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ChevronLeft color={COLORS.text} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Historial</Text>
          <View style={{ width: 44 }} />
        </Animated.View>

        {/* Summary Stats */}
        <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{completedTrips.length}</Text>
            <Text style={styles.summaryLabel}>Viajes</Text>
          </View>
          <View style={[styles.summaryCard, styles.summaryCardAccent]}>
            <Text style={[styles.summaryValue, { color: COLORS.accent }]}>${totalSpent.toFixed(0)}</Text>
            <Text style={styles.summaryLabel}>Gastado</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>4.9</Text>
            <Text style={styles.summaryLabel}>Promedio</Text>
          </View>
        </Animated.View>

        <FlatList
          data={trips}
          keyExtractor={(item) => item.id}
          renderItem={renderTrip}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  backButton: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.card, justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.text },

  summaryRow: {
    flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 16,
  },
  summaryCard: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: 16, padding: 16,
    alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  summaryCardAccent: { borderColor: COLORS.accent },
  summaryValue: { fontSize: 22, fontWeight: '900', color: COLORS.text },
  summaryLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600', marginTop: 4 },

  listContent: { paddingHorizontal: 20, paddingBottom: 40 },

  tripCard: {
    backgroundColor: COLORS.card, borderRadius: 20, padding: 18, marginBottom: 14,
    borderWidth: 1, borderColor: COLORS.border,
  },
  tripHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16,
  },
  tripDateBadge: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tripDate: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  tripTime: { fontSize: 13, color: COLORS.textMuted, fontWeight: '500' },
  tripPriceContainer: { alignItems: 'flex-end' },
  tripPrice: { fontSize: 20, fontWeight: '900', color: COLORS.text, marginBottom: 4 },
  completedBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  completedText: { fontSize: 11, color: COLORS.success, fontWeight: '700' },
  cancelledBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cancelledText: { fontSize: 11, color: COLORS.danger, fontWeight: '700' },

  routeContainer: {
    flexDirection: 'row', backgroundColor: COLORS.cardLight, borderRadius: 14, padding: 14, marginBottom: 14,
  },
  routeTimeline: { width: 14, alignItems: 'center', marginRight: 12, paddingVertical: 4 },
  routeDotStart: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.accent },
  routeLine: { width: 2, flex: 1, backgroundColor: COLORS.border, marginVertical: 4 },
  routeDotEnd: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.danger },
  routeTexts: { flex: 1, justifyContent: 'space-between', paddingVertical: 2 },
  routeFrom: { fontSize: 14, color: COLORS.text, fontWeight: '600', marginBottom: 12 },
  routeTo: { fontSize: 14, color: COLORS.textMuted, fontWeight: '500' },

  tripFooter: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  tripMeta: { flexDirection: 'row', gap: 12 },
  metaItem: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: COLORS.cardLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
  },
  metaText: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600' },
  driverMini: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  driverMiniName: { fontSize: 13, color: COLORS.textMuted, fontWeight: '600' },
  driverMiniRating: { fontSize: 12, color: COLORS.gold, fontWeight: '700' },
});
