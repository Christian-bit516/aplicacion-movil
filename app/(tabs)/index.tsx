import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Dimensions, Platform, Image, ScrollView as NativeScrollView, KeyboardAvoidingView, Keyboard, TouchableWithoutFeedback, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, Navigation, DollarSign, Package, User, Clock, ChevronRight, Star, ShieldCheck, Menu, Bell, Car, Bike, Truck, CheckCircle2, LogOut } from 'lucide-react-native';
import { router } from 'expo-router';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
  FadeInDown,
  FadeInUp,
  FadeInRight,
  FadeInLeft,
  FadeOutLeft,
  FadeOut,
  Extrapolation
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

// Motovia Colors
const COLORS = {
  background: '#050A0F', // Deeper than 0A141D for true premium dark
  card: '#0A141D',
  cardLight: '#142534',
  accent: '#2CA4CA',
  text: '#FFFFFF',
  textMuted: '#8B9BB4',
  success: '#10b981',
  danger: '#ef4444',
  border: '#1A2F45'
};

export default function DeliveryHomeScreen() {
  const [appMode, setAppMode] = useState<'passenger' | 'driver'>('passenger');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [offer, setOffer] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('moto');
  const [state, setState] = useState('idle'); // idle, searching, offers, accepted, in_progress, rating
  const [driverState, setDriverState] = useState('online');
  const [activeDriver, setActiveDriver] = useState<any>(null);

  const handleLogout = () => {
    setIsMenuOpen(false);
    setTimeout(() => {
      router.navigate('/');
    }, 150);
  };

  const acceptOffer = (driver: any) => {
    setActiveDriver(driver);
    setState('accepted');
    setTimeout(() => setState('in_progress'), 2000);
    setTimeout(() => setState('rating'), 6000);
  };
  
  const finishTrip = () => {
    setState('idle');
    setPickup('');
    setDropoff('');
    setOffer('');
    setActiveDriver(null);
  };

  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);

  const mockOffers = [
    { id: 1, name: 'Carlos M.', rating: 4.9, distance: '1.2 km', price: parseInt(offer || '10') + 2, time: '5 min', vehicle: 'Motocicleta' },
    { id: 2, name: 'Ana P.', rating: 5.0, distance: '0.8 km', price: parseInt(offer || '10'), time: '3 min', vehicle: 'Bicicleta' },
    { id: 3, name: 'Luis D.', rating: 4.7, distance: '2.5 km', price: parseInt(offer || '10') - 1, time: '8 min', vehicle: 'Auto' },
  ];

  const mockRequests = [
    { id: 1, from: 'Centro Comercial El Sol', to: 'Barrio Las Rosas', price: 12, distance: '3.5 km', time: '12 min' },
    { id: 2, from: 'Oficinas Centrales', to: 'Aeropuerto', price: 25, distance: '15 km', time: '40 min' },
  ];

  const handleRequest = () => {
    if (!pickup || !dropoff || !offer) return;
    setState('searching');
    setTimeout(() => {
      setState('offers');
    }, 2500);
  };

  const mapAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [0, height],
            [0, height * 0.4],
            Extrapolation.CLAMP
          ),
        },
        {
          scale: interpolate(
            scrollOffset.value,
            [0, height],
            [1, 1.1],
            Extrapolation.CLAMP
          ),
        },
      ],
    };
  });

  const markerAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            scrollOffset.value,
            [0, height],
            [0, -height * 0.15],
            Extrapolation.CLAMP
          ),
        },
      ],
    };
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Background Dark Map */}
      <Animated.View style={[styles.mapContainer, mapAnimatedStyle]}>
        <View style={styles.mockMapBackground}>
          <Image
            source={{ uri: 'https://i.imgur.com/kK5zY0w.png' }}
            style={[StyleSheet.absoluteFillObject, { opacity: 0.05, tintColor: COLORS.accent }]}
          />
          {/* Grid lines to make it techy */}
          <View style={styles.gridLineV} />
          <View style={[styles.gridLineV, { left: '40%' }]} />
          <View style={[styles.gridLineV, { left: '60%' }]} />
          <View style={[styles.gridLineV, { left: '80%' }]} />
          <View style={styles.gridLineH} />
          <View style={[styles.gridLineH, { top: '30%' }]} />
          <View style={[styles.gridLineH, { top: '60%' }]} />

          <Animated.View style={[styles.mapMarkerCenter, markerAnimatedStyle]}>
            <View style={styles.markerPulse} />
            <MapPin color={COLORS.card} size={40} fill={COLORS.accent} />
          </Animated.View>

          {/* Render nearby driver markers if passenger */}
          {appMode === 'passenger' && state === 'idle' && (
            <>
              <Animated.View style={[styles.nearbyDriver, { top: '25%', left: '35%' }, markerAnimatedStyle]}><Car color={COLORS.accent} size={16} /></Animated.View>
              <Animated.View style={[styles.nearbyDriver, { top: '65%', left: '75%' }, markerAnimatedStyle]}><Bike color={COLORS.accent} size={16} /></Animated.View>
            </>
          )}
        </View>
      </Animated.View>

      <SafeAreaView style={styles.topNav} edges={['top']}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.iconButton} onPress={() => setIsMenuOpen(true)}>
            <Menu color={COLORS.text} size={28} />
          </TouchableOpacity>

          <View style={styles.modeToggleContainer}>
            <TouchableOpacity
              style={[styles.modeButton, appMode === 'passenger' && styles.modeButtonActive]}
              onPress={() => { setAppMode('passenger'); setState('idle'); }}
            >
              <User color={appMode === 'passenger' ? COLORS.text : COLORS.textMuted} size={18} />
              <Text style={[styles.modeText, appMode === 'passenger' && styles.modeTextActive]}>Pasajero</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modeButton, appMode === 'driver' && styles.modeButtonActive]}
              onPress={() => setAppMode('driver')}
            >
              <Car color={appMode === 'driver' ? COLORS.text : COLORS.textMuted} size={18} />
              <Text style={[styles.modeText, appMode === 'driver' && styles.modeTextActive]}>Conductor</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.iconButton} onPress={() => Alert.alert('Notificaciones', 'No tienes notificaciones nuevas por ahora.')}>
            <View style={styles.notificationDot} />
            <Bell color={COLORS.text} size={24} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <Animated.ScrollView
        ref={scrollRef}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.transparentHeader}>
          {/* Empty transparent area to let the user see the map */}
        </View>

        <View style={styles.sheetContainer}>
          <View style={styles.dragHandle} />

          {/* --- PASSENGER MODE --- */}
          {appMode === 'passenger' && (
            <>
              {state === 'idle' && (
                <Animated.View entering={FadeInDown.duration(500).springify()}>
                  <Text style={styles.title}>¿A dónde vamos?</Text>

                  {/* Vehicle Selection */}
                  <NativeScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.vehicleScroll}>
                    <TouchableOpacity
                      style={[styles.vehicleCard, selectedVehicle === 'moto' && styles.vehicleCardActive]}
                      onPress={() => setSelectedVehicle('moto')}
                    >
                      <Bike color={selectedVehicle === 'moto' ? COLORS.accent : COLORS.textMuted} size={32} />
                      <Text style={[styles.vehicleText, selectedVehicle === 'moto' && styles.vehicleTextActive]}>Moto</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.vehicleCard, selectedVehicle === 'auto' && styles.vehicleCardActive]}
                      onPress={() => setSelectedVehicle('auto')}
                    >
                      <Car color={selectedVehicle === 'auto' ? COLORS.accent : COLORS.textMuted} size={32} />
                      <Text style={[styles.vehicleText, selectedVehicle === 'auto' && styles.vehicleTextActive]}>Auto</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.vehicleCard, selectedVehicle === 'truck' && styles.vehicleCardActive]}
                      onPress={() => setSelectedVehicle('truck')}
                    >
                      <Truck color={selectedVehicle === 'truck' ? COLORS.accent : COLORS.textMuted} size={32} />
                      <Text style={[styles.vehicleText, selectedVehicle === 'truck' && styles.vehicleTextActive]}>Flete</Text>
                    </TouchableOpacity>
                  </NativeScrollView>

                  <View style={styles.formCard}>
                    <View style={styles.timeline}>
                      <View style={styles.timelineDotStart} />
                      <View style={styles.timelineLine} />
                      <View style={styles.timelineDotEnd} />
                    </View>

                    <View style={styles.inputWrapper}>
                      <TextInput
                        style={styles.input}
                        placeholder="Punto de recogida"
                        placeholderTextColor={COLORS.textMuted}
                        value={pickup}
                        onChangeText={setPickup}
                      />
                    </View>

                    <View style={styles.separator} />

                    <View style={styles.inputWrapper}>
                      <TextInput
                        style={styles.input}
                        placeholder="Punto de entrega"
                        placeholderTextColor={COLORS.textMuted}
                        value={dropoff}
                        onChangeText={setDropoff}
                      />
                    </View>
                  </View>

                  <Text style={styles.sectionSubtitle}>Tu Oferta (USD)</Text>
                  <View style={styles.priceCard}>
                    <DollarSign color={COLORS.accent} size={28} />
                    <TextInput
                      style={styles.priceInput}
                      placeholder="Ej. 10"
                      placeholderTextColor={COLORS.border}
                      keyboardType="numeric"
                      value={offer}
                      onChangeText={setOffer}
                    />
                    <Text style={styles.currencySuffix}>USD</Text>
                  </View>

                  <TouchableOpacity
                    style={[styles.requestButton, (!pickup || !dropoff || !offer) && styles.requestButtonDisabled]}
                    onPress={handleRequest}
                    activeOpacity={0.8}
                    disabled={!pickup || !dropoff || !offer}
                  >
                    <Text style={styles.requestButtonText}>Buscar Repartidor</Text>
                    <ChevronRight color={COLORS.card} size={24} />
                  </TouchableOpacity>
                </Animated.View>
              )}

              {state === 'searching' && (
                <Animated.View entering={FadeInUp.duration(500)} style={styles.searchingContainer}>
                  <View style={styles.radarContainer}>
                    <View style={[styles.radarCircle, styles.radarCircle1]} />
                    <View style={[styles.radarCircle, styles.radarCircle2]} />
                    <View style={[styles.radarCircle, styles.radarCircle3]} />
                    <Image source={require('@/assets/images/Motovia.jpeg')} style={styles.radarLogo} />
                  </View>
                  <Text style={styles.searchingText}>Conectando con Motovias...</Text>
                  <Text style={styles.searchingSubtext}>Negociando tu tarifa de ${offer} USD</Text>
                </Animated.View>
              )}

              {state === 'offers' && (
                <Animated.View entering={FadeInUp.duration(500)} style={styles.offersContainer}>
                  <View style={styles.offersHeader}>
                    <View>
                      <Text style={styles.title}>Ofertas ({mockOffers.length})</Text>
                      <Text style={styles.subtitle}>Elige al repartidor ideal</Text>
                    </View>
                    <TouchableOpacity onPress={() => setState('idle')} style={styles.cancelButton}>
                      <Text style={styles.cancelText}>Cancelar</Text>
                    </TouchableOpacity>
                  </View>

                  {mockOffers.map((item, index) => (
                    <Animated.View key={item.id} entering={FadeInRight.delay(index * 150).springify()} style={styles.offerCard}>
                      <View style={styles.offerCardHeader}>
                        <View style={styles.driverInfo}>
                          <View style={styles.driverAvatar}>
                            <User color={COLORS.card} size={24} />
                          </View>
                          <View>
                            <Text style={styles.driverName}>{item.name}</Text>
                            <View style={styles.ratingContainer}>
                              <Star color={COLORS.accent} size={14} fill={COLORS.accent} />
                              <Text style={styles.ratingText}>{item.rating}</Text>
                              <Text style={styles.vehicleText}> • {item.vehicle}</Text>
                            </View>
                          </View>
                        </View>
                        <View style={styles.priceBadge}>
                          <Text style={styles.priceBadgeText}>${item.price}</Text>
                        </View>
                      </View>

                      <View style={styles.offerCardFooter}>
                        <View style={styles.timeDistance}>
                          <View style={styles.metaBadge}>
                            <Clock color={COLORS.accent} size={14} />
                            <Text style={styles.metaText}>{item.time}</Text>
                          </View>
                          <View style={styles.metaBadge}>
                            <Navigation color={COLORS.accent} size={14} />
                            <Text style={styles.metaText}>{item.distance}</Text>
                          </View>
                        </View>
                        <TouchableOpacity 
                          style={styles.acceptButton} 
                          activeOpacity={0.8}
                          onPress={() => acceptOffer(item)}
                        >
                          <Text style={styles.acceptButtonText}>Aceptar</Text>
                        </TouchableOpacity>
                      </View>
                    </Animated.View>
                  ))}
                </Animated.View>
              )}

              {state === 'accepted' && (
                <Animated.View entering={FadeInUp.duration(500)} style={styles.searchingContainer}>
                  <CheckCircle2 color={COLORS.success} size={64} />
                  <Text style={[styles.searchingText, { marginTop: 16 }]}>¡Viaje Aceptado!</Text>
                  <Text style={styles.searchingSubtext}>{activeDriver?.name} está en camino.</Text>
                </Animated.View>
              )}

              {state === 'in_progress' && (
                <Animated.View entering={FadeInUp.duration(500)} style={styles.offersContainer}>
                  <Text style={styles.title}>Viaje en curso</Text>
                  <Text style={styles.subtitle}>Dirigiéndose a {dropoff}</Text>
                  
                  <View style={styles.offerCard}>
                    <View style={styles.driverInfo}>
                      <View style={styles.driverAvatar}>
                        <User color={COLORS.card} size={24} />
                      </View>
                      <View>
                        <Text style={styles.driverName}>{activeDriver?.name}</Text>
                        <Text style={styles.vehicleText}>{activeDriver?.vehicle} • En camino</Text>
                      </View>
                    </View>
                  </View>
                </Animated.View>
              )}

              {state === 'rating' && (
                <Animated.View entering={FadeInUp.duration(500)} style={styles.offersContainer}>
                  <Text style={styles.title}>¡Viaje Completado!</Text>
                  <Text style={styles.subtitle}>¿Cómo fue tu experiencia?</Text>
                  
                  <View style={[styles.offerCard, { alignItems: 'center', paddingVertical: 30 }]}>
                    <View style={styles.driverAvatar}>
                      <User color={COLORS.card} size={24} />
                    </View>
                    <Text style={[styles.driverName, { marginTop: 12 }]}>{activeDriver?.name}</Text>
                    
                    <View style={{ flexDirection: 'row', gap: 8, marginVertical: 24 }}>
                      {[1, 2, 3, 4, 5].map(star => (
                        <TouchableOpacity key={star}>
                          <Star color={COLORS.accent} size={32} />
                        </TouchableOpacity>
                      ))}
                    </View>

                    <TouchableOpacity 
                      style={[styles.requestButton, { width: '100%', height: 50 }]}
                      onPress={finishTrip}
                    >
                      <Text style={styles.requestButtonText}>Finalizar</Text>
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              )}
            </>
          )}

          {/* --- DRIVER MODE --- */}
          {appMode === 'driver' && (
            <Animated.View entering={FadeInDown.duration(400)}>
              <View style={styles.driverHeader}>
                <View>
                  <Text style={styles.title}>Modo Trabajo</Text>
                  <Text style={styles.subtitle}>Generando ingresos con Motovia</Text>
                </View>
                <TouchableOpacity
                  style={[styles.statusToggle, driverState === 'online' ? styles.statusOnline : styles.statusOffline]}
                  onPress={() => setDriverState(prev => prev === 'online' ? 'offline' : 'online')}
                >
                  <View style={[styles.statusDot, { backgroundColor: driverState === 'online' ? COLORS.card : COLORS.textMuted }]} />
                  <Text style={[styles.statusText, { color: driverState === 'online' ? COLORS.card : COLORS.textMuted }]}>
                    {driverState === 'online' ? 'Conectado' : 'Desconectado'}
                  </Text>
                </TouchableOpacity>
              </View>

              {driverState === 'online' ? (
                <View style={styles.requestsContainer}>
                  <Text style={styles.sectionSubtitle}>Solicitudes Cercanas</Text>
                  {mockRequests.map((req, i) => (
                    <Animated.View key={req.id} entering={FadeInUp.delay(i * 100)} style={styles.requestCard}>
                      <View style={styles.requestPriceHeader}>
                        <Text style={styles.requestPrice}>${req.price} USD</Text>
                        <Text style={styles.requestTime}>{req.distance} • {req.time}</Text>
                      </View>
                      <View style={styles.requestRoute}>
                        <View style={styles.routeItem}>
                          <View style={styles.timelineDotStart} />
                          <Text style={styles.routeText} numberOfLines={1}>{req.from}</Text>
                        </View>
                        <View style={styles.routeItem}>
                          <View style={styles.timelineDotEnd} />
                          <Text style={styles.routeText} numberOfLines={1}>{req.to}</Text>
                        </View>
                      </View>
                      <View style={styles.requestActions}>
                        <TouchableOpacity 
                          style={styles.declineButton}
                          onPress={() => Alert.alert('Solicitud Ignorada', 'Buscando nuevas solicitudes...')}
                        >
                          <Text style={styles.declineText}>Ignorar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                          style={styles.acceptButtonOffer}
                          onPress={() => Alert.alert('Oferta Enviada', `Has enviado una contraoferta de $${req.price + 1} USD.`)}
                        >
                          <Text style={styles.acceptButtonText}>Ofrecer ${req.price + 1}</Text>
                        </TouchableOpacity>
                      </View>
                    </Animated.View>
                  ))}
                </View>
              ) : (
                <View style={styles.offlineContainer}>
                  <ShieldCheck color={COLORS.border} size={64} />
                  <Text style={styles.offlineText}>Estás desconectado.</Text>
                  <Text style={styles.offlineSubtext}>Conéctate para recibir solicitudes de viaje y envíos.</Text>
                </View>
              )}
            </Animated.View>
          )}

        </View>
      </Animated.ScrollView>

      {/* Custom Side Drawer */}
      {isMenuOpen && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 9999, elevation: 9999 }]}>
          {/* Dark Overlay */}
          <Animated.View
            entering={FadeInRight.duration(300)}
            exiting={FadeOut.duration(300)}
            style={styles.drawerOverlay}
          >
            <TouchableOpacity style={StyleSheet.absoluteFill} onPress={() => setIsMenuOpen(false)} activeOpacity={1} />
          </Animated.View>

          {/* Drawer Content */}
          <Animated.View
            entering={FadeInLeft.duration(300)}
            exiting={FadeOutLeft.duration(300)}
            style={styles.drawerContent}
          >
            <SafeAreaView edges={['top', 'bottom']} style={styles.drawerSafe}>

              {/* User Profile Info (No Logo) */}
              <View style={styles.drawerProfile}>
                <View style={styles.drawerAvatar}>
                  <Text style={styles.drawerAvatarText}>V</Text>
                </View>
                <View style={styles.drawerProfileInfo}>
                  <Text style={styles.drawerName}>Valentín</Text>
                  <View style={styles.drawerRating}>
                    <Star color={COLORS.accent} size={14} fill={COLORS.accent} />
                    <Text style={styles.drawerRatingText}>5.0</Text>
                  </View>
                </View>
              </View>

              <NativeScrollView style={styles.drawerScroll}>
                <TouchableOpacity style={styles.drawerItem} activeOpacity={0.7} onPress={() => { setIsMenuOpen(false); router.push('/profile'); }}>
                  <View style={styles.drawerItemLeft}>
                    <User color={COLORS.accent} size={22} />
                    <Text style={styles.drawerItemText}>Mi Perfil</Text>
                  </View>
                  <ChevronRight color={COLORS.border} size={20} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.drawerItem} activeOpacity={0.7} onPress={() => { setIsMenuOpen(false); router.push('/payments'); }}>
                  <View style={styles.drawerItemLeft}>
                    <DollarSign color={COLORS.accent} size={22} />
                    <Text style={styles.drawerItemText}>Pagos</Text>
                  </View>
                  <ChevronRight color={COLORS.border} size={20} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.drawerItem} activeOpacity={0.7} onPress={() => { setIsMenuOpen(false); router.push('/history'); }}>
                  <View style={styles.drawerItemLeft}>
                    <Clock color={COLORS.accent} size={22} />
                    <Text style={styles.drawerItemText}>Historial de Viajes</Text>
                  </View>
                  <ChevronRight color={COLORS.border} size={20} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.drawerItem} activeOpacity={0.7} onPress={() => { setIsMenuOpen(false); router.push('/security'); }}>
                  <View style={styles.drawerItemLeft}>
                    <ShieldCheck color={COLORS.accent} size={22} />
                    <Text style={styles.drawerItemText}>Seguridad</Text>
                  </View>
                  <ChevronRight color={COLORS.border} size={20} />
                </TouchableOpacity>
              </NativeScrollView>

              <View style={styles.drawerFooter}>
                <TouchableOpacity
                  style={styles.drawerLogoutButton}
                  onPress={handleLogout}
                  activeOpacity={0.75}
                >
                  <LogOut color={COLORS.danger} size={20} />
                  <Text style={styles.drawerLogoutText}>Cerrar Sesión</Text>
                </TouchableOpacity>
                <Text style={styles.drawerVersion}>Motovia v1.0.0</Text>
              </View>
            </SafeAreaView>
          </Animated.View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topNav: {
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 100,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(10, 20, 29, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notificationDot: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.danger,
    borderWidth: 1,
    borderColor: COLORS.card,
    zIndex: 1,
  },
  modeToggleContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(10, 20, 29, 0.7)',
    borderRadius: 30,
    padding: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  modeButtonActive: {
    backgroundColor: COLORS.cardLight,
  },
  modeText: {
    color: COLORS.textMuted,
    fontWeight: '600',
    fontSize: 14,
    marginLeft: 6,
  },
  modeTextActive: {
    color: COLORS.text,
  },
  mapContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.7,
  },
  mockMapBackground: {
    flex: 1,
    backgroundColor: COLORS.background,
    overflow: 'hidden',
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '20%',
    width: 1,
    backgroundColor: 'rgba(44, 164, 202, 0.05)',
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '15%',
    height: 1,
    backgroundColor: 'rgba(44, 164, 202, 0.05)',
  },
  mapMarkerCenter: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerPulse: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(44, 164, 202, 0.2)',
    top: 10,
  },
  nearbyDriver: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.cardLight,
    borderWidth: 2,
    borderColor: COLORS.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    flexGrow: 1,
  },
  transparentHeader: {
    height: height * 0.45,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 20,
  },
  drawerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(5, 10, 15, 0.8)',
    zIndex: 999,
  },
  drawerContent: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: width * 0.8,
    backgroundColor: COLORS.card,
    zIndex: 1000,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 20,
  },
  drawerSafe: {
    flex: 1,
  },
  drawerProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 40, // Increased top padding since logo is gone
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  drawerAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.cardLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.accent,
  },
  drawerAvatarText: {
    color: COLORS.accent,
    fontSize: 24,
    fontWeight: '800',
  },
  drawerProfileInfo: {
    marginLeft: 16,
  },
  drawerName: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
  },
  drawerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  drawerRatingText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  drawerScroll: {
    flex: 1,
    paddingTop: 10,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 18,
    paddingHorizontal: 24,
  },
  drawerItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  drawerItemText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 16,
  },
  drawerFooter: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 16,
  },
  drawerLogoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    gap: 10,
  },
  drawerLogoutText: {
    color: COLORS.danger,
    fontSize: 16,
    fontWeight: '700',
  },
  drawerVersion: {
    color: COLORS.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
  sheetContainer: {
    backgroundColor: COLORS.card,
    minHeight: height * 0.6,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    paddingTop: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderBottomWidth: 0,
  },
  dragHandle: {
    width: 48,
    height: 5,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 4,
    marginBottom: 20,
  },
  vehicleScroll: {
    marginTop: 20,
    marginBottom: 24,
  },
  vehicleCard: {
    width: 90,
    height: 90,
    backgroundColor: COLORS.cardLight,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  vehicleCardActive: {
    backgroundColor: 'rgba(44, 164, 202, 0.1)',
    borderColor: COLORS.accent,
  },
  vehicleText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  vehicleTextActive: {
    color: COLORS.accent,
  },
  formCard: {
    backgroundColor: COLORS.cardLight,
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  timeline: {
    position: 'absolute',
    left: 28,
    top: 36,
    bottom: 36,
    width: 2,
    alignItems: 'center',
    zIndex: 1,
  },
  timelineDotStart: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
    position: 'absolute',
    top: -4,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.border,
    borderStyle: 'dashed',
  },
  timelineDotEnd: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.danger,
    position: 'absolute',
    bottom: -4,
  },
  inputWrapper: {
    paddingLeft: 40,
    height: 50,
    justifyContent: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
    marginLeft: 40,
  },
  input: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500',
    height: '100%',
  },
  sectionSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginBottom: 12,
  },
  priceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardLight,
    borderRadius: 20,
    paddingHorizontal: 20,
    height: 70,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  priceInput: {
    flex: 1,
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    marginLeft: 12,
  },
  currencySuffix: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textMuted,
  },
  requestButton: {
    backgroundColor: COLORS.accent,
    borderRadius: 20,
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  requestButtonDisabled: {
    backgroundColor: COLORS.border,
    shadowOpacity: 0,
  },
  requestButtonText: {
    color: COLORS.card,
    fontSize: 18,
    fontWeight: '800',
    marginRight: 8,
  },
  searchingContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  radarContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  radarCircle: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 70,
    backgroundColor: 'rgba(44, 164, 202, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(44, 164, 202, 0.3)',
  },
  radarCircle1: { transform: [{ scale: 1 }] },
  radarCircle2: { transform: [{ scale: 0.7 }] },
  radarCircle3: { transform: [{ scale: 0.4 }] },
  radarLogo: {
    width: 48,
    height: 48,
    borderRadius: 16,
  },
  searchingText: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  searchingSubtext: {
    fontSize: 16,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  offersContainer: {
    flex: 1,
  },
  offersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cancelButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  cancelText: {
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: '700',
  },
  offerCard: {
    backgroundColor: COLORS.cardLight,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  offerCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  driverAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  driverName: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    marginLeft: 4,
  },
  vehicleText: {
    fontSize: 14,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  priceBadge: {
    backgroundColor: 'rgba(44, 164, 202, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(44, 164, 202, 0.3)',
  },
  priceBadgeText: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.accent,
  },
  offerCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 16,
  },
  timeDistance: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  metaText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginLeft: 4,
    fontWeight: '600',
  },
  acceptButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  acceptButtonText: {
    color: COLORS.card,
    fontSize: 14,
    fontWeight: '800',
  },
  driverHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  statusToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusOnline: {
    backgroundColor: COLORS.accent,
  },
  statusOffline: {
    backgroundColor: COLORS.cardLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontWeight: '700',
    fontSize: 14,
  },
  requestsContainer: {
    marginTop: 10,
  },
  requestCard: {
    backgroundColor: COLORS.cardLight,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  requestPriceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  requestPrice: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text,
  },
  requestTime: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.accent,
  },
  requestRoute: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  routeText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 12,
    flex: 1,
  },
  requestActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  declineButton: {
    backgroundColor: COLORS.card,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  declineText: {
    color: COLORS.textMuted,
    fontWeight: '700',
    fontSize: 16,
  },
  acceptButtonOffer: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
    flex: 1,
    marginLeft: 12,
    alignItems: 'center',
  },
  offlineContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  offlineText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 20,
    marginBottom: 8,
  },
  offlineSubtext: {
    fontSize: 15,
    color: COLORS.textMuted,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});
