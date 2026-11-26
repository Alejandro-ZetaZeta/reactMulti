import { useState } from 'react';
import styled from 'styled-components/native';
import Screen from '../components/Screen';
import {
  Button,
  Divider,
  ErrorText,
  Field,
  Hint,
  ResultCard,
  ResultRow,
  Section,
  SectionTitle,
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents, colors, mono } from '../theme';

const accent = accents.primes;
const MAX = 20000;

const List = styled.Text`
  color: ${colors.muted};
  font-family: ${mono};
  font-size: 13px;
  line-height: 22px;
  margin-top: 14px;
`;

export default function PrimesScreen() {
  const [value, setValue] = useState('');
  const [limit, setLimit] = useState(null);
  const [primes, setPrimes] = useState(null);
  const [error, setError] = useState('');

  function findPrimes() {
    const parsed = calc.parseNumber(value);
    if (!Number.isInteger(parsed) || parsed < 2 || parsed > MAX) {
      setPrimes(null);
      setLimit(null);
      setError(`Introduce un número entero entre 2 y ${calc.formatNumber(MAX)}.`);
      return;
    }
    setLimit(parsed);
    setPrimes(calc.primesUpTo(parsed));
    setError('');
  }

  return (
    <Screen kicker="05 · LÓGICA" title="Números primos" accent={accent}>
      <Section>
        <SectionTitle>LÍMITE SUPERIOR</SectionTitle>
        <Field
          label="Buscar todos los primos hasta"
          placeholder="p. ej. 100"
          value={value}
          onChangeText={setValue}
          accent={accent}
          keyboardType="number-pad"
          onSubmitEditing={findPrimes}
        />
        <Button label="Buscar primos" onPress={findPrimes} accent={accent} />
        {error ? <ErrorText>{error}</ErrorText> : null}
      </Section>

      {primes ? (
        <ResultCard $accent={accent}>
          <ResultRow
            label="Primos encontrados"
            value={calc.formatNumber(primes.length)}
          />
          <Divider />
          <ResultRow
            label="Mayor"
            value={primes.length ? primes[primes.length - 1] : '—'}
          />
          <Divider />
          <List>
            {primes.length
              ? primes.join('  ')
              : `No hay primos hasta ${limit}.`}
          </List>
        </ResultCard>
      ) : (
        <Hint>
          Un número primo solo es divisible por 1 y por sí mismo. Prueba con
          un límite como 100.
        </Hint>
      )}
    </Screen>
  );
}
