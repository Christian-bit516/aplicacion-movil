import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Phone, Mail, MapPin, ChevronLeft, Camera, Star, Shield, Edit3, Check, Car, Bike } from 'lucide-react-native';
import { router } from 'expo-router';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';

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

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('Valentín');
  const [phone, setPhone] = useState('+52 1 555 123 4567');
  const [email, setEmail] = useState('valentin@motovia.com');
  const [address, setAddress] = useState('Col. Centro, Ciudad de México');

  const handleSave = () => {
    setIsEditing(false);
    Alert.alert('Perfil Actualizado', 'Tus datos han sido guardados correctamente.');
  };

  const stats = [
    { label: 'Viajes', value: '47' },
    { label: 'Calificación', value: '5.0' },
    { label: 'Meses', value: '6' },
  ];

  const vehicles = [
    { type: 'Motocicleta', model: 'Honda CB 300R', plate: 'ABC-123', icon: Bike, active: true },
    { type: 'Automóvil', model: 'Toyota Corolla 2023', plate: 'XYZ-789', icon: Car, active: false },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        {/* Header */}
        <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ChevronLeft color={COLORS.text} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Mi Perfil</Text>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => isEditing ? handleSave() : setIsEditing(true)}
          >
            {isEditing ? <Check color={COLORS.success} size={22} /> : <Edit3 color={COLORS.accent} size={22} />}
          </TouchableOpacity>
        </Animated.View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Avatar Section */}
          <Animated.View entering={FadeInDown.duration(500).delay(100)} style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>V</Text>
              </View>
              <TouchableOpacity style={styles.cameraButton}>
                <Camera color={COLORS.text} size={16} />
              </TouchableOpacity>
            </View>
            <Text style={styles.userName}>{name}</Text>
            <View style={styles.verifiedBadge}>
              <Shield color={COLORS.success} size={14} fill={COLORS.success} />
              <Text style={styles.verifiedText}>Verificado</Text>
            </View>
          </Animated.View>

          {/* Stats */}
          <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.statsRow}>
            {stats.map((stat, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </Animated.View>

          {/* Personal Info */}
          <Animated.View entering={FadeInDown.duration(500).delay(300)} style={styles.section}>
            <Text style={styles.sectionTitle}>Información Personal</Text>
            <View style={styles.infoCard}>
              <View style={styles.infoRow}>
                <View style={styles.infoIconBg}>
                  <User color={COLORS.accent} size={18} />
                </View>
                {isEditing ? (
                  <TextInput style={styles.infoInput} value={name} onChangeText={setName} placeholderTextColor={COLORS.textMuted} />
                ) : (
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>Nombre</Text>
                    <Text style={styles.infoValue}>{name}</Text>
                  </View>
                )}
              </View>
              <View style={styles.infoSeparator} />
              <View style={styles.infoRow}>
                <View style={styles.infoIconBg}>
                  <Phone color={COLORS.accent} size={18} />
                </View>
                {isEditing ? (
                  <TextInput style={styles.infoInput} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholderTextColor={COLORS.textMuted} />
                ) : (
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>Teléfono</Text>
                    <Text style={styles.infoValue}>{phone}</Text>
                  </View>
                )}
              </View>
              <View style={styles.infoSeparator} />
              <View style={styles.infoRow}>
                <View style={styles.infoIconBg}>
                  <Mail color={COLORS.accent} size={18} />
                </View>
                {isEditing ? (
                  <TextInput style={styles.infoInput} value={email} onChangeText={setEmail} keyboardType="email-address" placeholderTextColor={COLORS.textMuted} />
                ) : (
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>Email</Text>
                    <Text style={styles.infoValue}>{email}</Text>
                  </View>
                )}
              </View>
              <View style={styles.infoSeparator} />
              <View style={styles.infoRow}>
                <View style={styles.infoIconBg}>
                  <MapPin color={COLORS.accent} size={18} />
                </View>
                {isEditing ? (
                  <TextInput style={styles.infoInput} value={address} onChangeText={setAddress} placeholderTextColor={COLORS.textMuted} />
                ) : (
                  <View style={styles.infoTextContainer}>
                    <Text style={styles.infoLabel}>Dirección</Text>
                    <Text style={styles.infoValue}>{address}</Text>
                  </View>
                )}
              </View>
            </View>
          </Animated.View>

          {/* Vehicles */}
          <Animated.View entering={FadeInDown.duration(500).delay(400)} style={styles.section}>
            <Text style={styles.sectionTitle}>Mis Vehículos</Text>
            {vehicles.map((v, i) => {
              const Icon = v.icon;
              return (
                <View key={i} style={[styles.vehicleCard, v.active && styles.vehicleCardActive]}>
                  <View style={styles.vehicleIconBg}>
                    <Icon color={v.active ? COLORS.accent : COLORS.textMuted} size={24} />
                  </View>
                  <View style={styles.vehicleInfo}>
                    <Text style={styles.vehicleType}>{v.type}</Text>
                    <Text style={styles.vehicleModel}>{v.model}</Text>
                    <Text style={styles.vehiclePlate}>{v.plate}</Text>
                  </View>
                  {v.active && (
                    <View style={styles.activeBadge}>
                      <Text style={styles.activeBadgeText}>Activo</Text>
                    </View>
                  )}
                </View>
              );
            })}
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
  editButton: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.card, justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
  },
  scrollContent: { paddingHorizontal: 20 },
  avatarSection: { alignItems: 'center', paddingVertical: 24 },
  avatarContainer: { position: 'relative' },
  avatar: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: COLORS.cardLight, justifyContent: 'center', alignItems: 'center',
    borderWidth: 3, borderColor: COLORS.accent,
  },
  avatarText: { fontSize: 40, fontWeight: '900', color: COLORS.accent },
  cameraButton: {
    position: 'absolute', bottom: 0, right: 0,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center',
  },
  userName: { fontSize: 24, fontWeight: '800', color: COLORS.text, marginTop: 14 },
  verifiedBadge: {
    flexDirection: 'row', alignItems: 'center', marginTop: 8,
    backgroundColor: 'rgba(16, 185, 129, 0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20,
  },
  verifiedText: { color: COLORS.success, fontSize: 13, fontWeight: '700', marginLeft: 6 },
  statsRow: {
    flexDirection: 'row', backgroundColor: COLORS.card,
    borderRadius: 20, padding: 20, marginBottom: 24,
    borderWidth: 1, borderColor: COLORS.border,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '900', color: COLORS.text },
  statLabel: { fontSize: 13, color: COLORS.textMuted, marginTop: 4, fontWeight: '600' },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginBottom: 14 },
  infoCard: {
    backgroundColor: COLORS.card, borderRadius: 20, padding: 4,
    borderWidth: 1, borderColor: COLORS.border,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  infoIconBg: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: 'rgba(44, 164, 202, 0.1)', justifyContent: 'center', alignItems: 'center',
    marginRight: 14,
  },
  infoTextContainer: { flex: 1 },
  infoLabel: { fontSize: 12, color: COLORS.textMuted, fontWeight: '600', marginBottom: 2 },
  infoValue: { fontSize: 16, color: COLORS.text, fontWeight: '600' },
  infoInput: {
    flex: 1, fontSize: 16, color: COLORS.text, fontWeight: '600',
    backgroundColor: COLORS.cardLight, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8,
  },
  infoSeparator: { height: 1, backgroundColor: COLORS.border, marginLeft: 70 },
  vehicleCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.card, borderRadius: 20, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.border,
  },
  vehicleCardActive: { borderColor: COLORS.accent },
  vehicleIconBg: {
    width: 52, height: 52, borderRadius: 16,
    backgroundColor: COLORS.cardLight, justifyContent: 'center', alignItems: 'center',
    marginRight: 14,
  },
  vehicleInfo: { flex: 1 },
  vehicleType: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  vehicleModel: { fontSize: 14, color: COLORS.textMuted, marginTop: 2 },
  vehiclePlate: { fontSize: 13, color: COLORS.accent, fontWeight: '700', marginTop: 4 },
  activeBadge: {
    backgroundColor: 'rgba(44, 164, 202, 0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10,
  },
  activeBadgeText: { color: COLORS.accent, fontSize: 12, fontWeight: '700' },
});
