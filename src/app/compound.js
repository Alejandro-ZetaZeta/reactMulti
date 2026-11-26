import { useState } from 'react';
import styled from 'styled-components/native';
import Screen from '../components/Screen';
import {
  Button,
  Divider,
  ErrorText,
  Field,
  FieldRow,
  Hint,
  ResultCard,
  ResultRow,
  Section,
  SectionTitle,
  Selector,
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents, colors, mono } from '../theme';

const accent = accents.compound;

const FREQUENCIES = [
  { value: 1, label: 'Anual (una vez al año)' },
  { value: 2, label: 'Semestral (dos veces al año)' },
  { value: 4, label: 'Trimestral (cuatro veces al año)' },
  { value: 12, label: 'Mensual (doce veces al año)' },
];

const money = (value) => `$${calc.formatMoney(value)}`;

const TableCard = styled.View`
  background-color: ${colors.surface};
  border-width: 1px;
  border-color: ${colors.border};
  border-radius: 18px;
  padding: 16px;
  margin-top: 16px;
`;

const TableTitle = styled.Text`
  color: ${colors.muted};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
  margin-bottom: 10px;
`;

const HeadRow = styled.View`
  flex-direction: row;
  padding-vertical: 8px;
  border-bottom-width: 1px;
  border-bottom-color: ${colors.border};
`;

const HeadCell = styled.Text`
  color: ${colors.faint};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.8px;
`;

const Row = styled.View`
  flex-direction: row;
  align-items: center;
  padding-vertical: 7px;
  border-bottom-width: 1px;
  border-bottom-color: ${colors.border};
`;

const PeriodCell = styled.Text`
  color: ${colors.faint};
  font-family: ${mono};
  font-size: 11px;
  width: 46px;
`;

const Cell = styled.Text`
  color: ${({ $strong }) => ($strong ? colors.text : colors.muted)};
  font-family: ${mono};
  font-size: 11px;
  text-align: right;
  flex: 1;
`;

const LastPeriod = styled.Text`
  color: ${colors.faint};
  font-size: 10px;
  margin-top: 10px;
  text-align: center;
`;

export default function CompoundScreen() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [frequency, setFrequency] = useState(12);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function calculate() {
    const p = calc.parseNumber(principal);
    const r = calc.parseNumber(rate);
    const y = calc.parseNumber(years);

    let message = '';
    if (!(p > 0)) message = 'Introduce un capital inicial mayor que cero.';
    else if (!Number.isFinite(r) || r < 0)
      message = 'Introduce una tasa anual de cero o más.';
    else if (!Number.isInteger(y) || y < 1 || y > 30)
      message = 'Introduce un número entero de años entre 1 y 30.';

    if (message) {
      setResult(null);
      setError(message);
      return;
    }

    const next = calc.compoundInterest(p, r, y, frequency);
    if (!next) {
      setResult(null);
      setError('Revisa los números e inténtalo de nuevo.');
      return;
    }

    setResult(next);
    setError('');
  }

  function resetAll() {
    setResult(null);
    setError('');
  }

  return (
    <Screen
      kicker="07 · FINANZAS"
      title="Interés compuesto"
      accent={accent}
    >
      <Section>
        <SectionTitle>INVERSIÓN</SectionTitle>
        <Field
          label="Capital inicial (USD)"
          placeholder="p. ej. 1000"
          value={principal}
          onChangeText={(value) => {
            setPrincipal(value);
            resetAll();
          }}
          accent={accent}
        />
        <FieldRow style={{ marginTop: 12 }}>
          <Field
            label="Tasa anual"
            suffix="%"
            placeholder="p. ej. 5"
            value={rate}
            onChangeText={(value) => {
              setRate(value);
              resetAll();
            }}
            accent={accent}
            style={{ flex: 1 }}
          />
          <Field
            label="Años"
            suffix="años"
            placeholder="p. ej. 10"
            value={years}
            onChangeText={(value) => {
              setYears(value);
              resetAll();
            }}
            accent={accent}
            keyboardType="number-pad"
            style={{ flex: 1 }}
          />
        </FieldRow>
        <Selector
          label="Frecuencia de capitalización"
          value={frequency}
          options={FREQUENCIES}
          onChange={(value) => {
            setFrequency(value);
            resetAll();
          }}
          accent={accent}
          style={{ marginTop: 12 }}
        />
        <Button label="Calcular crecimiento" onPress={calculate} accent={accent} />
        {error ? <ErrorText>{error}</ErrorText> : null}
      </Section>

      {result ? (
        <>
          <ResultCard $accent={accent}>
            <ResultRow label="Monto final" value={money(result.finalAmount)} />
            <Divider />
            <ResultRow label="Interés total" value={money(result.totalInterest)} />
            <Divider />
            <ResultRow
              label="Periodos de capitalización"
              value={calc.formatNumber(result.rows.length)}
            />
          </ResultCard>

          <TableCard>
            <TableTitle>CRECIMIENTO POR PERIODO</TableTitle>
            <HeadRow>
              <HeadCell style={{ width: 46 }}>#</HeadCell>
              <HeadCell style={{ flex: 1, textAlign: 'right' }}>INTERÉS</HeadCell>
              <HeadCell style={{ flex: 1, textAlign: 'right' }}>SALDO</HeadCell>
            </HeadRow>
            {result.rows.map((row) => (
              <Row key={row.period}>
                <PeriodCell>{row.period}</PeriodCell>
                <Cell>{money(row.interest)}</Cell>
                <Cell $strong>{money(row.balance)}</Cell>
              </Row>
            ))}
            <LastPeriod>
              {result.rows.length} periodos de capitalización en total
            </LastPeriod>
          </TableCard>
          <Hint>
            A = P(1 + r/n)^(nt). El interés se suma al saldo después de cada
            periodo.
          </Hint>
        </>
      ) : (
        <Hint>
          La tabla muestra el interés ganado y el nuevo saldo de cada periodo
          de capitalización.
        </Hint>
      )}
    </Screen>
  );
}
