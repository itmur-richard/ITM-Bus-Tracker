import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../components/theme';

const tabIcons = {
  index: 'view-dashboard-outline',
  routes: 'map-marker-path',
  alerts: 'bell-outline',
  profile: 'account-outline',
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginBottom: 4 },
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name={tabIcons[route.name]} size={size} color={color} />
        ),
        tabBarStyle: {
          alignSelf: 'center',
          height: 66,
          maxWidth: 560,
          paddingTop: 8,
          paddingBottom: 7,
          backgroundColor: colors.white,
          borderTopColor: colors.line,
          borderTopWidth: 1,
          elevation: 0,
          width: '100%',
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="routes" options={{ title: 'Routes' }} />
      <Tabs.Screen name="alerts" options={{ title: 'Alerts' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
