import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { AIAFDivider } from '../../components/ui/AIAFDivider';
import { AIAFInput } from '../../components/ui/AIAFInput';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { biometricService } from '../../services/biometric';
import { haptics } from '../../utils/haptics';
import { useAuth } from '../../hooks/useAuth';

export default function SettingsScreen() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [biometric, setBiometric] = useState(false);
  const [biometricType, setBiometricType] = useState<'face' | 'fingerprint' | 'iris' | null>(null);
  const [langue, setLangue] = useState<'fr' | 'en'>('fr');

  useEffect(() => {
    (async () => {
      const enabled = await biometricService.isEnabled();
      setBiometric(enabled);
      const type = await biometricService.getBiometricType();
      setBiometricType(type);
    })();
  }, []);

  const handleBiometricToggle = async (value: boolean) => {
    haptics.selection();
    if (value) {
      const auth = await biometricService.authenticate('Activer la connexion biométrique');
      if (auth && user) {
        await biometricService.enable(user.id);
        setBiometric(true);
        haptics.success();
      }
    } else {
      await biometricService.disable();
      setBiometric(false);
    }
  };

  const biometricLabel = biometricType === 'face' ? 'Face ID'
    : biometricType === 'fingerprint' ? 'Empreinte digitale'
    : biometricType === 'iris' ? 'Reconnaissance iridienne'
    : 'Biométrie';

  return (
    <ScreenWrapper noPadding>
      <Header title="Paramètres" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Profil</Text>
        <AIAFCard>
          <AIAFInput label="Prénom" value={user?.firstName || ''} placeholder="" />
          <AIAFInput label="Nom" value={user?.lastName || ''} placeholder="" />
          <AIAFInput label="Téléphone" value={user?.phone || ''} placeholder="" />
          <AIAFButton title="Enregistrer" onPress={() => haptics.success()} size="sm" />
        </AIAFCard>

        <Text style={styles.sectionTitle}>Sécurité</Text>
        <AIAFCard>
          <AIAFButton title="Changer le mot de passe" onPress={() => haptics.medium()} variant="outline" fullWidth />
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Connexion {biometricLabel}</Text>
            <Switch
              value={biometric}
              onValueChange={handleBiometricToggle}
              trackColor={{ false: AIAF_COLORS.neutral[300], true: AIAF_COLORS.primary[200] }}
              thumbColor={biometric ? AIAF_COLORS.primary[500] : AIAF_COLORS.neutral[400]}
            />
          </View>
        </AIAFCard>

        <Text style={styles.sectionTitle}>Notifications</Text>
        <AIAFCard>
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Activer les notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: AIAF_COLORS.neutral[300], true: AIAF_COLORS.primary[200] }}
              thumbColor={notifications ? AIAF_COLORS.primary[500] : AIAF_COLORS.neutral[400]}
            />
          </View>
          {notifications && (
            <>
              {['Réservations', 'Projets', 'Nouvelles offres', 'Paiements', 'Documents', 'Promotions'].map((cat) => (
                <View key={cat} style={styles.switchRow}>
                  <Text style={styles.switchLabel}>{cat}</Text>
                  <Switch value={true} onValueChange={() => haptics.selection()} />
                </View>
              ))}
            </>
          )}
        </AIAFCard>

        <Text style={styles.sectionTitle}>Langue</Text>
        <AIAFCard>
          <TouchableOpacity style={styles.langRow} onPress={() => { setLangue('fr'); haptics.selection(); }}>
            <Text style={styles.langText}>Français</Text>
            {langue === 'fr' && <Text style={styles.langCheck}>✓</Text>}
          </TouchableOpacity>
          <TouchableOpacity style={styles.langRow} onPress={() => { setLangue('en'); haptics.selection(); }}>
            <Text style={styles.langText}>English</Text>
            {langue === 'en' && <Text style={styles.langCheck}>✓</Text>}
          </TouchableOpacity>
        </AIAFCard>

        <AIAFDivider />

        <TouchableOpacity>
          <Text style={styles.link}>Politique de confidentialité</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.link}>Conditions générales d'utilisation</Text>
        </TouchableOpacity>

        <AIAFButton
          title="Supprimer mon compte"
          onPress={() => haptics.warning()}
          variant="ghost"
          style={{ borderColor: AIAF_COLORS.accent.red, marginTop: 24 }}
        />

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: AIAF_SPACING.md, marginTop: AIAF_SPACING.lg },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  switchLabel: { fontSize: 14, color: AIAF_COLORS.neutral[700] },
  langRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  langText: { fontSize: 15, color: AIAF_COLORS.neutral[700] },
  langCheck: { fontSize: 18, color: AIAF_COLORS.accent.green, fontWeight: '700' },
  link: { fontSize: 14, color: AIAF_COLORS.primary[500], paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  version: { fontSize: 12, color: AIAF_COLORS.neutral[400], textAlign: 'center', marginTop: 32 },
});
