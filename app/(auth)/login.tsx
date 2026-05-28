import { Redirect, router } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFInput } from '../../components/ui/AIAFInput';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../utils/validators';
import { useAuth } from '../../hooks/useAuth';
import { biometricService } from '../../services/biometric';
import { haptics } from '../../utils/haptics';

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginScreen() {
  const { isAuthenticated, login, isLoading, error, clearError } = useAuth();

  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const onSubmit = async (data: LoginFormData) => {
    try {
      haptics.medium();
      await login(data.email, data.password);
      haptics.success();
    } catch {
      haptics.error();
    }
  };

  const handleBiometricLogin = async () => {
    const result = await biometricService.authenticateAndLogin();
    if (result.success && result.userId) {
      const { loadUser } = useAuthStore.getState();
      await loadUser();
      haptics.success();
      router.replace('/(tabs)');
    }
  };

  const handleGoogleLogin = async () => {
    try {
      haptics.medium();
      const { socialAuthService } = await import('../../services/socialAuth');
      await socialAuthService.signInWithGoogle();
      haptics.success();
    } catch {
      haptics.error();
    }
  };

  const handleAppleLogin = async () => {
    try {
      haptics.medium();
      const { socialAuthService } = await import('../../services/socialAuth');
      await socialAuthService.signInWithApple();
      haptics.success();
    } catch {
      haptics.error();
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      const available = await biometricService.isAvailable();
      if (!available || !mounted) return;
      const result = await biometricService.authenticateAndLogin();
      if (result.success && mounted) {
        router.replace('/(tabs)');
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <ScreenWrapper scroll style={styles.container}>
      <View style={styles.logoSection}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>AIAF</Text>
        </View>
        <Text style={styles.title}>Bienvenue</Text>
        <Text style={styles.subtitle}>Connectez-vous à votre espace AIAF</Text>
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

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <AIAFInput
            label="Mot de passe"
            placeholder="Votre mot de passe"
            secureTextEntry
            value={value}
            onChangeText={onChange}
            error={errors.password?.message}
          />
        )}
      />

      <AIAFButton
        title="Se connecter"
        onPress={handleSubmit(onSubmit)}
        loading={isLoading}
        fullWidth
        size="lg"
      />

      <View style={styles.footer}>
        <AIAFButton
          title="Mot de passe oublié ?"
          onPress={() => router.push('/(auth)/forgot-password')}
          variant="ghost"
          size="sm"
        />
        <AIAFButton
          title="Créer un compte"
          onPress={() => router.push('/(auth)/register')}
          variant="outline"
          size="sm"
        />
      </View>

      <View style={styles.socialSection}>
        <Text style={styles.socialText}>Ou continuez avec</Text>
        <View style={styles.socialButtons}>
          <AIAFButton title="Google" onPress={handleGoogleLogin} variant="outline" style={styles.socialBtn} loading={isLoading} />
          {Platform.OS === 'ios' && (
            <AIAFButton title="Apple" onPress={handleAppleLogin} variant="outline" style={styles.socialBtn} loading={isLoading} />
          )}
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: AIAF_COLORS.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 28,
    fontWeight: '800',
    color: AIAF_COLORS.white,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: AIAF_SPACING.base,
  },
  socialSection: {
    marginTop: 40,
    alignItems: 'center',
  },
  socialText: {
    fontSize: 13,
    color: AIAF_COLORS.neutral[400],
    marginBottom: AIAF_SPACING.md,
  },
  socialButtons: {
    flexDirection: 'row',
    gap: AIAF_SPACING.md,
  },
  socialBtn: {
    flex: 1,
  },
});
