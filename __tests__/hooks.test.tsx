import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useAuth } from '../hooks/useAuth';

const mockState = {
  user: { id: 'user-1', firstName: 'Jean', lastName: 'Kouassi', email: 'jean@email.com' },
  isAuthenticated: true,
  isLoading: false,
  error: null,
  login: jest.fn(),
  register: jest.fn(),
  logout: jest.fn(),
  loadUser: jest.fn(),
  clearError: jest.fn(),
};

jest.mock('../store/authStore', () => ({
  useAuthStore: Object.assign(
    (selector?: any) => selector ? selector(mockState) : mockState,
    { getState: () => mockState, setState: jest.fn(), subscribe: jest.fn() }
  ),
}));

describe('useAuth', () => {
  it('returns authenticated user state', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.user).toBeDefined();
    expect(result.current.user?.firstName).toBe('Jean');
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.isLoading).toBe(false);
  });

  it('provides auth action functions', () => {
    const { result } = renderHook(() => useAuth());
    expect(typeof result.current.login).toBe('function');
    expect(typeof result.current.register).toBe('function');
    expect(typeof result.current.logout).toBe('function');
  });
});
