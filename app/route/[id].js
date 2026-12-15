import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../components/theme';
import { routes } from '../../data/routes';

export default function RouteDetailsScreen() {
  // The URL's route ID selects a route from the local demo dataset.
  const { id } = useLocalSearchParams();
  const route = routes.find((item) => item.id === id);
  const [tracking, setTracking] = useState(false);

  if (!route) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={22} color={colors.ink} />
        </Pressable>
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Route not found</Text>
          <Text style={styles.notFoundText}>Choose a route from the list to see its details.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.navRow}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={21} color={colors.ink} />
          </Pressable>
          <Text style={styles.navLabel}>ROUTE DETAILS</Text>
          <Pressable style={styles.backButton}>
            <MaterialCommunityIcons name="share-variant-outline" size={19} color={colors.ink} />
          </Pressable>
        </View>

        <View style={[styles.routeHero, { backgroundColor: route.color }]}>
          <View style={styles.heroTop}>
            <View style={styles.heroIcon}>
              <MaterialCommunityIcons name="bus" size={23} color={route.color} />
            </View>
            <View style={styles.heroTag}>
              <View style={styles.heroLiveDot} />
              <Text style={styles.heroTagText}>SERVICE ACTIVE</Text>
            </View>
          </View>
          <Text style={styles.heroId}>{route.id}</Text>
          <Text style={styles.heroName}>{route.name}</Text>
          <Text style={styles.heroDirection}>{route.direction}</Text>
          <View style={styles.heroStats}>
            <HeroStat icon="clock-outline" value={route.departure} />
            <HeroStat icon="map-marker-path" value={`${route.stops} stops`} />
            <HeroStat icon="account" value={route.driver} />
          </View>
        </View>

        <View style={styles.etaCard}>
          <View style={styles.etaIcon}>
            <MaterialCommunityIcons name="clock-fast" size={22} color={colors.green} />
          </View>
          <View style={styles.etaCopy}>
            <Text style={styles.etaTitle}>Next bus arrival</Text>
            <Text style={styles.etaSubtitle}>At ITM University main gate</Text>
          </View>
          <View style={styles.etaValue}>
            <Text style={styles.etaNumber}>{route.eta}</Text>
            <Text style={styles.etaUnit}>MIN</Text>
          </View>
        </View>

        <View style={styles.stopsHeader}>
          <Text style={styles.sectionTitle}>Route stops</Text>
          <Text style={styles.stopsCount}>{route.stopsList.length} shown</Text>
        </View>
        <View style={styles.stopsCard}>
          {route.stopsList.map((stop, index) => {
            const first = index === 0;
            const last = index === route.stopsList.length - 1;
            return (
              <View key={stop} style={styles.stopRow}>
                <View style={styles.timeline}>
                  {!first ? <View style={styles.timelineTop} /> : null}
                  <View style={[styles.stopDot, first && styles.stopDotFirst, last && styles.stopDotLast]} />
                  {!last ? <View style={styles.timelineBottom} /> : null}
                </View>
                <View style={styles.stopCopy}>
                  <Text style={[styles.stopName, first && styles.stopNameFirst]}>{stop}</Text>
                  <Text style={styles.stopDetail}>{first ? 'Starting point' : last ? 'Last stop' : 'On this route'}</Text>
                </View>
                {first ? (
                  <View style={styles.currentBadge}>
                    <Text style={styles.currentBadgeText}>START</Text>
                  </View>
                ) : null}
              </View>
            );
          })}
          <Text style={styles.moreStops}>+ {route.stops - route.stopsList.length} more stops on this route</Text>
        </View>

        {/* Tracking is a local visual toggle until a live location service exists. */}
        <Pressable
          onPress={() => setTracking((current) => !current)}
          style={({ pressed }) => [styles.trackButton, tracking && styles.trackButtonActive, pressed && styles.buttonPressed]}
        >
          <MaterialCommunityIcons
            name={tracking ? 'check-circle-outline' : 'crosshairs-gps'}
            size={19}
            color={colors.white}
          />
          <Text style={styles.trackButtonText}>{tracking ? 'Tracking this route' : 'Track this bus'}</Text>
        </Pressable>
        <Text style={styles.demoNote}>Tracking is a visual demo. No live location is connected.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function HeroStat({ icon, value }) {
  return (
    <View style={styles.heroStat}>
      <MaterialCommunityIcons name={icon} size={14} color="rgba(255,255,255,0.82)" />
      <Text style={styles.heroStatText}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.canvas,
    flex: 1,
  },
  content: {
    alignSelf: 'center',
    maxWidth: 560,
    paddingBottom: 30,
    paddingHorizontal: 20,
    paddingTop: 7,
    width: '100%',
  },
  navRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 13,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  navLabel: {
    color: colors.body,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  routeHero: {
    borderRadius: 22,
    marginBottom: 13,
    overflow: 'hidden',
    padding: 19,
  },
  heroTop: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroIcon: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 13,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  heroTag: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 8,
    flexDirection: 'row',
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  heroLiveDot: {
    backgroundColor: '#A8F0C3',
    borderRadius: 4,
    height: 7,
    marginRight: 6,
    width: 7,
  },
  heroTagText: {
    color: colors.white,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.6,
  },
  heroId: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 20,
  },
  heroName: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.4,
    marginTop: 4,
  },
  heroDirection: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12,
    marginTop: 5,
  },
  heroStats: {
    borderTopColor: 'rgba(255,255,255,0.22)',
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
    paddingTop: 14,
  },
  heroStat: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  heroStatText: {
    color: colors.white,
    fontSize: 9,
    fontWeight: '700',
  },
  etaCard: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 23,
    padding: 14,
  },
  etaIcon: {
    alignItems: 'center',
    backgroundColor: colors.greenPale,
    borderRadius: 12,
    height: 42,
    justifyContent: 'center',
    marginRight: 11,
    width: 42,
  },
  etaCopy: {
    flex: 1,
  },
  etaTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  etaSubtitle: {
    color: colors.body,
    fontSize: 10,
    marginTop: 4,
  },
  etaValue: {
    alignItems: 'center',
    marginLeft: 8,
  },
  etaNumber: {
    color: colors.green,
    fontSize: 21,
    fontWeight: '900',
  },
  etaUnit: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  stopsHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  stopsCount: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
  },
  stopsCard: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 17,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingTop: 8,
  },
  stopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 56,
  },
  timeline: {
    alignItems: 'center',
    alignSelf: 'stretch',
    justifyContent: 'center',
    marginRight: 12,
    width: 17,
  },
  timelineTop: {
    backgroundColor: '#D5E4DA',
    height: '50%',
    position: 'absolute',
    top: 0,
    width: 2,
  },
  timelineBottom: {
    backgroundColor: '#D5E4DA',
    bottom: 0,
    height: '50%',
    position: 'absolute',
    width: 2,
  },
  stopDot: {
    backgroundColor: colors.white,
    borderColor: '#AEBDB3',
    borderRadius: 5,
    borderWidth: 2,
    height: 10,
    width: 10,
    zIndex: 1,
  },
  stopDotFirst: {
    backgroundColor: colors.green,
    borderColor: colors.green,
    height: 13,
    width: 13,
  },
  stopDotLast: {
    borderColor: '#AEBDB3',
  },
  stopCopy: {
    flex: 1,
    paddingVertical: 10,
  },
  stopName: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  stopNameFirst: {
    color: colors.green,
    fontWeight: '900',
  },
  stopDetail: {
    color: colors.muted,
    fontSize: 9,
    marginTop: 3,
  },
  currentBadge: {
    backgroundColor: colors.greenPale,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  currentBadgeText: {
    color: colors.green,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  moreStops: {
    borderTopColor: colors.line,
    borderTopWidth: 1,
    color: colors.body,
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 29,
    paddingVertical: 13,
  },
  trackButton: {
    alignItems: 'center',
    backgroundColor: colors.green,
    borderRadius: 15,
    flexDirection: 'row',
    gap: 8,
    height: 52,
    justifyContent: 'center',
    marginTop: 18,
  },
  trackButtonActive: {
    backgroundColor: colors.greenDark,
  },
  trackButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  demoNote: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 9,
    textAlign: 'center',
  },
  notFound: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  notFoundTitle: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: '800',
  },
  notFoundText: {
    color: colors.body,
    fontSize: 12,
    marginTop: 7,
    textAlign: 'center',
  },
});
