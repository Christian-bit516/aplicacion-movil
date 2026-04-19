import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ShieldCheck, MapPin, Phone, AlertTriangle, Eye, EyeOff, Lock, Fingerprint, Users, Bell } from 'lucide-react-native';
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

export default function SecurityScreen() {
  const [shareLocation, setShareLocation] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [rideAlerts, setRideAlerts] = useState(true);

  const emergencyContacts = [
    { name: 'Mamá', phone: '+52 1 555 111 2233' },
    { name: 'Papá', phone: '+52 1 555 444 5566' },
  ];

  const handleAddEmergencyContact = () => {
    Alert.alert('Agregar Contacto', 'Se ha abierto la agenda para seleccionar un contacto de emergencia.', [
      { text: 'Aceptar' },
    ]);
  };

  const handleSOS = () => {
    Alert.alert(
      '🚨 SOS Emergencia',
      '¿Estás seguro de que deseas enviar una alerta de emergencia? Se compartirá tu ubicación en tiempo real con tus contactos de emergencia y las autoridades.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'ENVIAR SOS',
          style: 'destructive',
          onPress: () => Alert.alert('SOS Enviado', 'Tu ubicación ha sido compartida con tus contactos de emergencia y se ha notificado a las autoridades locales.'),
        },
      ]
    );
  };

  const handleChangePassword = () => {
    Alert.alert('Cambiar Contraseña', 'Se ha enviado un enlace de restablecimiento de contraseña a tu email registrado.');
  };

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <Animated.View entering={FadeIn.duration(400)} style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ChevronLeft color={COLORS.text} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Seguridad</Text>
          <View style={{ width: 44 }} />
        </Animated.View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* SOS Button */}
          <Animated.View entering={FadeInDown.duration(500).delay(100)}>
            <TouchableOpacity style={styles.sosCard} onPress={handleSOS} activeOpacity={0.8}>
              <View style={styles.sosIcon}>
                <AlertTriangle color="#fff" size={28} />
              </View>
              <View style={styles.sosInfo}>
                <Text style={styles.sosTitle}>Botón de Emergencia</Text>
                <Text style={styles.sosSubtitle}>Presiona para enviar alerta SOS inmediata</Text>
              </View>
            </TouchableOpacity>
          </Animated.View>

          {/* Security Settings */}
          <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.section}>
            <Text style={styles.sectionTitle}>Configuración de Seguridad</Text>
            <View style={styles.settingsCard}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: 'rgba(44, 164, 202, 0.1)' }]}>
                    <MapPin color={COLORS.accent} size={18} />
                  </View>
                  <View>
                    <Text style={styles.settingLabel}>Compartir Ubicación</Text>
                    <Text style={styles.settingDesc}>Con contactos de emergencia</Text>
                  </View>
                </View>
                <Switch
                  value={shareLocation}
                  onValueChange={setShareLocation}
                  trackColor={{ false: COLORS.border, true: COLORS.accent }}
                  thumbColor="#fff"
                />
              </View>
              <View style={styles.settingSeparator} />

              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                    <Fingerprint color={COLORS.success} size={18} />
                  </View>
                  <View>
                    <Text style={styles.settingLabel}>Biometría</Text>
                    <Text style={styles.settingDesc}>Face ID / Huella digital</Text>
                  </View>
                </View>
                <Switch
                  value={biometricEnabled}
                  onValueChange={setBiometricEnabled}
                  trackColor={{ false: COLORS.border, true: COLORS.success }}
                  thumbColor="#fff"
                />
              </View>
              <View style={styles.settingSeparator} />

              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
                    <Lock color={COLORS.gold} size={18} />
                  </View>
                  <View>
                    <Text style={styles.settingLabel}>Verificación en 2 Pasos</Text>
                    <Text style={styles.settingDesc}>Código SMS al iniciar sesión</Text>
                  </View>
                </View>
                <Switch
                  value={twoFactor}
                  onValueChange={setTwoFactor}
                  trackColor={{ false: COLORS.border, true: COLORS.gold }}
                  thumbColor="#fff"
                />
              </View>
              <View style={styles.settingSeparator} />

              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: 'rgba(44, 164, 202, 0.1)' }]}>
                    <Bell color={COLORS.accent} size={18} />
                  </View>
                  <View>
                    <Text style={styles.settingLabel}>Alertas de Viaje</Text>
                    <Text style={styles.settingDesc}>Notificar desvíos de ruta</Text>
                  </View>
                </View>
                <Switch
                  value={rideAlerts}
                  onValueChange={setRideAlerts}
                  trackColor={{ false: COLORS.border, true: COLORS.accent }}
                  thumbColor="#fff"
                />
              </View>
            </View>
          </Animated.View>

          {/* Emergency Contacts */}
          <Animated.View entering={FadeInDown.duration(500).delay(300)} style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Contactos de Emergencia</Text>
            </View>
            {emergencyContacts.map((contact, i) => (
              <View key={i} style={styles.contactCard}>
                <View style={styles.contactAvatar}>
                  <Users color={COLORS.accent} size={18} />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactPhone}>{contact.phone}</Text>
                </View>
                <TouchableOpacity
                  style={styles.callBtn}
                  onPress={() => Alert.alert('Llamando', `Conectando con ${contact.name}...`)}
                >
                  <Phone color={COLORS.success} size={16} />
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity style={styles.addContactBtn} onPress={handleAddEmergencyContact}>
              <Text style={styles.addContactText}>+ Agregar Contacto</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Password */}
          <Animated.View entering={FadeInDown.duration(500).delay(400)} style={styles.section}>
            <Text style={styles.sectionTitle}>Cuenta</Text>
            <TouchableOpacity style={styles.actionCard} onPress={handleChangePassword}>
              <View style={[styles.settingIcon, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
                <Lock color={COLORS.danger} size={18} />
              </View>
              <Text style={styles.actionText}>Cambiar Contraseña</Text>
            </TouchableOpacity>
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

  // SOS
  sosCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.12)', borderRadius: 20, padding: 20,
    marginTop: 8, marginBottom: 24,
    borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  sosIcon: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.danger, justifyContent: 'center', alignItems: 'center',
    marginRight: 16,
  },
  sosInfo: { flex: 1 },
  sosTitle: { fontSize: 18, fontWeight: '800', color: COLORS.danger },
  sosSubtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },

  // Section
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginBottom: 14 },

  // Settings
  settingsCard: {
    backgroundColor: COLORS.card, borderRadius: 20, padding: 4,
    borderWidth: 1, borderColor: COLORS.border,
  },
  settingRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  settingIcon: {
    width: 40, height: 40, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  settingLabel: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  settingDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  settingSeparator: { height: 1, backgroundColor: COLORS.border, marginLeft: 70 },

  // Contacts
  contactCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 10,
    borderWidth: 1, borderColor: COLORS.border,
  },
  contactAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.cardLight, justifyContent: 'center', alignItems: 'center',
    marginRight: 14,
  },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  contactPhone: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
  callBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.1)', justifyContent: 'center', alignItems: 'center',
  },
  addContactBtn: {
    backgroundColor: COLORS.cardLight, borderRadius: 16, padding: 16,
    alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed',
  },
  addContactText: { fontSize: 15, fontWeight: '700', color: COLORS.accent },

  // Action
  actionCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.card, borderRadius: 16, padding: 16,
    borderWidth: 1, borderColor: COLORS.border,
  },
  actionText: { fontSize: 15, fontWeight: '700', color: COLORS.text, marginLeft: 14 },
});
