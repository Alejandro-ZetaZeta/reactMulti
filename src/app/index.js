import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import styled from 'styled-components/native';
import { exercises } from '../exercises';
import { accents, colors, mono } from '../theme';

const Root = styled(SafeAreaView)`
  flex: 1;
  background-color: ${colors.bg};
  overflow: hidden;
`;

const Scroll = styled.ScrollView`
  flex: 1;
`;

const Content = styled.View`
  width: 100%;
  max-width: 620px;
  align-self: center;
  padding: 18px 20px 36px;
`;

const Glow = styled.View`
  position: absolute;
  top: -140px;
  right: -120px;
  width: 320px;
  height: 320px;
  border-radius: 160px;
  background-color: ${accents.area}14;
`;

const BrandRow = styled.View`
  flex-direction: row;
  align-items: center;
`;

const Logo = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: ${accents.area};
  align-items: center;
  justify-content: center;
`;

const LogoText = styled.Text`
  color: ${colors.onAccent};
  font-size: 18px;
  font-weight: 900;
`;

const BrandWrap = styled.View`
  flex: 1;
  margin-left: 12px;
`;

const BrandName = styled.Text`
  color: ${colors.text};
  font-size: 16px;
  font-weight: 800;
`;

const BrandSub = styled.Text`
  color: ${colors.faint};
  font-size: 11px;
  margin-top: 1px;
`;

const CountPill = styled.View`
  border-width: 1px;
  border-color: ${colors.border};
  border-radius: 999px;
  padding: 7px 12px;
  background-color: ${colors.surface};
`;

const CountText = styled.Text`
  color: ${colors.muted};
  font-family: ${mono};
  font-size: 11px;
`;

const Hero = styled.View`
  margin-top: 34px;
`;

const Eyebrow = styled.Text`
  color: ${accents.area};
  font-family: ${mono};
  font-size: 11px;
  letter-spacing: 2px;
`;

const HeroTitle = styled.Text`
  color: ${colors.text};
  font-size: 38px;
  line-height: 43px;
  font-weight: 800;
  letter-spacing: -1.2px;
  margin-top: 12px;
`;

const HeroAccent = styled.Text`
  color: ${accents.area};
`;

const HeroCopy = styled.Text`
  color: ${colors.muted};
  font-size: 14px;
  line-height: 21px;
  margin-top: 12px;
  max-width: 420px;
`;

const SectionHead = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 12px;
  margin-top: 30px;
  margin-bottom: 12px;
`;

const SectionLabel = styled.Text`
  color: ${colors.faint};
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.6px;
`;

const SectionRule = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${colors.border};
`;

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
`;

const Card = styled.TouchableOpacity`
  width: 48%;
  min-height: 168px;
  background-color: ${colors.surface};
  border-width: 1px;
  border-color: ${colors.border};
  border-radius: 20px;
  padding: 15px;
`;

const CardTop = styled.View`
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-between;
`;

const IconTile = styled.View`
  width: 42px;
  height: 42px;
  border-radius: 13px;
  align-items: center;
  justify-content: center;
  background-color: ${({ $accent }) => `${$accent}22`};
`;

const Icon = styled.Text`
  font-size: 20px;
`;

const CardNumber = styled.Text`
  color: ${colors.faint};
  font-family: ${mono};
  font-size: 11px;
`;

const CardTitle = styled.Text`
  color: ${colors.text};
  font-size: 16px;
  line-height: 20px;
  font-weight: 700;
  margin-top: 14px;
  min-height: 40px;
`;

const CardBlurb = styled.Text`
  color: ${colors.muted};
  font-size: 11.5px;
  line-height: 16px;
  margin-top: 6px;
`;

const CardDot = styled.View`
  width: 18px;
  height: 3px;
  border-radius: 2px;
  background-color: ${({ $accent }) => $accent};
  margin-top: 12px;
`;

const Footer = styled.Text`
  color: ${colors.faint};
  font-family: ${mono};
  font-size: 10px;
  letter-spacing: 0.4px;
  text-align: center;
  margin-top: 28px;
`;

export default function HomeScreen() {
  const router = useRouter();

  return (
    <Root edges={['top', 'bottom']}>
      <Glow />
      <Scroll contentContainerStyle={{ flexGrow: 1 }}>
        <Content>
          <BrandRow>
            <Logo>
              <LogoText>M</LogoText>
            </Logo>
            <BrandWrap>
              <BrandName>MultiReact</BrandName>
              <BrandSub>React Native · Expo</BrandSub>
            </BrandWrap>
            <CountPill>
              <CountText>8 ejercicios</CountText>
            </CountPill>
          </BrandRow>

          <Hero>
            <Eyebrow>ZONA DE JUEGOS</Eyebrow>
            <HeroTitle>
              Ocho retos.{'\n'}
              <HeroAccent>Un solo menú.</HeroAccent>
            </HeroTitle>
            <HeroCopy>
              Elige una tarjeta, introduce unos datos y deja que cada pequeño
              ejercicio haga el resto.
            </HeroCopy>
          </Hero>

          <SectionHead>
            <SectionLabel>EJERCICIOS</SectionLabel>
            <SectionRule />
          </SectionHead>

          <Grid>
            {exercises.map((exercise) => (
              <Card
                key={exercise.route}
                activeOpacity={0.75}
                accessibilityRole="button"
                accessibilityLabel={`Abrir ${exercise.title}`}
                onPress={() => router.push(exercise.route)}
              >
                <CardTop>
                  <IconTile $accent={exercise.accent}>
                    <Icon>{exercise.icon}</Icon>
                  </IconTile>
                  <CardNumber>{exercise.n}</CardNumber>
                </CardTop>
                <CardTitle>{exercise.title}</CardTitle>
                <CardBlurb>{exercise.blurb}</CardBlurb>
                <CardDot $accent={exercise.accent} />
              </Card>
            ))}
          </Grid>

          <Footer>8 EJERCICIOS · HECHO CON STYLED-COMPONENTS</Footer>
        </Content>
      </Scroll>
    </Root>
  );
}
