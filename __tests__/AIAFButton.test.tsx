import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { AIAFButton } from '../components/ui/AIAFButton';

describe('AIAFButton', () => {
  it('renders title', () => {
    render(<AIAFButton title="Se connecter" onPress={() => {}} />);
    expect(screen.getByText('Se connecter')).toBeTruthy();
  });

  it('renders with primary variant', () => {
    render(<AIAFButton title="Test" onPress={() => {}} variant="primary" />);
    expect(screen.getByText('Test')).toBeTruthy();
  });

  it('disables when loading', () => {
    render(<AIAFButton title="Chargement" onPress={() => {}} loading />);
    expect(screen.queryByText('Chargement')).toBeNull();
  });
});
