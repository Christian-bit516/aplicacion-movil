import { StyleSheet, View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Package, CheckCircle, Clock } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function ActivityScreen() {
  const activities = [
    { id: '1', type: 'Entrega Completada', date: 'Hoy, 14:30', price: '$12', address: 'Av. Principal 123', status: 'completed' },
    { id: '2', type: 'Envío de Documentos', date: 'Ayer, 09:15', price: '$8', address: 'Oficina Central', status: 'completed' },
    { id: '3', type: 'Paquete Pendiente', date: '12 Oct, 16:45', price: '$15', address: 'Sucursal Norte', status: 'pending' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View entering={FadeInDown.duration(400).springify()} style={styles.content}>
        <Text style={styles.headerTitle}>Actividad Reciente</Text>
      
      <FlatList
        data={activities}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.typeContainer}>
                <Package color="#2CA4CA" size={20} />
                <Text style={styles.typeText}>{item.type}</Text>
              </View>
              <Text style={styles.priceText}>{item.price}</Text>
            </View>
            
            <View style={styles.addressContainer}>
              <Text style={styles.addressText}>{item.address}</Text>
            </View>
            
            <View style={styles.cardFooter}>
              <Text style={styles.dateText}>{item.date}</Text>
              <View style={styles.statusContainer}>
                {item.status === 'completed' ? (
                  <>
                    <CheckCircle color="#10b981" size={16} />
                    <Text style={[styles.statusText, { color: '#10b981' }]}>Completado</Text>
                  </>
                ) : (
                  <>
                    <Clock color="#f59e0b" size={16} />
                    <Text style={[styles.statusText, { color: '#f59e0b' }]}>Pendiente</Text>
                  </>
                )}
              </View>
            </View>
          </View>
        )}
      />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050A0F',
  },
  content: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  listContainer: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#0A141D',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1A2F45',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  priceText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2CA4CA',
  },
  addressContainer: {
    marginBottom: 16,
  },
  addressText: {
    fontSize: 15,
    color: '#8B9BB4',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#1A2F45',
    paddingTop: 12,
  },
  dateText: {
    fontSize: 14,
    color: '#8B9BB4',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
});
