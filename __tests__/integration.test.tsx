import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { AIAFButton } from '../components/ui/AIAFButton';
import { AIAFBadge } from '../components/ui/AIAFBadge';
import { AIAFCard } from '../components/ui/AIAFCard';
import { AIAFInput } from '../components/ui/AIAFInput';
import { formatFCFA, getStatusLabel, truncate } from '../utils/formatters';
import { registerSchema, loginSchema } from '../utils/validators';

describe('AIAFButton', () => {
  it('renders with title', () => {
    render(<AIAFButton title="Test" onPress={() => {}} />);
    expect(screen.getByText('Test')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    render(<AIAFButton title="Press" onPress={onPress} />);
    fireEvent.press(screen.getByText('Press'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading indicator instead of text', () => {
    render(<AIAFButton title="Loading" onPress={() => {}} loading />);
    expect(screen.queryByText('Loading')).toBeNull();
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    render(<AIAFButton title="Disabled" onPress={onPress} disabled />);
    fireEvent.press(screen.getByText('Disabled'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('renders all variants', () => {
    const variants = ['primary', 'secondary', 'outline', 'ghost'] as const;
    variants.forEach((variant) => {
      render(<AIAFButton title={variant} onPress={() => {}} variant={variant} />);
      expect(screen.getByText(variant)).toBeTruthy();
    });
  });

  it('renders all sizes', () => {
    const sizes = ['sm', 'md', 'lg'] as const;
    sizes.forEach((size) => {
      render(<AIAFButton title={size} onPress={() => {}} size={size} />);
      expect(screen.getByText(size)).toBeTruthy();
    });
  });
});

describe('AIAFBadge', () => {
  it('renders status label', () => {
    render(<AIAFBadge status="disponible" />);
    expect(screen.getByText('DISPONIBLE')).toBeTruthy();
  });

  it('renders different statuses', () => {
    const statuses = ['disponible', 'reserve', 'vendu', 'en_attente'];
    statuses.forEach((status) => {
      render(<AIAFBadge status={status} />);
    });
  });
});

describe('AIAFCard', () => {
  it('renders children', () => {
    render(<AIAFCard><AIAFBadge status="disponible" /></AIAFCard>);
    expect(screen.getByText('DISPONIBLE')).toBeTruthy();
  });
});

describe('AIAFInput', () => {
  it('renders label', () => {
    render(<AIAFInput label="Email" placeholder="test@test.com" />);
    expect(screen.getByText('Email')).toBeTruthy();
  });

  it('renders error message', () => {
    render(<AIAFInput label="Test" error="Champ requis" />);
    expect(screen.getByText('Champ requis')).toBeTruthy();
  });
});

describe('Utils - formatFCFA', () => {
  it('formats small amounts', () => expect(formatFCFA(500)).toBe('500 FCFA'));
  it('formats thousands', () => expect(formatFCFA(5000)).toBe('5 000 FCFA'));
  it('formats millions', () => expect(formatFCFA(15000000)).toBe('15,0 M FCFA'));
  it('formats billions', () => expect(formatFCFA(2000000000)).toBe('2,0 Md FCFA'));
});

describe('Utils - getStatusLabel', () => {
  it('returns French labels', () => {
    expect(getStatusLabel('disponible')).toBe('DISPONIBLE');
    expect(getStatusLabel('en_attente')).toBe('En attente');
    expect(getStatusLabel('termine')).toBe('Terminé');
  });
});

describe('Utils - truncate', () => {
  it('truncates long text', () => expect(truncate('Bonjour le monde', 10)).toBe('Bonjour le...'));
  it('keeps short text', () => expect(truncate('Bonjour', 10)).toBe('Bonjour'));
});

describe('Validators - registerSchema', () => {
  it('validates valid form', () => {
    const result = registerSchema.safeParse({
      firstName: 'Jean', lastName: 'Kouassi', email: 'jean@email.com',
      phone: '+225 01 02 03 04 05', password: 'Test1234!',
      confirmPassword: 'Test1234!', country: 'Côte d\'Ivoire', acceptTerms: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email', () => {
    const result = registerSchema.safeParse({
      firstName: 'Jean', lastName: 'Kouassi', email: 'invalid',
      phone: '+225 01 02 03 04 05', password: 'Test1234!',
      confirmPassword: 'Test1234!', country: 'Côte d\'Ivoire', acceptTerms: true,
    });
    expect(result.success).toBe(false);
  });

  it('rejects weak password', () => {
    const result = registerSchema.safeParse({
      firstName: 'Jean', lastName: 'Kouassi', email: 'jean@email.com',
      phone: '+225 01 02 03 04 05', password: 'weak',
      confirmPassword: 'weak', country: 'Côte d\'Ivoire', acceptTerms: true,
    });
    expect(result.success).toBe(false);
  });

  it('rejects mismatched passwords', () => {
    const result = registerSchema.safeParse({
      firstName: 'Jean', lastName: 'Kouassi', email: 'jean@email.com',
      phone: '+225 01 02 03 04 05', password: 'Test1234!',
      confirmPassword: 'Different1!', country: 'Côte d\'Ivoire', acceptTerms: true,
    });
    expect(result.success).toBe(false);
  });
});

describe('Validators - loginSchema', () => {
  it('validates valid login', () => {
    expect(loginSchema.safeParse({ email: 'test@test.com', password: 'pass' }).success).toBe(true);
  });
  it('rejects empty email', () => {
    expect(loginSchema.safeParse({ email: '', password: 'pass' }).success).toBe(false);
  });
  it('rejects invalid email', () => {
    expect(loginSchema.safeParse({ email: 'bad', password: 'pass' }).success).toBe(false);
  });
});
