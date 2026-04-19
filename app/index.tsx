import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Dimensions, KeyboardAvoidingView, Platform, Image, TouchableWithoutFeedback, Keyboard, ScrollView as NativeScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScanFace, Phone, Lock, ChevronRight, Fingerprint, User } from 'lucide-react-native';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';
import { router } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';

const { width, height } = Dimensions.get('window');

const COLORS = {
  background: '#050A0F',
  card: '#0A141D',
  cardLight: '#142534',
  accent: '#2CA4CA',
  text: '#FFFFFF',
  textMuted: '#8B9BB4',
  border: '#1A2F45'
};

export default function LoginScreen() {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleLogin = () => {
    router.replace('/(tabs)');
  };

  const handleBiometricLogin = async () => {
    setIsScanning(true);
    
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        alert('Autenticación biométrica no configurada en este dispositivo.');
        setIsScanning(false);
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Acceso seguro a Motovia',
        fallbackLabel: 'Usar contraseña',
      });

      if (result.success) {
        // Pequeño delay para que se vea fluida la transición
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 500);
      } else {
        setIsScanning(false);
      }
    } catch (error) {
      console.warn(error);
      setIsScanning(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <NativeScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Logo Section */}
          <Animated.View entering={FadeInDown.duration(800).springify()} style={styles.logoContainer}>
            <Image 
              source={require('@/assets/images/Motovia.jpeg')} 
              style={styles.logo} 
              resizeMode="contain" 
            />
          </Animated.View>

          {/* Auth Mode Toggle */}
          <Animated.View entering={FadeInUp.duration(800).delay(100)} style={styles.authToggleContainer}>
            <TouchableOpacity 
              style={[styles.authToggleButton, authMode === 'login' && styles.authToggleButtonActive]}
              onPress={() => setAuthMode('login')}
              activeOpacity={0.8}
            >
              <Text style={[styles.authToggleText, authMode === 'login' && styles.authToggleTextActive]}>Iniciar Sesión</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.authToggleButton, authMode === 'register' && styles.authToggleButtonActive]}
              onPress={() => setAuthMode('register')}
              activeOpacity={0.8}
            >
              <Text style={[styles.authToggleText, authMode === 'register' && styles.authToggleTextActive]}>Regístrate</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Form Section */}
          <Animated.View entering={FadeInUp.duration(800).delay(200).springify()} style={styles.formContainer}>
            <Text style={styles.title}>
              {authMode === 'login' ? 'Bienvenido a Motovia' : 'Crea tu Cuenta'}
            </Text>
            <Text style={styles.subtitle}>
              {authMode === 'login' 
                ? 'Conéctate para solicitar envíos o comenzar a conducir.' 
                : 'Únete a la red de logística más rápida y segura.'}
            </Text>

            <View style={styles.inputCard}>
              {authMode === 'register' && (
                <>
                  <View style={styles.inputWrapper}>
                    <User color={COLORS.textMuted} size={20} style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Nombre completo"
                      placeholderTextColor={COLORS.textMuted}
                      value={name}
                      onChangeText={setName}
                    />
                  </View>
                  <View style={styles.separator} />
                </>
              )}

              <View style={styles.inputWrapper}>
                <Phone color={COLORS.textMuted} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Número de teléfono"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="phone-pad"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                />
              </View>
              
              <View style={styles.separator} />
              
              <View style={styles.inputWrapper}>
                <Lock color={COLORS.textMuted} size={20} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Contraseña"
                  placeholderTextColor={COLORS.textMuted}
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[
                styles.primaryButton, 
                (!phoneNumber || !password || (authMode === 'register' && !name)) && styles.primaryButtonDisabled
              ]} 
              onPress={handleLogin}
              disabled={!phoneNumber || !password || (authMode === 'register' && !name)}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>
                {authMode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
              </Text>
              <ChevronRight color={COLORS.card} size={24} />
            </TouchableOpacity>

            {/* Biometric Login */}
            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Text style={styles.dividerText}>o ingresa rápidamente</Text>
              <View style={styles.divider} />
            </View>

            <TouchableOpacity 
              style={styles.biometricButton} 
              onPress={handleBiometricLogin}
              activeOpacity={0.8}
            >
              {isScanning ? (
                <Animated.View entering={FadeIn} style={styles.scanningPulse}>
                  <ScanFace color={COLORS.accent} size={32} />
                  <Text style={styles.scanningText}>Identificando rostro...</Text>
                </Animated.View>
              ) : (
                <>
                  <View style={styles.biometricIconBg}>
                    <ScanFace color={COLORS.accent} size={24} />
                  </View>
                  <Text style={styles.biometricButtonText}>Usar Face ID / Huella</Text>
                </>
              )}
            </TouchableOpacity>
          </Animated.View>
        </SafeAreaView>
      </NativeScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.card, // Match the logo background perfectly
  },
  scrollContent: {
    flexGrow: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 32,
  },
  logo: {
    width: 150,
    height: 150,
  },
  formContainer: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textMuted,
    marginBottom: 32,
  },
  inputCard: {
    backgroundColor: COLORS.cardLight,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 60,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: '100%',
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 32, // align with text start
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 16,
    marginBottom: 32,
  },
  forgotPasswordText: {
    color: COLORS.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  primaryButton: {
    backgroundColor: COLORS.accent,
    height: 64,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 32,
  },
  primaryButtonDisabled: {
    backgroundColor: COLORS.border,
    shadowOpacity: 0,
  },
  primaryButtonText: {
    color: COLORS.card,
    fontSize: 18,
    fontWeight: '800',
    marginRight: 8,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    color: COLORS.textMuted,
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: '500',
  },
  biometricButton: {
    backgroundColor: COLORS.card,
    height: 64,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  biometricIconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(44, 164, 202, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  biometricButtonText: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '700',
  },
  scanningPulse: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scanningText: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 12,
  },
  authToggleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.border,
    borderRadius: 30,
    padding: 4,
    marginBottom: 32,
    alignSelf: 'center',
  },
  authToggleButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 24,
  },
  authToggleButtonActive: {
    backgroundColor: COLORS.cardLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  authToggleText: {
    color: COLORS.textMuted,
    fontWeight: '600',
    fontSize: 15,
  },
  authToggleTextActive: {
    color: COLORS.text,
  },
});
