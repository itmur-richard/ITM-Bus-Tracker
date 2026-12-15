import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PageHeading, Screen } from '../../components/ui';
import { colors } from '../../components/theme';

const initialAlerts = [
  {
    id: 'service',
    icon: 'bus-alert',
    title: 'Bus 20 is running on time',
    message: 'Your College to Mowa bus is 10 minutes away from the ITM campus stop.',
    time: 'Just now',
    tone: 'green',
  },
  {
    id: 'schedule',
    icon: 'clock-alert-outline',
    title: 'Evening schedule reminder',
    message: 'The last campus shuttle departs at 7:30 PM today. Plan your return trip.',
    time: '24 min ago',
    tone: 'orange',
  },
  {
    id: 'weather',
    icon: 'weather-cloudy',
    title: 'A quick travel tip',
    message: 'Allow a few extra minutes during peak campus departure hours.',
    time: '2 hours ago',
    tone: 'blue',
  },
];

const toneStyles = {
  green: { backgroundColor: colors.greenPale, color: colors.green },
  orange: { backgroundColor: colors.orangePale, color: colors.orange },
  blue: { backgroundColor: '#EDF1FB', color: '#5476C7' },
};

export default function AlertsScreen() {
  const [readAlerts, setReadAlerts] = useState([]);
  const unreadCount = initialAlerts.length - readAlerts.length;

  function markAllRead() {
    setReadAlerts(initialAlerts.map((alert) => alert.id));
  }

  function toggleRead(id) {
    setReadAlerts((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <Screen scroll contentContainerStyle={styles.content}>
      <PageHeading
        eyebrow="STAY IN THE LOOP"
        title="Notifications"
        subtitle={unreadCount ? `${unreadCount} updates to catch up on` : 'You’re all caught up.'}
        right={
          unreadCount ? (
            <Pressable onPress={markAllRead} hitSlop={8}>
              <Text style={styles.markRead}>Mark all read</Text>
            </Pressable>
          ) : null
        }
      />

      <View style={styles.todayLabel}>
        <Text style={styles.todayText}>TODAY</Text>
        <View style={styles.todayLine} />
      </View>
      {initialAlerts.map((alert) => {
        const isRead = readAlerts.includes(alert.id);
        const tone = toneStyles[alert.tone];
        return (
          <Pressable
            key={alert.id}
            accessibilityRole="button"
            onPress={() => toggleRead(alert.id)}
            style={[styles.alertCard, isRead && styles.readCard]}
          >
            <View style={[styles.alertIcon, { backgroundColor: tone.backgroundColor }]}>
              <MaterialCommunityIcons name={alert.icon} size={21} color={tone.color} />
            </View>
            <View style={styles.alertCopy}>
              <View style={styles.alertTitleRow}>
                <Text style={styles.alertTitle}>{alert.title}</Text>
                {!isRead ? <View style={styles.unreadDot} /> : null}
              </View>
              <Text style={styles.alertMessage}>{alert.message}</Text>
              <Text style={styles.alertTime}>{alert.time}</Text>
            </View>
          </Pressable>
        );
      })}

      <View style={styles.preferencesCard}>
        <View style={styles.preferenceIcon}>
          <MaterialCommunityIcons name="bell-check-outline" size={20} color={colors.green} />
        </View>
        <View style={styles.preferenceCopy}>
          <Text style={styles.preferenceTitle}>You’re in control</Text>
          <Text style={styles.preferenceText}>Notification preferences can be managed from your profile.</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 30,
  },
  markRead: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '700',
  },
  todayLabel: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginBottom: 13,
  },
  todayText: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  todayLine: {
    backgroundColor: colors.line,
    flex: 1,
    height: 1,
  },
  alertCard: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 11,
    padding: 14,
  },
  readCard: {
    opacity: 0.65,
  },
  alertIcon: {
    alignItems: 'center',
    borderRadius: 13,
    height: 43,
    justifyContent: 'center',
    marginRight: 11,
    width: 43,
  },
  alertCopy: {
    flex: 1,
  },
  alertTitleRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  alertTitle: {
    color: colors.ink,
    flex: 1,
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
    paddingRight: 6,
  },
  unreadDot: {
    backgroundColor: colors.green,
    borderRadius: 4,
    height: 7,
    marginTop: 5,
    width: 7,
  },
  alertMessage: {
    color: colors.body,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  alertTime: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '600',
    marginTop: 9,
  },
  preferencesCard: {
    alignItems: 'center',
    backgroundColor: '#EDF5F0',
    borderRadius: 16,
    flexDirection: 'row',
    marginTop: 9,
    padding: 14,
  },
  preferenceIcon: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    height: 40,
    justifyContent: 'center',
    marginRight: 11,
    width: 40,
  },
  preferenceCopy: {
    flex: 1,
  },
  preferenceTitle: {
    color: colors.greenDark,
    fontSize: 12,
    fontWeight: '800',
  },
  preferenceText: {
    color: colors.body,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },
});
