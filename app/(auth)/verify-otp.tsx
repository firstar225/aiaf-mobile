import { useState, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, TextInput, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { useAuth } from '../../hooks/useAuth';

export default function VerifyOTPScreen() {
  const { phone, email } = useLocalSearchParams<{ phone: string; email?: string }>();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputs = useRef<(TextInput | null)[]>([]);
  const [resending, setResending] = useState(false);

  const isComplete = code.every((d) => d !== '');

  const handleVerify = () => {
    if (!isComplete) return;
    const otp = code.join('');
    // TODO: vérifier l'OTP
    router.replace('/(tabs)');
  };

  const handleResendCode = useCallback(async () => {
    if (!phone) return;
    setResending(true);
    try {
      const { authService } = await import('../../services/auth');
      if (email) {
        await authService.resetPassword(email);
      }
      Alert.alert('Code renvoyé', `Un nouveau code a été envoyé au ${phone}`);
    } catch {
      Alert.alert('Erreur', 'Impossible de renvoyer le code. Réessayez.');
    } finally {
      setResending(false);
    }
  }, [phone, email]);

  return (
    <ScreenWrapper scroll style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Vérification</Text>
        <Text style={styles.subtitle}>
          Entrez le code à 6 chiffres envoyé par SMS
        </Text>
      </View>

      <View style={styles.otpContainer}>
        {code.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => { inputs.current[index] = ref; }}
            style={styles.otpInput}
            maxLength={1}
            keyboardType="number-pad"
            value={digit}
            onChangeText={(text) => {
              const newCode = [...code];
              newCode[index] = text;
              setCode(newCode);
              if (text && index < 5) {
                inputs.current[index + 1]?.focus();
              }
            }}
            onKeyPress={({ nativeEvent }) => {
              if (nativeEvent.key === 'Backspace' && !digit && index > 0) {
                inputs.current[index - 1]?.focus();
              }
            }}
          />
        ))}
      </View>

      <AIAFButton title="Vérifier" onPress={handleVerify} disabled={!isComplete} fullWidth size="lg" />
      <AIAFButton title="Renvoyer le code" onPress={() => {}} variant="ghost" size="sm" />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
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
    textAlign: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 32,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderWidth: 1.5,
    borderColor: AIAF_COLORS.neutral[300],
    borderRadius: AIAF_RADIUS.md,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: AIAF_COLORS.neutral[900],
  },
});
