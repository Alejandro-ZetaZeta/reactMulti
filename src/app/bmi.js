import { useState } from 'react';
import styled from 'styled-components/native';
import Screen from '../components/Screen';
import {
  Button,
  ErrorText,
  Field,
  FieldRow,
  Hint,
  ResultCard,
  Section,
  SectionTitle,
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents, colors, mono } from '../theme';

const accent = accents.bmi;

const BANDS = {
  'Bajo peso': { color: '#38BDF8', note: 'Debajo del rango saludable.' },
  'Peso normal': { color: '#4ADE80', note: 'Dentro del rango saludable.' },
  Sobrepeso: { color: '#FBBF24', note: 'Por encima del rango saludable.' },
  Obesidad: { color: '#FB7185', note: 'Muy por encima del rango saludable.' },
};

const BmiWrap = styled.View`
  align-items: center;
  padding-vertical: 4px;
`;

const BmiValue = styled.Text`
  color: ${colors.text};
  font-family: ${mono};
  font-size: 54px;
  font-weight: 800;
  letter-spacing: -2px;
`;

const BmiCaption = styled.Text`
  color: ${colors.muted};
  font-size: 11px;
  letter-spacing: 1.2px;
  margin-top: 2px;
`;

const Band = styled.View`
  margin-top: 16px;
  border-radius: 999px;
  border-width: 1px;
  border-color: ${({ $color }) => `${$color}77`};
  background-color: ${({ $color }) => `${$color}1F`};
  padding: 8px 16px;
`;

const BandText = styled.Text`
  color: ${({ $color }) => $color};
  font-size: 13px;
  font-weight: 700;
`;

const BandNote = styled.Text`
  color: ${colors.muted};
  font-size: 12px;
  margin-top: 12px;
  text-align: center;
`;

export default function BmiScreen() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function calculate() {
    const next = calc.bmi(calc.parseNumber(weight), calc.parseNumber(height));
    if (next === null) {
      setResult(null);
      setError('Introduce un peso y una altura mayores que cero.');
      return;
    }
    setResult(next);
    setError('');
  }

  const band = result ? BANDS[calc.bmiCategory(result)] : null;

  return (
    <Screen kicker="04 · SALUD" title="Calculadora de IMC" accent={accent}>
      <Section>
        <SectionTitle>MEDIDAS</SectionTitle>
        <FieldRow>
          <Field
            label="Peso"
            suffix="kg"
            placeholder="p. ej. 70"
            value={weight}
            onChangeText={setWeight}
            accent={accent}
            style={{ flex: 1 }}
          />
          <Field
            label="Altura"
            suffix="cm"
            placeholder="p. ej. 175"
            value={height}
            onChangeText={setHeight}
            accent={accent}
            style={{ flex: 1 }}
          />
        </FieldRow>
        <Button label="Calcular IMC" onPress={calculate} accent={accent} />
        {error ? <ErrorText>{error}</ErrorText> : null}
      </Section>

      {result !== null && band ? (
        <ResultCard $accent={band.color}>
          <BmiWrap>
            <BmiValue>{calc.formatNumber(result, 1)}</BmiValue>
            <BmiCaption>KG / M²</BmiCaption>
            <Band $color={band.color}>
              <BandText $color={band.color}>
                {calc.bmiCategory(result)}
              </BandText>
            </Band>
            <BandNote>{band.note}</BandNote>
          </BmiWrap>
        </ResultCard>
      ) : null}

      <Hint>
        Un IMC saludable está entre 18,5 y 24,9. El IMC es una referencia
        aproximada, no un diagnóstico.
      </Hint>
    </Screen>
  );
}
