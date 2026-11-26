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
  Selector,
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents, colors, mono } from '../theme';

const accent = accents.currency;

const CURRENCIES = [
  { value: 'USD', label: 'Dólar estadounidense (USD)' },
  { value: 'EUR', label: 'Euro (EUR)' },
  { value: 'GBP', label: 'Libra esterlina (GBP)' },
  { value: 'MXN', label: 'Peso mexicano (MXN)' },
  { value: 'JPY', label: 'Yen japonés (JPY)' },
];

const CurrencyRow = styled.View`
  flex-direction: row;
  align-items: flex-end;
  gap: 10px;
  margin-top: 12px;
`;

const SwapButton = styled.TouchableOpacity`
  width: 44px;
  height: 52px;
  border-radius: 14px;
  background-color: ${colors.field};
  border-width: 1px;
  border-color: ${colors.border};
  align-items: center;
  justify-content: center;
`;

const SwapGlyph = styled.Text`
  color: ${accent};
  font-size: 20px;
  font-weight: 700;
`;

const ConvertedLabel = styled.Text`
  color: ${colors.muted};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
`;

const ConvertedValue = styled.Text`
  color: ${colors.text};
  font-family: ${mono};
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.8px;
  margin-top: 8px;
`;

const ConvertedCode = styled.Text`
  color: ${accent};
  font-size: 18px;
`;

export default function CurrencyScreen() {
  const [amount, setAmount] = useState('');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('MXN');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function clear() {
    setResult(null);
    setError('');
  }

  function swap() {
    setFrom(to);
    setTo(from);
    clear();
  }

  function convert() {
    const parsed = calc.parseNumber(amount);
    if (!(parsed > 0)) {
      setResult(null);
      setError('Introduce una cantidad mayor que cero.');
      return;
    }

    const converted = calc.convertCurrency(parsed, from, to);
    if (converted === null) {
      setResult(null);
      setError('Esa conversión no está disponible.');
      return;
    }

    setResult({ converted, rate: calc.exchangeRate(from, to) });
    setError('');
  }

  return (
    <Screen kicker="08 · DINERO" title="Conversor de divisas" accent={accent}>
      <Section>
        <SectionTitle>CONVERSIÓN</SectionTitle>
        <Field
          label="Cantidad"
          suffix={from}
          placeholder="p. ej. 100"
          value={amount}
          onChangeText={(value) => {
            setAmount(value);
            clear();
          }}
          accent={accent}
        />

        <CurrencyRow>
          <Selector
            label="De"
            value={from}
            options={CURRENCIES}
            onChange={(value) => {
              setFrom(value);
              clear();
            }}
            accent={accent}
            displayValue={from}
            style={{ flex: 1 }}
          />
          <SwapButton
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Intercambiar las dos divisas"
            onPress={swap}
          >
            <SwapGlyph>⇅</SwapGlyph>
          </SwapButton>
          <Selector
            label="A"
            value={to}
            options={CURRENCIES}
            onChange={(value) => {
              setTo(value);
              clear();
            }}
            accent={accent}
            displayValue={to}
            style={{ flex: 1 }}
          />
        </CurrencyRow>

        <Button label="Convertir" onPress={convert} accent={accent} />
        {error ? <ErrorText>{error}</ErrorText> : null}
      </Section>

      {result ? (
        <ResultCard $accent={accent}>
          <ConvertedLabel>CONVERTIDO</ConvertedLabel>
          <ConvertedValue>
            {calc.formatMoney(result.converted)}{' '}
            <ConvertedCode>{to}</ConvertedCode>
          </ConvertedValue>
          <Divider />
          <ResultRow
            label={`1 ${from}`}
            value={`${calc.formatNumber(result.rate, 4)} ${to}`}
          />
        </ResultCard>
      ) : (
        <Hint>Elige dos divisas y convierte una cantidad.</Hint>
      )}

      <Hint>
        Tasas de referencia sin conexión, con el USD como base. Son
        aproximadas, no precios de mercado en vivo.
      </Hint>
    </Screen>
  );
}
