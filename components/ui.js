import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors } from './theme';

export function Screen({ children, scroll = false, contentContainerStyle, style }) {
  return (
    <SafeAreaView edges={['top']} style={[styles.safeArea, style]}>
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
        >
          {children}
        </ScrollView>
      ) : (
        children
      )}
    </SafeAreaView>
  );
}

export function PageHeading({ eyebrow, title, subtitle, right }) {
  return (
    <View style={styles.heading}>
      <View style={styles.headingCopy}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function SectionHeading({ title, action, onPress }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <Pressable onPress={onPress} hitSlop={8}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function RouteCard({ route, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.routeCard, pressed && styles.pressed]}>
      <View style={[styles.routeIcon, { backgroundColor: `${route.color}14` }]}>
        <MaterialCommunityIcons name="bus" size={22} color={route.color} />
      </View>
      <View style={styles.routeCopy}>
        <View style={styles.routeNameRow}>
          <Text style={styles.routeName}>{route.name}</Text>
          <Text style={styles.routeId}>{route.id}</Text>
        </View>
        <Text style={styles.routeDirection}>{route.direction}</Text>
        <View style={styles.routeMeta}>
          <MaterialCommunityIcons name="clock-outline" size={14} color={colors.muted} />
          <Text style={styles.routeMetaText}>{route.departure}</Text>
          <View style={styles.metaDot} />
          <Text style={styles.routeMetaText}>{route.stops} stops</Text>
        </View>
      </View>
      <View style={styles.routeEta}>
        <Text style={styles.etaNumber}>{route.eta}</Text>
        <Text style={styles.etaUnit}>min</Text>
      </View>
    </Pressable>
  );
}

export function IconButton({ icon, onPress, badge, accessibilityLabel }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
    >
      <MaterialCommunityIcons name={icon} size={21} color={colors.ink} />
      {badge ? <View style={styles.badge} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  scrollContent: {
    alignSelf: 'center',
    maxWidth: 560,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
    width: '100%',
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  headingCopy: {
    flex: 1,
  },
  eyebrow: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.15,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.ink,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.body,
    fontSize: 13,
    marginTop: 5,
  },
  sectionHeading: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 24,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  sectionAction: {
    color: colors.green,
    fontSize: 13,
    fontWeight: '700',
  },
  routeCard: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 11,
    padding: 14,
  },
  routeIcon: {
    alignItems: 'center',
    borderRadius: 13,
    height: 44,
    justifyContent: 'center',
    marginRight: 12,
    width: 44,
  },
  routeCopy: {
    flex: 1,
    minWidth: 0,
  },
  routeNameRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 7,
  },
  routeName: {
    color: colors.ink,
    flexShrink: 1,
    fontSize: 14,
    fontWeight: '800',
  },
  routeId: {
    backgroundColor: colors.canvas,
    borderRadius: 5,
    color: colors.body,
    fontSize: 9,
    fontWeight: '800',
    overflow: 'hidden',
    paddingHorizontal: 5,
    paddingVertical: 3,
  },
  routeDirection: {
    color: colors.body,
    fontSize: 11,
    marginTop: 4,
  },
  routeMeta: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 8,
  },
  routeMetaText: {
    color: colors.muted,
    fontSize: 10,
    marginLeft: 4,
  },
  metaDot: {
    backgroundColor: colors.muted,
    borderRadius: 2,
    height: 3,
    marginHorizontal: 7,
    width: 3,
  },
  routeEta: {
    alignItems: 'center',
    backgroundColor: colors.greenPale,
    borderRadius: 11,
    justifyContent: 'center',
    marginLeft: 8,
    minWidth: 48,
    paddingHorizontal: 7,
    paddingVertical: 7,
  },
  etaNumber: {
    color: colors.green,
    fontSize: 17,
    fontWeight: '800',
  },
  etaUnit: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '700',
    marginTop: -1,
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderRadius: 14,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  badge: {
    backgroundColor: colors.orange,
    borderColor: colors.white,
    borderRadius: 5,
    borderWidth: 1.5,
    height: 9,
    position: 'absolute',
    right: 9,
    top: 8,
    width: 9,
  },
  pressed: {
    opacity: 0.78,
  },
});
