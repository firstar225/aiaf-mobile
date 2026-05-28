import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Link, router } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS, AIAF_SHADOWS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { AIAFDivider } from '../../components/ui/AIAFDivider';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { useAuth } from '../../hooks/useAuth';
import { useDashboard } from '../../hooks/useDashboard';

const menuItems = [
  { icon: '📊', title: 'Tableau de bord', route: '/compte/dashboard' },
  { icon: '📋', title: 'Mes réservations', route: '/compte/mes-reservations' },
  { icon: '🏗️', title: 'Mes projets', route: '/compte/mes-projets' },
  { icon: '📄', title: 'Mes documents', route: '/compte/documents' },
  { icon: '⚙️', title: 'Paramètres', route: '/compte/parametres' },
];

export default function ProfileScreen() {
  const { user, isAuthenticated, logout } = useAuth();
  const { reservationCount, subscriptionCount } = useDashboard();

  if (!isAuthenticated) {
    return (
      <ScreenWrapper>
        <View style={styles.notLoggedIn}>
          <View style={styles.logoBig}>
            <Text style={styles.logoBigText}>AIAF</Text>
          </View>
          <Text style={styles.title}>Espace personnel</Text>
          <Text style={styles.subtitle}>Connectez-vous pour accéder à votre espace</Text>
          <AIAFButton title="Se connecter" onPress={() => router.push('/(auth)/login')} fullWidth size="lg" />
          <AIAFButton title="Créer un compte" onPress={() => router.push('/(auth)/register')} variant="outline" fullWidth size="md" style={{ marginTop: 12 }} />
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper scroll>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
          </Text>
        </View>
        <Text style={styles.userName}>{user?.firstName} {user?.lastName}</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
        <Text style={styles.userPhone}>{user?.phone}</Text>
      </View>

      <AIAFCard style={styles.statsCard}>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{reservationCount}</Text>
            <Text style={styles.statLabel}>Réservations</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{subscriptionCount}</Text>
            <Text style={styles.statLabel}>Projets</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Documents</Text>
          </View>
        </View>
      </AIAFCard>

      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={item.title}
            style={styles.menuItem}
            onPress={() => router.push(item.route as any)}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuTitle}>{item.title}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <AIAFDivider />

      <AIAFButton
        title="Se déconnecter"
        onPress={logout}
        variant="outline"
        fullWidth
        style={styles.logoutBtn}
      />

      <Text style={styles.version}>Version 1.0.0</Text>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  notLoggedIn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logoBig: {
    width: 100,
    height: 100,
    borderRadius: 25,
    backgroundColor: AIAF_COLORS.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  logoBigText: {
    fontSize: 36,
    fontWeight: '800',
    color: AIAF_COLORS.white,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: AIAF_COLORS.neutral[900],
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: AIAF_COLORS.neutral[500],
    textAlign: 'center',
    marginBottom: 32,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: AIAF_SPACING.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: AIAF_COLORS.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: AIAF_SPACING.base,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: AIAF_COLORS.white,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: AIAF_COLORS.neutral[900],
  },
  userEmail: {
    fontSize: 14,
    color: AIAF_COLORS.neutral[500],
    marginTop: 4,
  },
  userPhone: {
    fontSize: 14,
    color: AIAF_COLORS.neutral[400],
  },
  statsCard: {
    marginBottom: AIAF_SPACING.lg,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: AIAF_SPACING.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: AIAF_COLORS.primary[500],
  },
  statLabel: {
    fontSize: 12,
    color: AIAF_COLORS.neutral[500],
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: AIAF_COLORS.neutral[200],
  },
  menuSection: {
    marginBottom: AIAF_SPACING.base,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: AIAF_SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: AIAF_COLORS.neutral[100],
  },
  menuIcon: {
    fontSize: 22,
    marginRight: AIAF_SPACING.md,
  },
  menuTitle: {
    flex: 1,
    fontSize: 15,
    color: AIAF_COLORS.neutral[900],
    fontWeight: '500',
  },
  menuBadge: {
    backgroundColor: AIAF_COLORS.accent.red,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: AIAF_SPACING.sm,
  },
  menuBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: AIAF_COLORS.white,
  },
  menuArrow: {
    fontSize: 20,
    color: AIAF_COLORS.neutral[400],
  },
  logoutBtn: {
    marginTop: AIAF_SPACING.lg,
    borderColor: AIAF_COLORS.accent.red,
  },
  version: {
    fontSize: 12,
    color: AIAF_COLORS.neutral[400],
    textAlign: 'center',
    marginTop: AIAF_SPACING.xl,
    marginBottom: 40,
  },
});
