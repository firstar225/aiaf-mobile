import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFInput } from '../../components/ui/AIAFInput';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { registerSchema } from '../../utils/validators';
import { useAuth } from '../../hooks/useAuth';

export default function RegisterScreen() {
  const { register, isLoading, error } = useAuth();
  const [step, setStep] = useState(1);

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      country: 'Côte d\'Ivoire',
      acceptTerms: false,
      acceptMarketing: false,
    },
  });

  const onSubmit: any = async (data: any) => {
    try {
      await register(data);
      router.replace('/(tabs)');
    } catch {}
  };

  return (
    <ScreenWrapper scroll style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Créer un compte</Text>
        <Text style={styles.subtitle}>Rejoignez l'espace AIAF</Text>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {step === 1 && (
        <>
          <Controller
            control={control}
            name="firstName"
            render={({ field: { onChange, value } }) => (
              <AIAFInput label="Prénom" placeholder="Votre prénom" value={value} onChangeText={onChange} error={errors.firstName?.message} />
            )}
          />
          <Controller
            control={control}
            name="lastName"
            render={({ field: { onChange, value } }) => (
              <AIAFInput label="Nom" placeholder="Votre nom" value={value} onChangeText={onChange} error={errors.lastName?.message} />
            )}
          />
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <AIAFInput label="Email" placeholder="votre@email.com" keyboardType="email-address" autoCapitalize="none" value={value} onChangeText={onChange} error={errors.email?.message} />
            )}
          />
          <Controller
            control={control}
            name="phone"
            render={({ field: { onChange, value } }) => (
              <AIAFInput label="Téléphone" placeholder="+225 XX XX XX XX XX" keyboardType="phone-pad" value={value} onChangeText={onChange} error={errors.phone?.message} />
            )}
          />
          <AIAFButton title="Suivant" onPress={() => setStep(2)} fullWidth size="lg" />
        </>
      )}

      {step === 2 && (
        <>
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <AIAFInput label="Mot de passe" placeholder="Min 8 caractères" secureTextEntry value={value} onChangeText={onChange} error={errors.password?.message} />
            )}
          />
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, value } }) => (
              <AIAFInput label="Confirmer le mot de passe" placeholder="Retaper le mot de passe" secureTextEntry value={value} onChangeText={onChange} error={errors.confirmPassword?.message} />
            )}
          />
          <View style={styles.rowButtons}>
            <AIAFButton title="Retour" onPress={() => setStep(1)} variant="outline" style={styles.halfBtn} />
            <AIAFButton title="S'inscrire" onPress={handleSubmit(onSubmit)} loading={isLoading} style={styles.halfBtn} />
          </View>
        </>
      )}

      <AIAFButton
        title="Déjà un compte ? Connectez-vous"
        onPress={() => router.push('/(auth)/login')}
        variant="ghost"
        size="sm"
        style={styles.loginLink}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: AIAF_COLORS.neutral[900],
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: AIAF_COLORS.neutral[500],
  },
  errorBanner: {
    backgroundColor: AIAF_COLORS.accent.redLight,
    padding: AIAF_SPACING.md,
    borderRadius: AIAF_RADIUS.md,
    marginBottom: AIAF_SPACING.base,
  },
  errorText: {
    color: AIAF_COLORS.accent.red,
    fontSize: 13,
  },
  rowButtons: {
    flexDirection: 'row',
    gap: AIAF_SPACING.md,
  },
  halfBtn: {
    flex: 1,
  },
  loginLink: {
    marginTop: 20,
  },
});
