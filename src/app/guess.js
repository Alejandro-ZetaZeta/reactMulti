import { useState } from 'react';
import styled from 'styled-components/native';
import Screen from '../components/Screen';
import {
  Button,
  ErrorText,
  Field,
  Hint,
  ResultCard,
  Section,
  SectionTitle,
} from '../components/UI';
import * as calc from '../lib/calc';
import { accents, colors, mono } from '../theme';

const accent = accents.guess;
const LOW = '#38BDF8';
const HIGH = '#FBBF24';

const SectionHead = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`;

const Attempts = styled.View`
  border-width: 1px;
  border-color: ${colors.border};
  background-color: ${colors.field};
  border-radius: 999px;
  padding: 6px 12px;
  flex-direction: row;
  align-items: center;
  gap: 7px;
`;

const AttemptsLabel = styled.Text`
  color: ${colors.faint};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
`;

const AttemptsValue = styled.Text`
  color: ${accent};
  font-family: ${mono};
  font-size: 13px;
  font-weight: 700;
`;

const Feedback = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${colors.surface};
  border-width: 1px;
  border-color: ${({ $color }) => `${$color}55`};
  border-radius: 18px;
  padding: 16px;
  margin-top: 16px;
`;

const FeedbackIcon = styled.Text`
  color: ${({ $color }) => $color};
  font-family: ${mono};
  font-size: 26px;
  font-weight: 700;
  width: 40px;
`;

const FeedbackBody = styled.View`
  flex: 1;
`;

const FeedbackTitle = styled.Text`
  color: ${({ $color }) => $color};
  font-size: 15px;
  font-weight: 800;
`;

const FeedbackText = styled.Text`
  color: ${colors.muted};
  font-size: 12px;
  line-height: 18px;
  margin-top: 3px;
`;

const Win = styled.View`
  align-items: center;
  padding-vertical: 6px;
`;

const WinEmoji = styled.Text`
  font-size: 34px;
`;

const WinTitle = styled.Text`
  color: ${colors.text};
  font-size: 22px;
  font-weight: 800;
  margin-top: 10px;
  text-align: center;
`;

const WinText = styled.Text`
  color: ${colors.muted};
  font-size: 13px;
  margin-top: 6px;
  text-align: center;
`;

function newTarget() {
  return 1 + Math.floor(Math.random() * 100);
}

export default function GuessScreen() {
  const [target, setTarget] = useState(newTarget);
  const [value, setValue] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [status, setStatus] = useState('idle');
  const [lastGuess, setLastGuess] = useState(null);
  const [error, setError] = useState('');

  const attemptLabel = attempts === 1 ? '1 intento' : `${attempts} intentos`;

  function reset() {
    setTarget(newTarget());
    setValue('');
    setAttempts(0);
    setStatus('idle');
    setLastGuess(null);
    setError('');
  }

  function submit() {
    const parsed = calc.parseNumber(value);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 100) {
      setError('Elige un número entero del 1 al 100.');
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setLastGuess(parsed);
    setError('');
    setValue('');

    if (parsed === target) {
      setStatus('win');
      return;
    }
    setStatus(parsed < target ? 'low' : 'high');
  }

  const feedbackColor = status === 'low' ? LOW : HIGH;

  return (
    <Screen kicker="06 · JUEGO" title="Adivina el número" accent={accent}>
      {status === 'win' ? (
        <ResultCard $accent={accent}>
          <Win>
            <WinEmoji>🎉</WinEmoji>
            <WinTitle>¡Acertaste en {attemptLabel}!</WinTitle>
            <WinText>
              El número secreto era {target}. ¿Jugamos otra vez?
            </WinText>
            <Button label="Jugar otra vez" onPress={reset} accent={accent} />
          </Win>
        </ResultCard>
      ) : (
        <>
          <Section>
            <SectionHead>
              <SectionTitle style={{ marginBottom: 0 }}>
                RANGO 1 — 100
              </SectionTitle>
              <Attempts>
                <AttemptsLabel>INTENTOS</AttemptsLabel>
                <AttemptsValue>{attempts}</AttemptsValue>
              </Attempts>
            </SectionHead>
            <Field
              label="Tu intento"
              placeholder="Entre 1 y 100"
              value={value}
              onChangeText={setValue}
              accent={accent}
              keyboardType="number-pad"
              onSubmitEditing={submit}
            />
            <Button label="Enviar intento" onPress={submit} accent={accent} />
            {error ? <ErrorText>{error}</ErrorText> : null}
          </Section>

          {status === 'low' || status === 'high' ? (
            <Feedback $color={feedbackColor}>
              <FeedbackIcon $color={feedbackColor}>
                {status === 'low' ? '↑' : '↓'}
              </FeedbackIcon>
              <FeedbackBody>
                <FeedbackTitle $color={feedbackColor}>
                  {status === 'low' ? 'El número es mayor' : 'El número es menor'}
                </FeedbackTitle>
                <FeedbackText>
                  {lastGuess} está {status === 'low' ? 'por debajo' : 'por encima'} del
                  número secreto.
                </FeedbackText>
              </FeedbackBody>
            </Feedback>
          ) : (
            <Hint>
              La app eligió un número entre 1 y 100. Haz un intento y te dirá
              si el número secreto es mayor o menor.
            </Hint>
          )}
        </>
      )}
    </Screen>
  );
}
