import { useRouter } from 'expo-router';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import { colors } from '../theme';

const Root = styled(SafeAreaView)`
  flex: 1;
  background-color: ${colors.bg};
`;

const Scroll = styled.ScrollView`
  flex: 1;
`;

const Content = styled.View`
  width: 100%;
  max-width: 620px;
  align-self: center;
  padding: 18px 20px 48px;
`;

const TopRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const BackButton = styled.TouchableOpacity`
  width: 42px;
  height: 42px;
  border-radius: 21px;
  align-items: center;
  justify-content: center;
  background-color: ${colors.surface};
  border-width: 1px;
  border-color: ${colors.border};
`;

const BackGlyph = styled.Text`
  color: ${colors.text};
  font-size: 20px;
  line-height: 24px;
  margin-top: -2px;
`;

const Kicker = styled.Text`
  color: ${({ $accent }) => $accent};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.6px;
`;

const Title = styled.Text`
  color: ${colors.text};
  font-size: 34px;
  line-height: 40px;
  font-weight: 800;
  letter-spacing: -0.8px;
  margin-top: 18px;
`;

const AccentLine = styled.View`
  width: 44px;
  height: 4px;
  border-radius: 2px;
  background-color: ${({ $accent }) => $accent};
  margin-top: 14px;
`;

const Body = styled.View`
  margin-top: 24px;
`;

export default function Screen({ kicker, title, accent, children }) {
  const router = useRouter();

  return (
    <Root edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Scroll
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <Content>
            <TopRow>
              <BackButton
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Volver al menú"
                onPress={() => {
                  if (router.canGoBack()) router.back();
                  else router.replace('/');
                }}
              >
                <BackGlyph>←</BackGlyph>
              </BackButton>
              <Kicker $accent={accent}>{kicker}</Kicker>
            </TopRow>
            <Title>{title}</Title>
            <AccentLine $accent={accent} />
            <Body>{children}</Body>
          </Content>
        </Scroll>
      </KeyboardAvoidingView>
    </Root>
  );
}
