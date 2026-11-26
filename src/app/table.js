import { useState } from 'react';
import styled from 'styled-components/native';
import Screen from '../components/Screen';
import {
  Button,
  ErrorText,
  Field,
  Hint,
  Section,
  SectionTitle,
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents, colors, mono } from '../theme';

const accent = accents.table;

const TableCard = styled.View`
  background-color: ${colors.surface};
  border-width: 1px;
  border-color: ${accent}55;
  border-radius: 18px;
  padding: 8px 16px;
  margin-top: 18px;
`;

const TableHead = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-vertical: 10px;
`;

const TableHeadText = styled.Text`
  color: ${accent};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
`;

const TableRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-vertical: 9px;
  border-top-width: 1px;
  border-top-color: ${colors.border};
`;

const TableMath = styled.Text`
  color: ${colors.muted};
  font-family: ${mono};
  font-size: 14px;
`;

const TableResult = styled.Text`
  color: ${colors.text};
  font-family: ${mono};
  font-size: 15px;
  font-weight: 700;
`;

export default function TableScreen() {
  const [value, setValue] = useState('');
  const [number, setNumber] = useState(null);
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');

  function build() {
    const parsed = calc.parseNumber(value);
    const next = calc.multiplicationTable(parsed);
    if (!next) {
      setRows(null);
      setNumber(null);
      setError('Introduce un número para crear su tabla.');
      return;
    }
    setNumber(parsed);
    setRows(next);
    setError('');
  }

  return (
    <Screen kicker="03 · BUCLES" title="Multiplicación" accent={accent}>
      <Section>
        <SectionTitle>TU NÚMERO</SectionTitle>
        <Field
          label="Número"
          placeholder="p. ej. 7"
          value={value}
          onChangeText={setValue}
          accent={accent}
          onSubmitEditing={build}
        />
        <Button label="Crear tabla" onPress={build} accent={accent} />
        {error ? <ErrorText>{error}</ErrorText> : null}
      </Section>

      {rows ? (
        <TableCard>
          <TableHead>
            <TableHeadText>TABLA DEL {calc.formatNumber(number, 4)}</TableHeadText>
            <TableHeadText>1 — 10</TableHeadText>
          </TableHead>
          {rows.map((row) => (
            <TableRow key={row.multiplier}>
              <TableMath>
                {calc.formatNumber(number, 4)} × {row.multiplier}
              </TableMath>
              <TableResult>{calc.formatNumber(row.product, 4)}</TableResult>
            </TableRow>
          ))}
        </TableCard>
      ) : (
        <Hint>Diez filas, creadas con un bucle for.</Hint>
      )}
    </Screen>
  );
}
