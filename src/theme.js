import { Platform } from 'react-native';

export const colors = {
  bg: '#070C18',
  surface: '#101A2E',
  surfaceRaised: '#16223A',
  field: '#0B1426',
  border: '#22304D',
  text: '#F2F6FF',
  muted: '#8FA0C4',
  faint: '#5F7096',
  danger: '#FB7185',
  onAccent: '#06101F',
};

export const accents = {
  area: '#7C9CFF',
  temperature: '#FFA06B',
  table: '#5EEAD4',
  bmi: '#C084FC',
  primes: '#FBBF24',
  guess: '#F472B6',
  compound: '#4ADE80',
  currency: '#38BDF8',
};

export const mono = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});
