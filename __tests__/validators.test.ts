import { registerSchema, loginSchema } from '../utils/validators';

describe('registerSchema', () => {
  it('validate register form', () => {
    const valid = registerSchema.safeParse({
      firstName: 'Jean',
      lastName: 'Kouassi',
      email: 'jean@email.com',
      phone: '+225 01 02 03 04 05',
      password: 'Test1234!',
      confirmPassword: 'Test1234!',
      country: 'Côte d\'Ivoire',
      acceptTerms: true,
    });
    expect(valid.success).toBe(true);
  });

  it('reject invalid phone', () => {
    const result = registerSchema.safeParse({
      firstName: 'Jean',
      lastName: 'Kouassi',
      email: 'jean@email.com',
      phone: '123',
      password: 'Test1234!',
      confirmPassword: 'Test1234!',
      country: 'Côte d\'Ivoire',
      acceptTerms: true,
    });
    expect(result.success).toBe(false);
  });

  it('reject mismatched passwords', () => {
    const result = registerSchema.safeParse({
      firstName: 'Jean',
      lastName: 'Kouassi',
      email: 'jean@email.com',
      phone: '+225 01 02 03 04 05',
      password: 'Test1234!',
      confirmPassword: 'Different!',
      country: 'Côte d\'Ivoire',
      acceptTerms: true,
    });
    expect(result.success).toBe(false);
  });
});

describe('loginSchema', () => {
  it('validate login form', () => {
    const result = loginSchema.safeParse({
      email: 'test@email.com',
      password: 'password',
    });
    expect(result.success).toBe(true);
  });

  it('reject empty email', () => {
    const result = loginSchema.safeParse({
      email: '',
      password: 'password',
    });
    expect(result.success).toBe(false);
  });
});
