import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import { Jost_400Regular, Jost_500Medium, Jost_600SemiBold } from '@expo-google-fonts/jost';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const BODY_TEXT =
  'Agora vamos começar a cuidar dos seus medicamentos com muito cuidado.';

export default function ComecarScreen() {
  const [fontsLoaded] = useFonts({
    Jost_400Regular,
    Jost_500Medium,
    Jost_600SemiBold,
  });
  const insets = useSafeAreaInsets();

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemedView style={[styles.container, styles.background]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.content, { paddingTop: Math.max(230 - insets.top, 0) }]}>
          <Image
            source={require('@/assets/images/emoji-laugh.svg')}
            style={styles.emoji}
            accessibilityLabel="Emoji comemorando"
          />

          <ThemedText style={styles.heading}>Prontinho</ThemedText>

          <ThemedText style={styles.body}>{BODY_TEXT}</ThemedText>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Começar"
            onPress={() => router.push('/escolha-planta')}
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
            <ThemedText style={styles.buttonLabel}>Começar</ThemedText>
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
    alignItems: 'center',
  },
  emoji: {
    width: 96,
    height: 96,
  },
  heading: {
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: 0,
    color: '#52665A',
    textAlign: 'center',
    marginTop: 64,
  },
  body: {
    fontFamily: 'Jost_400Regular',
    fontWeight: '400',
    fontSize: 17,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#5C6660',
    textAlign: 'center',
    width: 310,
    marginTop: 16,
  },
  button: {
    marginTop: 40,
    backgroundColor: '#328FB7',
    borderRadius: 16,
    width: 231,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonLabel: {
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 17,
    lineHeight: 23,
    letterSpacing: 0,
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
