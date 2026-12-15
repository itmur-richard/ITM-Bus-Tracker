import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { IconButton, Screen, SectionHeading } from '../../components/ui';
import { colors } from '../../components/theme';
import { routes } from '../../data/routes';

function CampusMap() {
  return (
    <View style={styles.map}>
      <View style={styles.mapBlockOne} />
      <View style={styles.mapBlockTwo} />
      <View style={styles.mapBlockThree} />
      <View style={styles.roadHorizontal} />
      <View style={styles.roadVertical} />
      <View style={styles.roadDiagonal} />
      <View style={styles.routeLine} />
      <View style={styles.routeLineTwo} />
      <Text style={[styles.mapLabel, { left: 18, top: 48 }]}>ITM CAMPUS</Text>
      <Text style={[styles.mapLabel, { right: 18, top: 38 }]}>TATIBANDH</Text>
      <Text style={[styles.mapLabel, { left: 22, bottom: 34 }]}>MOWA</Text>
      <View style={styles.mapLiveTag}>
        <View style={styles.liveDot} />
        <Text style={styles.mapLiveText}>LIVE ROUTE</Text>
      </View>
      <View style={styles.mapBus}>
        <MaterialCommunityIcons name="bus" size={17} color={colors.white} />
        <Text style={styles.mapBusText}>20</Text>
      </View>
      <View style={styles.mapStop}>
        <View style={styles.mapStopCore} />
      </View>
      <View style={styles.mapCampusPin}>
        <MaterialCommunityIcons name="school" size={15} color={colors.green} />
      </View>
      <View style={styles.mapZoom}>
        <MaterialCommunityIcons name="crosshairs-gps" size={17} color={colors.green} />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const featuredRoute = routes[0];

  return (
    <Screen scroll contentContainerStyle={styles.content}>
      {/* University identity and a direct route to service alerts. */}
      <View style={styles.topBar}>
        <View style={styles.brandMark}>
          <MaterialCommunityIcons name="bus" size={20} color={colors.white} />
        </View>
        <View style={styles.brandCopy}>
          <Text style={styles.brandName}>ITM UNIVERSITY</Text>
          <Text style={styles.brandSub}>RAIPUR · TRANSPORT</Text>
        </View>
        <IconButton
          icon="bell-outline"
          badge
          onPress={() => router.push('/(tabs)/alerts')}
          accessibilityLabel="Open alerts"
        />
      </View>

      <View style={styles.welcome}>
        <View>
          <Text style={styles.greeting}>Good morning, Richy</Text>
          <Text style={styles.welcomeText}>Where are you headed today?</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>R</Text>
        </View>
      </View>

      {/* This illustrated map and the featured arrival use sample data, not live GPS. */}
      <SectionHeading title="Your bus at a glance" />
      <CampusMap />

      <Pressable
        onPress={() => router.push(`/route/${featuredRoute.id}`)}
        style={({ pressed }) => [styles.arrivalCard, pressed && styles.searchPressed]}
      >
        <View style={styles.arrivalIcon}>
          <MaterialCommunityIcons name="bus-clock" size={22} color={colors.green} />
        </View>
        <View style={styles.arrivalInfo}>
          <View style={styles.arrivalTopRow}>
            <Text style={styles.arrivalTitle}>College to Mowa</Text>
            <View style={styles.arrivalLive}>
              <View style={styles.liveDot} />
              <Text style={styles.arrivalLiveText}>ON TIME</Text>
            </View>
          </View>
          <Text style={styles.arrivalSubtitle}>Bus 20 · Driver: Ravi Yadav</Text>
        </View>
        <View style={styles.arrivalEta}>
          <Text style={styles.arrivalEtaNumber}>{featuredRoute.eta}</Text>
          <Text style={styles.arrivalEtaUnit}>MIN</Text>
        </View>
      </Pressable>

      <SectionHeading title="Bus details" />
      <Pressable
        onPress={() => router.push(`/route/${featuredRoute.id}`)}
        style={({ pressed }) => [styles.detailsCard, pressed && styles.searchPressed]}
      >
        <View style={styles.quickIcon}>
          <MaterialCommunityIcons name="map-marker-path" size={20} color={colors.green} />
        </View>
        <View style={styles.detailsCopy}>
          <Text style={styles.quickTitle}>Route 20</Text>
          <Text style={styles.quickDetail}>ITM University to Mowa</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={20} color={colors.muted} />
      </Pressable>

      <View style={styles.notice}>
        <View style={styles.noticeIcon}>
          <MaterialCommunityIcons name="information-outline" size={18} color={colors.orange} />
        </View>
        <Text style={styles.noticeText}>Live tracking is a demo preview. Bus locations shown are sample data.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 28,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 24,
  },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.green,
    borderRadius: 13,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  brandCopy: {
    flex: 1,
    marginLeft: 10,
  },
  brandName: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.65,
  },
  brandSub: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginTop: 3,
  },
  welcome: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 17,
  },
  greeting: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  welcomeText: {
    color: colors.body,
    fontSize: 13,
    marginTop: 5,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#DDEBE3',
    borderColor: colors.white,
    borderRadius: 18,
    borderWidth: 3,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  avatarText: {
    color: colors.greenDark,
    fontSize: 12,
    fontWeight: '800',
  },
  searchBar: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    height: 50,
    paddingHorizontal: 14,
  },
  searchText: {
    color: colors.muted,
    flex: 1,
    fontSize: 13,
    marginLeft: 9,
  },
  searchPressed: {
    opacity: 0.76,
  },
  map: {
    backgroundColor: colors.map,
    borderRadius: 20,
    height: 218,
    overflow: 'hidden',
    position: 'relative',
  },
  mapBlockOne: {
    backgroundColor: '#DCE8DB',
    borderRadius: 15,
    height: 53,
    left: 24,
    position: 'absolute',
    top: 86,
    transform: [{ rotate: '-13deg' }],
    width: 100,
  },
  mapBlockTwo: {
    backgroundColor: '#DCE8DB',
    borderRadius: 13,
    height: 46,
    position: 'absolute',
    right: 27,
    top: 101,
    transform: [{ rotate: '14deg' }],
    width: 95,
  },
  mapBlockThree: {
    backgroundColor: '#DCE8DB',
    borderRadius: 14,
    height: 40,
    left: '42%',
    position: 'absolute',
    top: 19,
    transform: [{ rotate: '8deg' }],
    width: 92,
  },
  roadHorizontal: {
    backgroundColor: '#F8FAF7',
    height: 17,
    left: -20,
    position: 'absolute',
    top: 111,
    transform: [{ rotate: '-15deg' }],
    width: '120%',
  },
  roadVertical: {
    backgroundColor: '#F8FAF7',
    height: 310,
    left: '58%',
    position: 'absolute',
    top: -40,
    transform: [{ rotate: '20deg' }],
    width: 15,
  },
  roadDiagonal: {
    backgroundColor: '#F8FAF7',
    height: 13,
    left: 13,
    position: 'absolute',
    top: 46,
    transform: [{ rotate: '35deg' }],
    width: '70%',
  },
  routeLine: {
    borderColor: colors.green,
    borderRadius: 20,
    borderTopWidth: 3,
    height: 74,
    left: '16%',
    position: 'absolute',
    top: 78,
    transform: [{ rotate: '-15deg' }],
    width: '46%',
  },
  routeLineTwo: {
    borderColor: colors.green,
    borderRadius: 20,
    borderRightWidth: 3,
    height: 67,
    left: '53%',
    position: 'absolute',
    top: 63,
    transform: [{ rotate: '-13deg' }],
    width: 50,
  },
  mapLabel: {
    color: '#748176',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.8,
    position: 'absolute',
  },
  mapLiveTag: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    flexDirection: 'row',
    left: 12,
    paddingHorizontal: 9,
    paddingVertical: 7,
    position: 'absolute',
    top: 12,
  },
  liveDot: {
    backgroundColor: '#43A979',
    borderRadius: 4,
    height: 7,
    marginRight: 5,
    width: 7,
  },
  mapLiveText: {
    color: colors.greenDark,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  mapBus: {
    alignItems: 'center',
    backgroundColor: colors.green,
    borderColor: colors.white,
    borderRadius: 11,
    borderWidth: 2,
    flexDirection: 'row',
    left: '44%',
    paddingHorizontal: 7,
    paddingVertical: 5,
    position: 'absolute',
    top: 91,
  },
  mapBusText: {
    color: colors.white,
    fontSize: 9,
    fontWeight: '900',
    marginLeft: 4,
  },
  mapStop: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.green,
    borderRadius: 7,
    borderWidth: 2,
    height: 14,
    justifyContent: 'center',
    left: '20%',
    position: 'absolute',
    top: 130,
    width: 14,
  },
  mapStopCore: {
    backgroundColor: colors.green,
    borderRadius: 3,
    height: 5,
    width: 5,
  },
  mapCampusPin: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 11,
    height: 27,
    justifyContent: 'center',
    position: 'absolute',
    right: '16%',
    top: 73,
    width: 27,
  },
  mapZoom: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    bottom: 11,
    height: 34,
    justifyContent: 'center',
    position: 'absolute',
    right: 11,
    width: 34,
  },
  arrivalCard: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    marginTop: 11,
    padding: 13,
  },
  arrivalIcon: {
    alignItems: 'center',
    backgroundColor: colors.greenPale,
    borderRadius: 13,
    height: 43,
    justifyContent: 'center',
    marginRight: 11,
    width: 43,
  },
  arrivalInfo: {
    flex: 1,
  },
  arrivalTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  arrivalTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  arrivalLive: {
    alignItems: 'center',
    backgroundColor: colors.greenPale,
    borderRadius: 6,
    flexDirection: 'row',
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  arrivalLiveText: {
    color: colors.green,
    fontSize: 8,
    fontWeight: '900',
  },
  arrivalSubtitle: {
    color: colors.body,
    fontSize: 10,
    marginTop: 6,
  },
  arrivalEta: {
    alignItems: 'center',
    marginLeft: 8,
    minWidth: 34,
  },
  arrivalEtaNumber: {
    color: colors.green,
    fontSize: 21,
    fontWeight: '900',
  },
  arrivalEtaUnit: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  detailsCard: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 14,
  },
  quickIcon: {
    alignItems: 'center',
    backgroundColor: colors.greenPale,
    borderRadius: 11,
    height: 36,
    justifyContent: 'center',
    marginBottom: 12,
    width: 36,
  },
  detailsCopy: {
    flex: 1,
    marginLeft: 10,
  },
  quickTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  quickDetail: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 4,
  },
  notice: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 18,
    paddingHorizontal: 2,
  },
  noticeIcon: {
    marginRight: 7,
  },
  noticeText: {
    color: colors.muted,
    flex: 1,
    fontSize: 10,
    lineHeight: 15,
  },
});
