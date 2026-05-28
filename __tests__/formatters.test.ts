import { formatFCFA, formatDate, formatPhone, getStatusLabel, getStatusColor, slugify, truncate } from '../utils/formatters';

describe('formatFCFA', () => {
  it('formats small amounts', () => expect(formatFCFA(500)).toBe('500 FCFA'));
  it('formats thousands', () => expect(formatFCFA(5000)).toBe('5 000 FCFA'));
  it('formats millions', () => expect(formatFCFA(15000000)).toBe('15,0 M FCFA'));
  it('formats billions', () => expect(formatFCFA(2000000000)).toBe('2,0 Md FCFA'));
  it('handles zero', () => expect(formatFCFA(0)).toBe('0 FCFA'));
});

describe('formatDate', () => {
  it('formats Date object', () => {
    const d = new Date(2025, 0, 15);
    expect(formatDate(d)).toBe('15 janvier 2025');
  });

  it('formats Timestamp-like object', () => {
    const ts = { seconds: 1700000000, nanoseconds: 0 };
    const result = formatDate(ts);
    expect(typeof result).toBe('string');
  });
});

describe('formatPhone', () => {
  it('formats CI phone number', () => {
    expect(formatPhone('+2250102030405')).toBe('+225 01 02 03 04 05');
  });
  it('returns original for non-CI format', () => {
    expect(formatPhone('+33601020304')).toBe('+33601020304');
  });
});

describe('getStatusLabel', () => {
  it('returns French labels for known statuses', () => {
    expect(getStatusLabel('disponible')).toBe('DISPONIBLE');
    expect(getStatusLabel('en_attente')).toBe('En attente');
    expect(getStatusLabel('termine')).toBe('Terminé');
    expect(getStatusLabel('reserve')).toBe('RÉSERVÉ');
    expect(getStatusLabel('confirmee')).toBe('Confirmée');
  });
  it('returns raw value for unknown status', () => {
    expect(getStatusLabel('inconnu')).toBe('inconnu');
  });
});

describe('getStatusColor', () => {
  it('returns hex colors for known statuses', () => {
    expect(getStatusColor('disponible')).toBe('#059669');
    expect(getStatusColor('vendu')).toBe('#DC2626');
    expect(getStatusColor('en_cours')).toBe('#1D4ED8');
  });
  it('returns default for unknown', () => {
    expect(getStatusColor('inconnu')).toBe('#64748B');
  });
});

describe('slugify', () => {
  it('converts text to URL-friendly slug', () => {
    expect(slugify('Terrain résidentiel à Angré')).toBe('terrain-residentiel-a-angre');
  });
  it('removes accents', () => {
    expect(slugify('Côte d\'Ivoire')).toBe('cote-d-ivoire');
  });
});

describe('truncate', () => {
  it('truncates long text with ellipsis', () => {
    expect(truncate('Bonjour le monde', 10)).toBe('Bonjour le...');
  });
  it('keeps short text as-is', () => {
    expect(truncate('Bonjour', 10)).toBe('Bonjour');
  });
  it('handles exact length', () => {
    expect(truncate('1234567890', 10)).toBe('1234567890');
  });
});
