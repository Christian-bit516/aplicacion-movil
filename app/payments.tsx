import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, CreditCard, DollarSign, Plus, ArrowUpRight, ArrowDownLeft, Trash2, Wallet } from 'lucide-react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';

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

export default function PaymentsScreen() {
  const [selectedMethod, setSelectedMethod] = useState(0);

  const balance = 247.50;

  const paymentMethods = [
    { id: 0, type: 'Visa', last4: '4521', expiry: '12/28', color: '#1a73e8' },
    { id: 1, type: 'Mastercard', last4: '8903', expiry: '06/27', color: '#eb001b' },
    { id: 2, type: 'Efectivo', last4: '', expiry: '', color: COLORS.success },
  ];

  const transactions = [
    { id: 1, title: 'Viaje a Aeropuerto', amount: -25.00, date: 'Hoy, 14:30', type: 'out' },
    { id: 2, title: 'Recarga de saldo', amount: 100.00, date: 'Hoy, 10:00', type: 'in' },
    { id: 3, title: 'Envío de paquete', amount: -12.00, date: 'Ayer, 18:45', type: 'out' },
    { id: 4, title: 'Ingreso por viaje', amount: 35.00, date: 'Ayer, 16:20', type: 'in' },
    { id: 5, title: 'Viaje al Centro', amount: -8.50, date: '17 Abr, 09:30', type: 'out' },
    { id: 6, title: 'Ingreso por envío', amount: 18.00, date: '16 Abr, 14:00', type: 'in' },
  ];

  const handleAddMethod = () => {
    Alert.alert('Agregar Método', 'Selecciona el tipo de método de pago a agregar.', [
      { text: 'Tarjeta de Crédito', onPress: () => Alert.alert('Éxito', 'Tarjeta agregada correctamente.') },
      { text: 'PayPal', onPress: () => Alert.alert('Éxito', 'PayPal vinculado correctamente.') },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  const handleDeleteMethod = (method: typeof paymentMethods[0]) => {
    if (method.type === 'Efectivo') return;
    Alert.alert(
      'Eliminar Método',
      `¿Deseas eliminar la tarjeta ${method.type} terminada en ${method.last4}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => Alert.alert('Eliminado', 'El método de pago ha sido eliminado.') },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ChevronLeft color={COLORS.text} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Pagos</Text>
          <View style={{ width: 44 }} />
        </Animated.View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Wallet Balance Card */}
          <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.walletCard}>
            <View style={styles.walletHeader}>
              <View style={styles.walletIconBg}>
                <Wallet color={COLORS.accent} size={24} />
              </View>
              <Text style={styles.walletLabel}>Saldo Disponible</Text>
            </View>
            <Text style={styles.walletBalance}>${balance.toFixed(2)}</Text>
            <Text style={styles.walletCurrency}>USD</Text>
            <View style={styles.walletActions}>
              <TouchableOpacity
                style={styles.walletActionBtn}
                onPress={() => Alert.alert('Recargar', 'Recarga procesada: +$50.00 USD a tu saldo.')}
              >
                <ArrowDownLeft color={COLORS.success} size={18} />
                <Text style={[styles.walletActionText, { color: COLORS.success }]}>Recargar</Text>
              </TouchableOpacity>
              <View style={styles.walletActionDivider} />
              <TouchableOpacity
                style={styles.walletActionBtn}
                onPress={() => Alert.alert('Retirar', 'Se ha procesado tu retiro de $100.00 USD.')}
              >
                <ArrowUpRight color={COLORS.gold} size={18} />
                <Text style={[styles.walletActionText, { color: COLORS.gold }]}>Retirar</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Payment Methods */}
          <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Métodos de Pago</Text>
              <TouchableOpacity onPress={handleAddMethod} style={styles.addButton}>
                <Plus color={COLORS.accent} size={20} />
              </TouchableOpacity>
            </View>
            {paymentMethods.map((method, i) => (
              <TouchableOpacity
                key={method.id}
                style={[styles.methodCard, selectedMethod === method.id && styles.methodCardActive]}
                onPress={() => setSelectedMethod(method.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.methodIcon, { backgroundColor: method.color + '20' }]}>
                  {method.type === 'Efectivo' ? (
                    <DollarSign color={method.color} size={22} />
                  ) : (
                    <CreditCard color={method.color} size={22} />
                  )}
                </View>
                <View style={styles.methodInfo}>
                  <Text style={styles.methodType}>{method.type}</Text>
                  {method.last4 ? (
                    <Text style={styles.methodDetails}>•••• {method.last4} · Exp {method.expiry}</Text>
                  ) : (
                    <Text style={styles.methodDetails}>Pago en efectivo al conductor</Text>
                  )}
                </View>
                {selectedMethod === method.id && (
                  <View style={styles.selectedDot} />
                )}
                {method.last4 ? (
                  <TouchableOpacity onPress={() => handleDeleteMethod(method)} style={styles.deleteBtn}>
                    <Trash2 color={COLORS.danger} size={16} />
                  </TouchableOpacity>
                ) : null}
              </TouchableOpacity>
            ))}
          </Animated.View>

          {/* Transaction History */}
          <Animated.View entering={FadeInDown.duration(500).delay(300)} style={styles.section}>
            <Text style={styles.sectionTitle}>Historial de Transacciones</Text>
            {transactions.map((tx) => (
              <View key={tx.id} style={styles.txRow}>
                <View style={[styles.txIcon, { backgroundColor: tx.type === 'in' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)' }]}>
                  {tx.type === 'in' ? (
                    <ArrowDownLeft color={COLORS.success} size={18} />
                  ) : (
                    <ArrowUpRight color={COLORS.danger} size={18} />
                  )}
                </View>
                <View style={styles.txInfo}>
                  <Text style={styles.txTitle}>{tx.title}</Text>
                  <Text style={styles.txDate}>{tx.date}</Text>
                </View>
                <Text style={[styles.txAmount, { color: tx.type === 'in' ? COLORS.success : COLORS.text }]}>
                  {tx.type === 'in' ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                </Text>
              </View>
            ))}
          </Animated.View>

          <View style={{ height: 40 }} />
        </ScrollView>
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
  scrollContent: { paddingHorizontal: 20 },

  // Wallet
  walletCard: {
    backgroundColor: COLORS.card, borderRadius: 24, padding: 24, marginTop: 8, marginBottom: 24,
    borderWidth: 1, borderColor: COLORS.accent,
  },
  walletHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  walletIconBg: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: 'rgba(44, 164, 202, 0.15)', justifyContent: 'center', alignItems: 'center',
    marginRight: 10,
  },
  walletLabel: { fontSize: 16, color: COLORS.textMuted, fontWeight: '600' },
  walletBalance: { fontSize: 44, fontWeight: '900', color: COLORS.text, lineHeight: 50 },
  walletCurrency: { fontSize: 16, color: COLORS.textMuted, fontWeight: '700', marginBottom: 20 },
  walletActions: {
    flexDirection: 'row', backgroundColor: COLORS.cardLight, borderRadius: 16, overflow: 'hidden',
  },
  walletActionBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 14, gap: 8,
  },
  walletActionText: { fontSize: 15, fontWeight: '700' },
  walletActionDivider: { width: 1, backgroundColor: COLORS.border },

  // Section
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginBottom: 14 },
  addButton: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.cardLight,
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
    marginBottom: 14,
  },

  // Methods
  methodCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card,
    borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: COLORS.border,
  },
  methodCardActive: { borderColor: COLORS.accent },
  methodIcon: {
    width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  methodInfo: { flex: 1 },
  methodType: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  methodDetails: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  selectedDot: {
    width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.accent, marginRight: 8,
  },
  deleteBtn: { padding: 8 },

  // Transactions
  txRow: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  txIcon: {
    width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  txInfo: { flex: 1 },
  txTitle: { fontSize: 15, fontWeight: '600', color: COLORS.text },
  txDate: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  txAmount: { fontSize: 16, fontWeight: '800' },
});
