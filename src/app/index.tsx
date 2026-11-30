import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import { Jost_400Regular, Jost_600SemiBold } from '@expo-google-fonts/jost';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Path, Svg } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const HEADING_LINES = ['Gerencie', 'seus medicamentos de', 'forma fácil'];
const BODY_LINES = [
  'Não esqueça mais de tomar seus remedios. Nós cuidamos de lembrar',
  'você sempre que precisar.',
];

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    Jost_400Regular,
    Jost_600SemiBold,
  });
  const insets = useSafeAreaInsets();

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemedView style={[styles.container, styles.background]}>
      <SafeAreaView style={styles.safeArea}>
        <View
          style={[
            styles.content,
            {
              paddingTop: Math.max(80 - insets.top, 0),
              paddingBottom: Math.max(56 - insets.bottom, 0),
            },
          ]}>
          <View style={styles.headingContainer}>
            {HEADING_LINES.map((line) => (
              <ThemedText key={line} style={styles.heading}>
                {line}
              </ThemedText>
            ))}
          </View>

          <Image source={require('@/assets/images/welcome-illustration.png')} style={styles.image} />

          <View style={styles.bodyContainer}>
            {BODY_LINES.map((line) => (
              <ThemedText key={line} style={styles.body}>
                {line}
              </ThemedText>
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Avançar"
            onPress={() => router.push('/confirmar-nome')}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <Svg width={40} height={40} viewBox="0 0 40 40" fill="none">
              <Path
                d="M16.6667 26.6667L23.3333 20L16.6667 13.3333"
                stroke="white"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </Svg>
          </Pressable>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    // items/background: #FFFFFF — this screen has fixed light-mode colors
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  headingContainer: {
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  heading: {
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: 0,
    color: '#52665A',
    textAlign: 'center',
  },
  image: {
    width: 292,
    height: 285,
    marginTop: 49,
  },
  bodyContainer: {
    width: 288,
    marginTop: 49,
    alignItems: 'center',
  },
  body: {
    fontFamily: 'Jost_400Regular',
    fontWeight: '400',
    fontSize: 17,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#5C6660',
    textAlign: 'center',
  },
  button: {
    marginTop: 'auto',
    backgroundColor: '#1094AB',
    borderRadius: 16,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
});
