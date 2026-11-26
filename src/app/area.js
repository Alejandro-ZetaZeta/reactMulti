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
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents, colors, mono } from '../theme';

const accent = accents.area;

const SHAPES = [
  { value: 'circle', label: 'Círculo', formula: 'πr²' },
  { value: 'rectangle', label: 'Rectángulo', formula: 'b × h' },
  { value: 'triangle', label: 'Triángulo', formula: 'Herón' },
];

const FORMULAS = {
  circle: 'Círculo: A = πr² · P = 2πr',
  rectangle: 'Rectángulo: A = ancho × alto · P = 2(ancho + alto)',
  triangle: 'Triángulo: fórmula de Herón para el área · P = a + b + c',
};

const RadioList = styled.View`
  gap: 8px;
`;

const Radio = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 13px;
  border-radius: 14px;
  border-width: 1px;
  border-color: ${({ $active }) => ($active ? accent : colors.border)};
  background-color: ${({ $active }) =>
    $active ? `${accent}14` : colors.field};
`;

const Dot = styled.View`
  width: 20px;
  height: 20px;
  border-radius: 10px;
  border-width: 2px;
  border-color: ${({ $active }) => ($active ? accent : colors.faint)};
  align-items: center;
  justify-content: center;
`;

const DotCore = styled.View`
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: ${accent};
`;

const RadioLabel = styled.Text`
  flex: 1;
  color: ${({ $active }) => ($active ? colors.text : colors.muted)};
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  margin-left: 11px;
`;

const RadioFormula = styled.Text`
  color: ${({ $active }) => ($active ? accent : colors.faint)};
  font-family: ${mono};
  font-size: 11px;
`;

export default function AreaScreen() {
  const [shape, setShape] = useState('circle');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function changeShape(next) {
    setShape(next);
    setResult(null);
    setError('');
  }

  function calculate() {
    let next = null;

    if (shape === 'circle') {
      next = calc.circle(calc.parseNumber(a));
      if (!next) setError('Introduce un radio mayor que cero.');
    }

    if (shape === 'rectangle') {
      next = calc.rectangle(calc.parseNumber(a), calc.parseNumber(b));
      if (!next) setError('Introduce un ancho y un alto mayores que cero.');
    }

    if (shape === 'triangle') {
      const sideA = calc.parseNumber(a);
      const sideB = calc.parseNumber(b);
      const sideC = calc.parseNumber(c);
      next = calc.triangle(sideA, sideB, sideC);
      if (!next) {
        const positive =
          sideA > 0 &&
          sideB > 0 &&
          sideC > 0 &&
          Number.isFinite(sideA) &&
          Number.isFinite(sideB) &&
          Number.isFinite(sideC);
        setError(
          positive
            ? 'Esos tres lados no pueden formar un triángulo.'
            : 'Introduce tres lados mayores que cero.',
        );
      }
    }

    if (!next) {
      setResult(null);
      return;
    }

    setResult(next);
    setError('');
  }

  return (
    <Screen kicker="01 · GEOMETRÍA" title="Área y perímetro" accent={accent}>
      <Section>
        <SectionTitle>FORMA</SectionTitle>
        <RadioList>
          {SHAPES.map((option) => {
            const active = shape === option.value;
            return (
              <Radio
                key={option.value}
                $active={active}
                activeOpacity={0.8}
                accessibilityRole="radio"
                accessibilityState={{ checked: active }}
                onPress={() => changeShape(option.value)}
              >
                <Dot $active={active}>{active ? <DotCore /> : null}</Dot>
                <RadioLabel $active={active}>{option.label}</RadioLabel>
                <RadioFormula $active={active}>{option.formula}</RadioFormula>
              </Radio>
            );
          })}
        </RadioList>
      </Section>

      <Section>
        <SectionTitle>MEDIDAS · CM</SectionTitle>

        {shape === 'circle' ? (
          <Field
            label="Radio"
            suffix="cm"
            placeholder="p. ej. 5"
            value={a}
            onChangeText={setA}
            accent={accent}
          />
        ) : null}

        {shape === 'rectangle' ? (
          <FieldRow>
            <Field
              label="Ancho"
              suffix="cm"
              placeholder="p. ej. 8"
              value={a}
              onChangeText={setA}
              accent={accent}
              style={{ flex: 1 }}
            />
            <Field
              label="Alto"
              suffix="cm"
              placeholder="p. ej. 5"
              value={b}
              onChangeText={setB}
              accent={accent}
              style={{ flex: 1 }}
            />
          </FieldRow>
        ) : null}

        {shape === 'triangle' ? (
          <>
            <FieldRow>
              <Field
                label="Lado a"
                suffix="cm"
                placeholder="p. ej. 5"
                value={a}
                onChangeText={setA}
                accent={accent}
                style={{ flex: 1 }}
              />
              <Field
                label="Lado b"
                suffix="cm"
                placeholder="p. ej. 6"
                value={b}
                onChangeText={setB}
                accent={accent}
                style={{ flex: 1 }}
              />
            </FieldRow>
            <Field
              label="Lado c"
              suffix="cm"
              placeholder="p. ej. 7"
              value={c}
              onChangeText={setC}
              accent={accent}
              style={{ marginTop: 12 }}
            />
          </>
        ) : null}

        <Button label="Calcular" onPress={calculate} accent={accent} />
        {error ? <ErrorText>{error}</ErrorText> : null}
      </Section>

      {result ? (
        <>
          <ResultCard $accent={accent}>
            <ResultRow
              label="Área"
              value={`${calc.formatNumber(result.area)} cm²`}
            />
            <Divider />
            <ResultRow
              label="Perímetro"
              value={`${calc.formatNumber(result.perimeter)} cm`}
            />
          </ResultCard>
          <Hint>{FORMULAS[shape]}</Hint>
        </>
      ) : null}
    </Screen>
  );
}
