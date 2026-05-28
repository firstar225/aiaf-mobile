export function formatFCFA(amount: number): string {
  const nbsp = '\u00A0';
  const nnbsp = '\u202F';
  if (amount >= 1_000_000_000) {
    return `${(amount / 1_000_000_000).toFixed(1).replace('.', ',')} Md FCFA`;
  }
  if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(1).replace('.', ',')} M FCFA`;
  }
  if (amount >= 1_000) {
    return `${amount.toLocaleString('fr-FR').replace(new RegExp(`[${nbsp}${nnbsp}]`, 'g'), ' ')} FCFA`;
  }
  return `${amount} FCFA`;
}

export function formatDate(date: Date | { seconds: number; nanoseconds: number }): string {
  if ('seconds' in date) {
    date = new Date(date.seconds * 1000);
  }
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('225') && cleaned.length >= 11) {
    const rest = cleaned.slice(3);
    const parts = [];
    for (let i = 0; i < rest.length; i += 2) {
      parts.push(rest.slice(i, i + 2));
    }
    return `+225 ${parts.join(' ')}`;
  }
  return phone;
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    disponible: 'DISPONIBLE',
    reserve: 'RÉSERVÉ',
    vendu: 'VENDU',
    en_attente: 'En attente',
    confirmee: 'Confirmée',
    visite_planifiee: 'Visite planifiée',
    annulee: 'Annulée',
    en_cours: 'En cours',
    a_venir: 'À venir',
    termine: 'Terminé',
    ouvert_souscription: 'Ouvert à la souscription',
  };
  return labels[status] || status;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    disponible: '#059669',
    reserve: '#D97706',
    vendu: '#DC2626',
    en_attente: '#D97706',
    confirmee: '#059669',
    visite_planifiee: '#2563EB',
    annulee: '#DC2626',
    en_cours: '#1D4ED8',
    a_venir: '#D97706',
    termine: '#059669',
    ouvert_souscription: '#059669',
  };
  return colors[status] || '#64748B';
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '...';
}
