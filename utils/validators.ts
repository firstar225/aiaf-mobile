import { z } from 'zod';

const phoneRegex = /^(\+225)?[ ]?\d{2}[ ]?\d{2}[ ]?\d{2}[ ]?\d{2}[ ]?\d{2}$/;

export const phoneSchema = z.string()
  .regex(phoneRegex, 'Numéro de téléphone invalide (format: +225 XX XX XX XX XX)');

export const emailSchema = z.string()
  .email('Email invalide');

export const passwordSchema = z.string()
  .min(8, 'Le mot de passe doit contenir au moins 8 caractères')
  .regex(/[A-Z]/, 'Le mot de passe doit contenir au moins une majuscule')
  .regex(/[0-9]/, 'Le mot de passe doit contenir au moins un chiffre')
  .regex(/[^a-zA-Z0-9]/, 'Le mot de passe doit contenir au moins un caractère spécial');

export const registerSchema = z.object({
  firstName: z.string().min(2, 'Prénom requis (min 2 caractères)'),
  lastName: z.string().min(2, 'Nom requis (min 2 caractères)'),
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
  country: z.string().min(1, 'Pays requis'),
  acceptTerms: z.boolean().refine((val) => val === true, { message: 'Vous devez accepter les conditions' }),
  acceptMarketing: z.boolean().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

export const loginSchema = z.object({
  email: z.string().min(1, 'Email requis').email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
});

export const forgotPasswordSchema = z.object({
  email: emailSchema.optional(),
  phone: phoneSchema.optional(),
}).refine((data) => data.email || data.phone, {
  message: 'Email ou téléphone requis',
  path: ['email'],
});

export const reservationSchema = z.object({
  fullName: z.string().min(2, 'Nom complet requis'),
  phone: phoneSchema,
  email: emailSchema,
  profession: z.string().min(2, 'Profession requise'),
  preferredVisitDate: z.date({ message: 'Date de visite requise' }),
  preferredVisitTime: z.string().min(1, 'Créneau horaire requis'),
  message: z.string().optional(),
  paymentMode: z.enum(['cash', 'virement', 'orange_money', 'mtn_momo', 'wave']),
  depositAmount: z.number().optional(),
});

export const subscriptionSchema = z.object({
  unitsRequested: z.number().min(1, 'Au moins 1 unité requise'),
  preferredUnit: z.string().optional(),
  budget: z.number().min(100000, 'Budget minimum: 100 000 FCFA'),
  financingMode: z.enum(['fonds_propres', 'credit_bancaire', 'paiement_echelonne']),
  employer: z.string().optional(),
  salary: z.number().optional(),
  message: z.string().optional(),
  acceptedTerms: z.boolean().refine((val) => val === true, { message: 'Vous devez accepter les conditions' }),
});

export const customRequestSchema = z.object({
  requestType: z.enum(['construction', 'renovation', 'amenagement', 'conseil', 'autre']),
  title: z.string().min(5, 'Titre requis (min 5 caractères)'),
  description: z.string().min(100, 'Description requise (min 100 caractères)'),
  location: z.string().min(3, 'Localisation requise'),
  budgetMin: z.number().min(0, 'Budget min invalide'),
  budgetMax: z.number().min(0, 'Budget max invalide'),
  timeline: z.string().min(1, 'Délai requis'),
  contactPreference: z.enum(['whatsapp', 'appel', 'email', 'rdv_agence']),
  availabilities: z.array(z.string()).min(1, 'Sélectionnez au moins un créneau'),
}).refine((data) => data.budgetMax >= data.budgetMin, {
  message: 'Le budget max doit être supérieur au budget min',
  path: ['budgetMax'],
});

export const profileSchema = z.object({
  firstName: z.string().min(2, 'Prénom requis').optional(),
  lastName: z.string().min(2, 'Nom requis').optional(),
  phone: phoneSchema.optional(),
  city: z.string().optional(),
});
