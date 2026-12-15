import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { PageHeading, Screen } from '../../components/ui';
import { colors } from '../../components/theme';

export default function ProfileScreen() {
  // These switches demonstrate local UI state; no notification service is connected.
  const [tripAlerts, setTripAlerts] = useState(true);
  const [serviceUpdates, setServiceUpdates] = useState(true);

  return (
    <Screen scroll contentContainerStyle={styles.content}>
      <PageHeading eyebrow="YOUR ACCOUNT" title="Profile" subtitle="Your campus travel, all in one place." />

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>R</Text>
        </View>
        <View style={styles.profileCopy}>
          <Text style={styles.name}>Richy</Text>
          <Text style={styles.studentId}>Student · ITM University</Text>
          <View style={styles.programTag}>
            <MaterialCommunityIcons name="school-outline" size={12} color={colors.green} />
            <Text style={styles.programText}>B.Tech · Computer Science</Text>
          </View>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={21} color={colors.muted} />
      </View>

      <Text style={styles.groupTitle}>TRAVEL PREFERENCES</Text>
      <View style={styles.settingsCard}>
        <SettingRow
          icon="bell-ring-outline"
          title="Trip reminders"
          subtitle="Get notified before your bus arrives"
          value={tripAlerts}
          onValueChange={setTripAlerts}
        />
        <View style={styles.divider} />
        <SettingRow
          icon="alert-circle-outline"
          title="Service updates"
          subtitle="Route changes and campus notices"
          value={serviceUpdates}
          onValueChange={setServiceUpdates}
        />
      </View>

      <Text style={styles.groupTitle}>MORE</Text>
      <View style={styles.settingsCard}>
        <ActionRow icon="help-circle-outline" title="Help & support" />
        <View style={styles.divider} />
        <ActionRow icon="shield-check-outline" title="Privacy & safety" />
        <View style={styles.divider} />
        <ActionRow icon="information-outline" title="About ITM Bus Tracker" />
      </View>

      <Pressable style={({ pressed }) => [styles.signOut, pressed && styles.pressed]}>
        <MaterialCommunityIcons name="logout-variant" size={18} color={colors.red} />
        <Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
      <Text style={styles.version}>ITM BUS TRACKER · DEMO VERSION 1.0</Text>
    </Screen>
  );
}

function SettingRow({ icon, title, subtitle, value, onValueChange }) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingIcon}>
        <MaterialCommunityIcons name={icon} size={19} color={colors.green} />
      </View>
      <View style={styles.settingCopy}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      <Switch
        accessibilityLabel={title}
        onValueChange={onValueChange}
        thumbColor={colors.white}
        trackColor={{ false: '#D8DEDA', true: '#8CC8A6' }}
        value={value}
      />
    </View>
  );
}

function ActionRow({ icon, title }) {
  return (
    <Pressable style={({ pressed }) => [styles.actionRow, pressed && styles.pressed]}>
      <MaterialCommunityIcons name={icon} size={20} color={colors.body} />
      <Text style={styles.actionTitle}>{title}</Text>
      <MaterialCommunityIcons name="chevron-right" size={20} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 30,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 19,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 16,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#DDEBE3',
    borderRadius: 18,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  avatarText: {
    color: colors.greenDark,
    fontSize: 15,
    fontWeight: '900',
  },
  profileCopy: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
  },
  studentId: {
    color: colors.body,
    fontSize: 11,
    marginTop: 3,
  },
  programTag: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.greenPale,
    borderRadius: 7,
    flexDirection: 'row',
    gap: 4,
    marginTop: 8,
    paddingHorizontal: 7,
    paddingVertical: 5,
  },
  programText: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '700',
  },
  groupTitle: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
    marginBottom: 10,
    marginLeft: 2,
    marginTop: 24,
  },
  settingsCard: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 17,
    borderWidth: 1,
    paddingHorizontal: 14,
  },
  settingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 73,
    paddingVertical: 10,
  },
  settingIcon: {
    alignItems: 'center',
    backgroundColor: colors.greenPale,
    borderRadius: 11,
    height: 36,
    justifyContent: 'center',
    marginRight: 10,
    width: 36,
  },
  settingCopy: {
    flex: 1,
  },
  settingTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  settingSubtitle: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 4,
  },
  divider: {
    backgroundColor: colors.line,
    height: 1,
    marginLeft: 46,
  },
  actionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 51,
  },
  actionTitle: {
    color: colors.ink,
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 11,
  },
  signOut: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.redPale,
    borderRadius: 12,
    flexDirection: 'row',
    gap: 8,
    marginTop: 24,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  signOutText: {
    color: colors.red,
    fontSize: 12,
    fontWeight: '800',
  },
  version: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginTop: 18,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
