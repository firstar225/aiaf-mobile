import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AIAF_COLORS, AIAF_SPACING, AIAF_RADIUS } from '../../constants';
import { AIAFButton } from '../../components/ui/AIAFButton';
import { AIAFInput } from '../../components/ui/AIAFInput';
import { Header } from '../../components/layout/Header';
import { ScreenWrapper } from '../../components/layout/ScreenWrapper';
import { customRequestSchema } from '../../utils';

type FormData = {
  requestType: 'construction' | 'renovation' | 'amenagement' | 'conseil' | 'autre';
  title: string;
  description: string;
  location: string;
  budgetMin: number;
  budgetMax: number;
  timeline: string;
  contactPreference: 'whatsapp' | 'appel' | 'email' | 'rdv_agence';
  availabilities: string[];
};

const requestTypes = [
  { value: 'construction', label: 'Construction' },
  { value: 'renovation', label: 'Rénovation' },
  { value: 'amenagement', label: 'Aménagement' },
  { value: 'conseil', label: 'Conseil' },
  { value: 'autre', label: 'Autre' },
] as const;

const contactPrefs = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'appel', label: 'Appel' },
  { value: 'email', label: 'Email' },
  { value: 'rdv_agence', label: 'RDV Agence' },
] as const;

export default function CustomRequestScreen() {
  const { control, handleSubmit, formState: { errors }, watch } = useForm<FormData>({
    resolver: zodResolver(customRequestSchema),
    defaultValues: { requestType: 'construction', contactPreference: 'whatsapp', availabilities: [] },
  });

  const values = watch();

  const onSubmit = (data: FormData) => {
    router.back();
  };

  return (
    <ScreenWrapper noPadding>
      <Header title="Demande personnalisée" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Décrivez votre projet</Text>
        <Text style={styles.subtitle}>Nous vous recontacterons sous 48h</Text>

        <Text style={styles.fieldLabel}>Type de projet</Text>
        <Controller control={control} name="requestType" render={({ field: { onChange, value } }) => (
          <View style={styles.row}>
            {requestTypes.map((rt) => (
              <TouchableOpacity key={rt.value} style={[styles.chip, value === rt.value && styles.chipSelected]} onPress={() => onChange(rt.value)}>
                <Text style={[styles.chipText, value === rt.value && styles.chipTextSelected]}>{rt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )} />

        <Controller control={control} name="title" render={({ field: { onChange, value } }) => (
          <AIAFInput label="Titre du projet" placeholder="Ex: Construction villa 4 pièces" value={value} onChangeText={onChange} error={errors.title?.message} />
        )} />
        <Controller control={control} name="location" render={({ field: { onChange, value } }) => (
          <AIAFInput label="Localisation" placeholder="Ville, commune, quartier" value={value} onChangeText={onChange} error={errors.location?.message} />
        )} />
        <Controller control={control} name="description" render={({ field: { onChange, value } }) => (
          <AIAFInput label="Description du projet" placeholder="Décrivez votre projet en détail (min 100 caractères)..." multiline numberOfLines={5} value={value} onChangeText={onChange} error={errors.description?.message} />
        )} />

        <Text style={styles.fieldLabel}>Budget</Text>
        <View style={styles.budgetRow}>
          <Controller control={control} name="budgetMin" render={({ field: { onChange, value } }) => (
            <AIAFInput label="Min (FCFA)" placeholder="1 000 000" keyboardType="number-pad" value={String(value)} onChangeText={(v) => onChange(Number(v))} containerStyle={{ flex: 1 }} />
          )} />
          <Controller control={control} name="budgetMax" render={({ field: { onChange, value } }) => (
            <AIAFInput label="Max (FCFA)" placeholder="50 000 000" keyboardType="number-pad" value={String(value)} onChangeText={(v) => onChange(Number(v))} containerStyle={{ flex: 1 }} />
          )} />
        </View>

        <Controller control={control} name="timeline" render={({ field: { onChange, value } }) => (
          <AIAFInput label="Délai souhaité" placeholder="Ex: 6 mois, 1 an" value={value} onChangeText={onChange} error={errors.timeline?.message} />
        )} />

        <Text style={styles.fieldLabel}>Contact préféré</Text>
        <Controller control={control} name="contactPreference" render={({ field: { onChange, value } }) => (
          <View style={styles.row}>
            {contactPrefs.map((cp) => (
              <TouchableOpacity key={cp.value} style={[styles.chip, value === cp.value && styles.chipSelected]} onPress={() => onChange(cp.value)}>
                <Text style={[styles.chipText, value === cp.value && styles.chipTextSelected]}>{cp.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )} />

        <AIAFButton title="Envoyer ma demande" onPress={handleSubmit(onSubmit)} fullWidth size="lg" style={{ marginTop: 24 }} />
        <Text style={styles.info}>Notre équipe vous recontactera dans les 48 heures ouvrées</Text>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { padding: AIAF_SPACING.base, paddingBottom: 60 },
  title: { fontSize: 24, fontWeight: '700', color: AIAF_COLORS.neutral[900], marginTop: AIAF_SPACING.base },
  subtitle: { fontSize: 14, color: AIAF_COLORS.neutral[500], marginBottom: AIAF_SPACING.lg },
  fieldLabel: { fontSize: 14, fontWeight: '500', color: AIAF_COLORS.neutral[700], marginBottom: 8, marginTop: 12 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: AIAF_SPACING.md },
  chip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: AIAF_RADIUS.full, borderWidth: 1, borderColor: AIAF_COLORS.neutral[300] },
  chipSelected: { backgroundColor: AIAF_COLORS.primary[500], borderColor: AIAF_COLORS.primary[500] },
  chipText: { fontSize: 13, color: AIAF_COLORS.neutral[700] },
  chipTextSelected: { color: AIAF_COLORS.white, fontWeight: '600' },
  budgetRow: { flexDirection: 'row', gap: AIAF_SPACING.md },
  info: { fontSize: 12, color: AIAF_COLORS.neutral[400], textAlign: 'center', marginTop: AIAF_SPACING.md },
});
