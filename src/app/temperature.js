import { useState } from 'react';
import Screen from '../components/Screen';
import {
  Button,
  ErrorText,
  Field,
  Hint,
  ResultCard,
  ResultRow,
  Section,
  SectionTitle,
  Selector,
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents } from '../theme';

const accent = accents.temperature;

const MODES = [
  { value: 'C2F', label: 'Celsius → Fahrenheit' },
  { value: 'F2C', label: 'Fahrenheit → Celsius' },
];

export default function TemperatureScreen() {
  const [mode, setMode] = useState('C2F');
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const fromUnit = mode === 'C2F' ? '°C' : '°F';
  const toUnit = mode === 'C2F' ? '°F' : '°C';

  function changeMode(next) {
    setMode(next);
    setResult(null);
    setError('');
  }

  function convert() {
    const next = calc.convertTemperature(calc.parseNumber(value), mode);
    if (next === null) {
      setResult(null);
      setError('Introduce una temperatura válida.');
      return;
    }
    setResult(next);
    setError('');
  }

  return (
    <Screen
      kicker="02 · CONVERSIÓN"
      title="Temperatura"
      accent={accent}
    >
      <Section>
        <SectionTitle>DIRECCIÓN</SectionTitle>
        <Selector
          label="Convertir"
          value={mode}
          options={MODES}
          onChange={changeMode}
          accent={accent}
        />
      </Section>

      <Section>
        <SectionTitle>LECTURA</SectionTitle>
        <Field
          label={`Temperatura en ${fromUnit === '°C' ? 'Celsius' : 'Fahrenheit'}`}
          suffix={fromUnit}
          placeholder={mode === 'C2F' ? 'p. ej. 21' : 'p. ej. 72'}
          value={value}
          onChangeText={setValue}
          accent={accent}
        />
        <Button label="Convertir" onPress={convert} accent={accent} />
        {error ? <ErrorText>{error}</ErrorText> : null}
      </Section>

      {result !== null ? (
        <>
          <ResultCard $accent={accent}>
            <ResultRow
              label={`Resultado en ${toUnit === '°C' ? 'Celsius' : 'Fahrenheit'}`}
              value={`${calc.formatNumber(result)} ${toUnit}`}
            />
          </ResultCard>
          <Hint>
            {mode === 'C2F'
              ? '°F = (°C × 9/5) + 32'
              : '°C = (°F − 32) × 5/9'}
          </Hint>
        </>
      ) : null}
    </Screen>
  );
}
