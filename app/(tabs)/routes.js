import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { PageHeading, RouteCard, Screen } from '../../components/ui';
import { colors } from '../../components/theme';
import { routes } from '../../data/routes';

export default function RoutesScreen() {
  return (
    <Screen scroll contentContainerStyle={styles.content}>
      <PageHeading eyebrow="ITM UNIVERSITY · RAIPUR" title="Bus 20" subtitle="College to Mowa." />

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Today&apos;s route</Text>
        <Text style={styles.routeCount}>1 bus</Text>
      </View>
      <RouteCard route={routes[0]} onPress={() => router.push(`/route/${routes[0].id}`)} />
      <View style={styles.driverCard}>
        <View style={styles.driverIcon}>
          <MaterialCommunityIcons name="account" size={22} color={colors.green} />
        </View>
        <View>
          <Text style={styles.driverLabel}>Driver</Text>
          <Text style={styles.driverName}>Ravi Yadav</Text>
        </View>
      </View>
      <View style={styles.footerNote}>
        <MaterialCommunityIcons name="information-outline" size={16} color={colors.muted} />
        <Text style={styles.footerText}>Times and route information are sample data for this demo.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 28,
  },
  listHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  listTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  routeCount: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '700',
  },
  driverCard: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    marginTop: 8,
    padding: 14,
  },
  driverIcon: {
    alignItems: 'center',
    backgroundColor: colors.greenPale,
    borderRadius: 12,
    height: 42,
    justifyContent: 'center',
    marginRight: 11,
    width: 42,
  },
  driverLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
  },
  driverName: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 3,
  },
  footerNote: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
    marginTop: 9,
  },
  footerText: {
    color: colors.muted,
    flex: 1,
    fontSize: 10,
    lineHeight: 15,
  },
});
