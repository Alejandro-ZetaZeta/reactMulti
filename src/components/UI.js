import { useState } from 'react';
import { Keyboard, Modal } from 'react-native';
import styled from 'styled-components/native';
import { colors, mono } from '../theme';

export const Section = styled.View`
  background-color: ${colors.surface};
  border-width: 1px;
  border-color: ${colors.border};
  border-radius: 20px;
  padding: 18px;
  margin-top: 16px;
`;

export const SectionTitle = styled.Text`
  color: ${colors.muted};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.4px;
  margin-bottom: 14px;
`;

export const FieldRow = styled.View`
  flex-direction: row;
  gap: 12px;
`;

const FieldWrap = styled.View``;

const FieldLabel = styled.Text`
  color: ${colors.muted};
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
`;

const InputShell = styled.View`
  background-color: ${colors.field};
  border-width: 1px;
  border-color: ${({ $focused, $accent }) =>
    $focused ? $accent : colors.border};
  border-radius: 14px;
  height: 52px;
  flex-direction: row;
  align-items: center;
  padding-left: 14px;
  padding-right: 14px;
`;

const StyledInput = styled.TextInput`
  flex: 1;
  height: 50px;
  color: ${colors.text};
  font-size: 16px;
  padding: 0;
`;

const InputSuffix = styled.Text`
  color: ${colors.faint};
  font-size: 13px;
  margin-left: 8px;
`;

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  suffix,
  accent = colors.border,
  keyboardType = 'decimal-pad',
  style,
  onSubmitEditing,
  autoFocus,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <FieldWrap style={style}>
      <FieldLabel>{label}</FieldLabel>
      <InputShell $focused={focused} $accent={accent}>
        <StyledInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.faint}
          keyboardType={keyboardType}
          returnKeyType="done"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onSubmitEditing={onSubmitEditing}
          selectionColor={accent}
          accessibilityLabel={label}
          autoFocus={autoFocus}
        />
        {suffix ? <InputSuffix>{suffix}</InputSuffix> : null}
      </InputShell>
    </FieldWrap>
  );
}

const PrimaryButton = styled.TouchableOpacity`
  background-color: ${({ $accent }) => $accent};
  border-radius: 14px;
  height: 52px;
  align-items: center;
  justify-content: center;
  margin-top: 16px;
  padding-horizontal: 18px;
`;

const ButtonLabel = styled.Text`
  color: ${colors.onAccent};
  font-size: 15px;
  font-weight: 800;
  letter-spacing: 0.3px;
`;

export function Button({ label, onPress, accent, style, disabled }) {
  return (
    <PrimaryButton
      $accent={accent || colors.text}
      onPress={() => {
        Keyboard.dismiss();
        if (onPress) onPress();
      }}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      style={[style, disabled && { opacity: 0.45 }]}
    >
      <ButtonLabel>{label}</ButtonLabel>
    </PrimaryButton>
  );
}

export const Divider = styled.View`
  height: 1px;
  background-color: ${colors.border};
  margin-vertical: 12px;
`;

export const ResultCard = styled.View`
  background-color: ${({ $accent }) => `${$accent}14`};
  border-width: 1px;
  border-color: ${({ $accent }) => `${$accent}55`};
  border-radius: 18px;
  padding: 18px;
  margin-top: 18px;
`;

const ResultLine = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const ResultLabel = styled.Text`
  color: ${colors.muted};
  font-size: 13px;
`;

const ResultValue = styled.Text`
  color: ${colors.text};
  font-family: ${mono};
  font-size: 17px;
  font-weight: 700;
  text-align: right;
  flex-shrink: 1;
`;

export function ResultRow({ label, value }) {
  return (
    <ResultLine>
      <ResultLabel>{label}</ResultLabel>
      <ResultValue>{value}</ResultValue>
    </ResultLine>
  );
}

export const ErrorText = styled.Text`
  color: ${colors.danger};
  font-size: 13px;
  line-height: 19px;
  margin-top: 12px;
`;

export const Hint = styled.Text`
  color: ${colors.faint};
  font-size: 12px;
  line-height: 18px;
  margin-top: 12px;
`;

const SelectButton = styled.TouchableOpacity`
  background-color: ${colors.field};
  border-width: 1px;
  border-color: ${({ $open, $accent }) =>
    $open ? $accent : colors.border};
  border-radius: 14px;
  height: 52px;
  padding-horizontal: 14px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const SelectText = styled.Text`
  color: ${colors.text};
  font-size: 15px;
  flex-shrink: 1;
`;

const Chevron = styled.Text`
  color: ${({ $accent }) => $accent};
  font-size: 16px;
  margin-left: 8px;
`;

const ModalRoot = styled.View`
  flex: 1;
  justify-content: center;
  padding: 24px;
`;

const Backdrop = styled.Pressable`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(3, 7, 18, 0.78);
`;

const Sheet = styled.View`
  background-color: ${colors.surfaceRaised};
  border-width: 1px;
  border-color: ${colors.border};
  border-radius: 22px;
  padding: 18px;
  width: 100%;
  max-width: 460px;
  align-self: center;
`;

const SheetTitle = styled.Text`
  color: ${colors.text};
  font-size: 17px;
  font-weight: 800;
  margin-bottom: 12px;
`;

const Option = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px;
  border-radius: 12px;
  margin-top: 4px;
  background-color: ${({ $active, $accent }) =>
    $active ? `${$accent}1F` : 'transparent'};
`;

const OptionText = styled.Text`
  color: ${({ $active }) => ($active ? colors.text : colors.muted)};
  font-size: 15px;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
`;

const Check = styled.Text`
  color: ${({ $accent }) => $accent};
  font-size: 16px;
  margin-left: 10px;
`;

export function Selector({
  label,
  value,
  options,
  onChange,
  accent = colors.border,
  style,
  displayValue,
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((option) => option.value === value);

  function choose(next) {
    onChange(next);
    setOpen(false);
  }

  return (
    <FieldWrap style={style}>
      <FieldLabel>{label}</FieldLabel>
      <SelectButton
        $open={open}
        $accent={accent}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${selected ? selected.label : 'sin selección'}`}
        accessibilityHint="Abre la lista de opciones"
        onPress={() => {
          Keyboard.dismiss();
          setOpen(true);
        }}
      >
        <SelectText numberOfLines={1}>
          {displayValue || (selected ? selected.label : 'Seleccionar')}
        </SelectText>
        <Chevron $accent={accent}>▾</Chevron>
      </SelectButton>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setOpen(false)}
      >
        <ModalRoot>
          <Backdrop onPress={() => setOpen(false)} />
          <Sheet>
            <SheetTitle>{label}</SheetTitle>
            {options.map((option) => {
              const active = option.value === value;
              return (
                <Option
                  key={option.value}
                  $active={active}
                  $accent={accent}
                  activeOpacity={0.75}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => choose(option.value)}
                >
                  <OptionText $active={active}>{option.label}</OptionText>
                  {active ? <Check $accent={accent}>✓</Check> : null}
                </Option>
              );
            })}
          </Sheet>
        </ModalRoot>
      </Modal>
    </FieldWrap>
  );
}
