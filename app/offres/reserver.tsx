import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFInput } from '../../components/ui/AIAFInput';
import { AIAFCard } from '../../components/ui/AIAFCard';
import { Stepper } from '../../components/forms/Stepper';
import { FormStep } from '../../components/forms/FormStep';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { AIAFDivider } from '../../components/ui/AIAFDivider';
import { AIAFDatePicker } from '../../components/forms/AIAFDatePicker';
import { AIAFTimePicker } from '../../components/forms/AIAFTimePicker';
import { reservationSchema } from '../../utils';
import { formatFCFA } from '../../utils';

type ReservationFormData = {
  fullName: string;
  phone: string;
  email: string;
  profession: string;
  preferredVisitDate: Date;
  preferredVisitTime: string;
  message?: string;
  paymentMode: 'cash' | 'virement' | 'orange_money' | 'mtn_momo' | 'wave';
};

const steps = ['Infos personnelles', 'Date & modalités', 'Confirmation'];

const timeSlots = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
const paymentModes = [
  { value: 'cash', label: 'Espèces' },
  { value: 'virement', label: 'Virement bancaire' },
  { value: 'orange_money', label: 'Orange Money' },
  { value: 'mtn_momo', label: 'MTN MoMo' },
  { value: 'wave', label: 'Wave' },
] as const;

export default function ReservationScreen() {
  const { offerId } = useLocalSearchParams<{ offerId: string }>();
  const [step, setStep] = useState(0);

  const { control, handleSubmit, formState: { errors }, watch } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      fullName: '',
      phone: '+225 ',
      email: '',
      profession: '',
      preferredVisitTime: '',
      paymentMode: 'orange_money',
    },
  });

  const values = watch();

  const onSubmit = async (data: ReservationFormData) => {
    // TODO: envoyer la réservation
  };

  return (
    <ScreenWrapper noPadding>
      <Header title="Réserver" subtitle="Offre AIAF" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Stepper steps={steps} currentStep={step} />

        {step === 0 && (
          <FormStep>
            <Text style={styles.stepTitle}>Informations personnelles</Text>
            <Controller control={control} name="fullName" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Nom complet" placeholder="Jean Kouassi" value={value} onChangeText={onChange} error={errors.fullName?.message} />
            )} />
            <Controller control={control} name="phone" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Téléphone" placeholder="+225 XX XX XX XX XX" keyboardType="phone-pad" value={value} onChangeText={onChange} error={errors.phone?.message} />
            )} />
            <Controller control={control} name="email" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Email" placeholder="jean@email.com" keyboardType="email-address" autoCapitalize="none" value={value} onChangeText={onChange} error={errors.email?.message} />
            )} />
            <Controller control={control} name="profession" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Profession" placeholder="Votre profession" value={value} onChangeText={onChange} error={errors.profession?.message} />
            )} />
            <AIAFButton title="Suivant" onPress={() => setStep(1)} fullWidth size="lg" />
          </FormStep>
        )}

        {step === 1 && (
          <FormStep>
            <Text style={styles.stepTitle}>Date et modalités</Text>
            <Controller control={control} name="preferredVisitDate" render={({ field: { onChange, value } }) => (
              <AIAFDatePicker label="Date de visite souhaitée" value={value} onChange={onChange} minimumDate={new Date()} error={errors.preferredVisitDate?.message} />
            )} />
            <Controller control={control} name="preferredVisitTime" render={({ field: { onChange, value } }) => (
              <AIAFTimePicker label="Créneau horaire" value={value} onChange={onChange} error={errors.preferredVisitTime?.message} />
            )} />
            <Controller control={control} name="paymentMode" render={({ field: { onChange, value } }) => (
              <>
                <Text style={styles.fieldLabel}>Mode de paiement</Text>
                {paymentModes.map((mode) => (
                  <TouchableOpacity
                    key={mode.value}
                    style={[styles.paymentOption, value === mode.value && styles.paymentOptionSelected]}
                    onPress={() => onChange(mode.value)}
                  >
                    <Text style={[styles.paymentText, value === mode.value && styles.paymentTextSelected]}>
                      {mode.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </>
            )} />
            <Controller control={control} name="message" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Message (optionnel)" placeholder="Votre message..." multiline numberOfLines={3} value={value} onChangeText={onChange} />
            )} />
            <View style={styles.rowButtons}>
              <AIAFButton title="Retour" onPress={() => setStep(0)} variant="outline" style={{ flex: 1 }} />
              <AIAFButton title="Suivant" onPress={() => setStep(2)} style={{ flex: 1 }} />
            </View>
          </FormStep>
        )}

        {step === 2 && (
          <FormStep>
            <Text style={styles.stepTitle}>Confirmation</Text>
            <AIAFCard>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>Nom</Text>
                <Text style={styles.confirmValue}>{values.fullName}</Text>
              </View>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>Téléphone</Text>
                <Text style={styles.confirmValue}>{values.phone}</Text>
              </View>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>Email</Text>
                <Text style={styles.confirmValue}>{values.email}</Text>
              </View>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>Paiement</Text>
                <Text style={styles.confirmValue}>{paymentModes.find(p => p.value === values.paymentMode)?.label}</Text>
              </View>
            </AIAFCard>
            <View style={styles.rowButtons}>
              <AIAFButton title="Retour" onPress={() => setStep(1)} variant="outline" style={{ flex: 1 }} />
              <AIAFButton title="Confirmer la réservation" onPress={handleSubmit(onSubmit)} style={{ flex: 1 }} />
            </View>
          </FormStep>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: AIAF_SPACING.base,
    paddingBottom: 60,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: AIAF_COLORS.neutral[900],
    marginBottom: AIAF_SPACING.lg,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: AIAF_COLORS.neutral[700],
    marginBottom: AIAF_SPACING.sm,
    marginTop: AIAF_SPACING.md,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: AIAF_SPACING.md,
  },
  timeSlot: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: AIAF_RADIUS.md,
    borderWidth: 1,
    borderColor: AIAF_COLORS.neutral[300],
  },
  timeSlotSelected: {
    backgroundColor: AIAF_COLORS.primary[500],
    borderColor: AIAF_COLORS.primary[500],
  },
  timeText: {
    fontSize: 14,
    color: AIAF_COLORS.neutral[700],
  },
  timeTextSelected: {
    color: AIAF_COLORS.white,
    fontWeight: '600',
  },
  paymentOption: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: AIAF_RADIUS.md,
    borderWidth: 1,
    borderColor: AIAF_COLORS.neutral[300],
    marginBottom: 8,
  },
  paymentOptionSelected: {
    backgroundColor: AIAF_COLORS.primary[50],
    borderColor: AIAF_COLORS.primary[500],
  },
  paymentText: {
    fontSize: 14,
    color: AIAF_COLORS.neutral[700],
  },
  paymentTextSelected: {
    color: AIAF_COLORS.primary[600],
    fontWeight: '600',
  },
  rowButtons: {
    flexDirection: 'row',
    gap: AIAF_SPACING.md,
    marginTop: AIAF_SPACING.lg,
  },
  confirmRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: AIAF_COLORS.neutral[100],
  },
  confirmLabel: {
    fontSize: 14,
    color: AIAF_COLORS.neutral[500],
  },
  confirmValue: {
    fontSize: 14,
    fontWeight: '500',
    color: AIAF_COLORS.neutral[900],
  },
});
