import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING } from '../../constants';
import { AIAFInput } from '../../components/ui/AIAFInput';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordSchema } from '../../utils';
import { authService } from '../../services/auth';

type FormData = {
  email?: string;
  phone?: string;
};

export default function ForgotPasswordScreen() {
  const [sent, setSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: FormData) => {
    if (!data.email) return;
    try {
      setIsLoading(true);
      setError(null);
      await authService.resetPassword(data.email);
      setSent(true);
    } catch (err: any) {
      setError(err.code === 'auth/user-not-found'
        ? 'Aucun compte trouvé avec cet email'
        : 'Erreur lors de l\'envoi du lien');
    } finally {
      setIsLoading(false);
    }
  };

  if (sent) {
    return (
      <ScreenWrapper scroll style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Email envoyé</Text>
          <Text style={styles.subtitle}>
            Un lien de réinitialisation a été envoyé à votre adresse email. Vérifiez votre boîte de réception.
          </Text>
        </View>
        <AIAFButton title="Retour à la connexion" onPress={() => router.back()} fullWidth size="lg" />
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper scroll style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mot de passe oublié</Text>
        <Text style={styles.subtitle}>
          Entrez votre email pour recevoir un lien de réinitialisation
        </Text>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <AIAFInput
            label="Email"
            placeholder="votre@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={onChange}
            error={errors.email?.message}
          />
        )}
      />

      <AIAFButton title="Envoyer le lien" onPress={handleSubmit(onSubmit)} loading={isLoading} fullWidth size="lg" />
      <AIAFButton title="Retour" onPress={() => router.back()} variant="ghost" size="sm" style={{ marginTop: 12 }} />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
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
    fontSize: 14,
    color: AIAF_COLORS.neutral[500],
    lineHeight: 20,
  },
  errorBanner: {
    backgroundColor: AIAF_COLORS.accent.redLight,
    padding: AIAF_SPACING.md,
    borderRadius: 10,
    marginBottom: AIAF_SPACING.base,
  },
  errorText: {
    color: AIAF_COLORS.accent.red,
    fontSize: 13,
  },
});
