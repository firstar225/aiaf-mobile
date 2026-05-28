import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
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
import { subscriptionSchema } from '../../utils';

const steps = ['Choix des unités', 'Financement', 'Justificatifs', 'Confirmation'];
const financeModes = [
  { value: 'fonds_propres', label: 'Fonds propres' },
  { value: 'credit_bancaire', label: 'Crédit bancaire' },
  { value: 'paiement_echelonne', label: 'Paiement échelonné' },
] as const;

export default function SubscriptionScreen() {
  const [step, setStep] = useState(0);

  const { control, handleSubmit, formState: { errors }, watch } = useForm({
    resolver: zodResolver(subscriptionSchema),
    defaultValues: {
      unitsRequested: 1,
      preferredUnit: '',
      budget: 5000000,
      financingMode: 'fonds_propres' as const,
      employer: '',
      salary: 0,
      message: '',
      acceptedTerms: false,
    },
  });

  const values = watch();

  const onSubmit: any = (data: any) => {
    router.back();
  };

  return (
    <ScreenWrapper noPadding>
      <Header title="Souscrire" subtitle="Projet AIAF" />
      <ScrollView contentContainerStyle={styles.content}>
        <Stepper steps={steps} currentStep={step} />

        {step === 0 && (
          <FormStep>
            <Text style={styles.stepTitle}>Choix des unités</Text>
            <Controller control={control} name="unitsRequested" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Nombre de lots souhaités" placeholder="1" keyboardType="number-pad" value={String(value)} onChangeText={(v) => onChange(Number(v))} error={errors.unitsRequested?.message} />
            )} />
            <Controller control={control} name="preferredUnit" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Lot préféré (optionnel)" placeholder="Ex: Lot N°45" value={value} onChangeText={onChange} />
            )} />
            <Controller control={control} name="budget" render={({ field: { onChange, value } } ) => (
              <AIAFInput label="Budget total (FCFA)" placeholder="5 000 000" keyboardType="number-pad" value={String(value)} onChangeText={(v) => onChange(Number(v))} error={errors.budget?.message} />
            )} />
            <AIAFButton title="Suivant" onPress={() => setStep(1)} fullWidth size="lg" />
          </FormStep>
        )}

        {step === 1 && (
          <FormStep>
            <Text style={styles.stepTitle}>Mode de financement</Text>
            <Controller control={control} name="financingMode" render={({ field: { onChange, value } }) => (
              <>
                {financeModes.map((mode) => (
                  <TouchableOpacity key={mode.value} style={[styles.optionCard, value === mode.value && styles.optionSelected]} onPress={() => onChange(mode.value)}>
                    <Text style={[styles.optionText, value === mode.value && styles.optionTextSelected]}>{mode.label}</Text>
                  </TouchableOpacity>
                ))}
              </>
            )} />
            <Controller control={control} name="employer" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Employeur" placeholder="Nom de votre entreprise" value={value} onChangeText={onChange} />
            )} />
            <Controller control={control} name="salary" render={({ field: { onChange, value } }) => (
              <AIAFInput label="Salaire mensuel (FCFA)" placeholder="500 000" keyboardType="number-pad" value={value ? String(value) : ''} onChangeText={(v) => onChange(Number(v))} />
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
            <Text style={styles.stepTitle}>Pièces justificatives</Text>
            <Text style={styles.uploadText}>Veuillez fournir les documents suivants :</Text>
            <View style={styles.docItem}>
              <Text style={styles.docName}>CNI ou Passeport</Text>
              <AIAFButton title="Ajouter" onPress={() => {}} variant="outline" size="sm" />
            </View>
            <View style={styles.docItem}>
              <Text style={styles.docName}>Justificatif de revenus</Text>
              <AIAFButton title="Ajouter" onPress={() => {}} variant="outline" size="sm" />
            </View>
            <View style={styles.rowButtons}>
              <AIAFButton title="Retour" onPress={() => setStep(1)} variant="outline" style={{ flex: 1 }} />
              <AIAFButton title="Suivant" onPress={() => setStep(3)} style={{ flex: 1 }} />
            </View>
          </FormStep>
        )}

        {step === 3 && (
          <FormStep>
            <Text style={styles.stepTitle}>Confirmation</Text>
            <AIAFCard>
              <Text style={styles.confirmText}>Vous vous apprêtez à souscrire au projet avec les informations suivantes :</Text>
              <View style={styles.confirmRow}><Text style={styles.confirmLabel}>Unités</Text><Text style={styles.confirmValue}>{values.unitsRequested}</Text></View>
              <View style={styles.confirmRow}><Text style={styles.confirmLabel}>Budget</Text><Text style={styles.confirmValue}>{values.budget?.toLocaleString('fr-FR')} FCFA</Text></View>
              <View style={styles.confirmRow}><Text style={styles.confirmLabel}>Financement</Text><Text style={styles.confirmValue}>{financeModes.find(m => m.value === values.financingMode)?.label}</Text></View>
            </AIAFCard>
            <Controller control={control} name="acceptedTerms" render={({ field: { onChange, value } }) => (
              <TouchableOpacity style={styles.termsRow} onPress={() => onChange(!value)}>
                <View style={[styles.checkbox, value && styles.checkboxChecked]}>
                  {value && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.termsText}>J'accepte les conditions générales et la politique de confidentialité</Text>
              </TouchableOpacity>
            )} />
            {errors.acceptedTerms && <Text style={styles.errorText}>{errors.acceptedTerms.message}</Text>}
            <View style={styles.rowButtons}>
              <AIAFButton title="Retour" onPress={() => setStep(2)} variant="outline" style={{ flex: 1 }} />
              <AIAFButton title="Confirmer la souscription" onPress={handleSubmit(onSubmit)} style={{ flex: 1 }} />
            </View>
          </FormStep>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  stepTitle: { fontSize: 20, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginBottom: AIAF_SPACING.lg },
  optionCard: { padding: 16, borderRadius: AIAF_RADIUS.md, borderWidth: 1, borderColor: AIAF_COLORS.neutral[300], marginBottom: 8 },
  optionSelected: { backgroundColor: AIAF_COLORS.primary[50], borderColor: AIAF_COLORS.primary[500] },
  optionText: { fontSize: 15, color: AIAF_COLORS.neutral[700] },
  optionTextSelected: { color: AIAF_COLORS.primary[600], fontWeight: '600' },
  rowButtons: { flexDirection: 'row', gap: AIAF_SPACING.md, marginTop: AIAF_SPACING.lg },
  uploadText: { fontSize: 14, color: AIAF_COLORS.neutral[600], marginBottom: AIAF_SPACING.base },
  docItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  docName: { fontSize: 14, color: AIAF_COLORS.neutral[700] },
  confirmText: { fontSize: 14, color: AIAF_COLORS.neutral[600], marginBottom: AIAF_SPACING.base, lineHeight: 20 },
  confirmRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: AIAF_COLORS.neutral[100] },
  confirmLabel: { fontSize: 14, color: AIAF_COLORS.neutral[500] },
  confirmValue: { fontSize: 14, fontWeight: '500', color: AIAF_COLORS.neutral[900] },
  termsRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: AIAF_SPACING.base, marginBottom: 8 },
  checkbox: { width: 22, height: 22, borderRadius: 4, borderWidth: 2, borderColor: AIAF_COLORS.neutral[300], alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: AIAF_COLORS.primary[500], borderColor: AIAF_COLORS.primary[500] },
  checkmark: { fontSize: 14, fontWeight: '700', color: AIAF_COLORS.white },
  termsText: { fontSize: 13, color: AIAF_COLORS.neutral[600], flex: 1, lineHeight: 18 },
  errorText: { fontSize: 12, color: AIAF_COLORS.accent.red, marginBottom: AIAF_SPACING.sm },
});
