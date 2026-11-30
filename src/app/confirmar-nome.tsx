import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import { Jost_400Regular, Jost_500Medium, Jost_600SemiBold } from '@expo-google-fonts/jost';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ConfirmarNomeScreen() {
  const [fontsLoaded] = useFonts({
    Jost_400Regular,
    Jost_500Medium,
    Jost_600SemiBold,
  });
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');

  if (!fontsLoaded) {
    return null;
  }

  const canConfirm = name.trim().length > 0;

  return (
    <ThemedView style={[styles.container, styles.background]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={[styles.content, { paddingTop: Math.max(126 - insets.top, 0) }]}>
          <Image
            source={require('@/assets/images/emoji-smile.svg')}
            style={styles.emoji}
            accessibilityLabel="Sorriso"
          />

          <ThemedText style={styles.heading}>{'Como podemos\nchamar você?'}</ThemedText>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Digite um nome"
            placeholderTextColor="rgba(92, 102, 96, 0.5)"
            accessibilityLabel="Digite um nome"
            returnKeyType="done"
            style={styles.input}
          />

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Confirmar"
            disabled={!canConfirm}
            onPress={() => router.push('/comecar')}
            style={({ pressed }) => [
              styles.button,
              !canConfirm && styles.buttonDisabled,
              pressed && styles.buttonPressed,
            ]}>
            <ThemedText style={styles.buttonLabel}>Confirmar</ThemedText>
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
    width: 36,
    height: 36,
  },
  heading: {
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
    color: '#52665A',
    textAlign: 'center',
    marginTop: 24,
  },
  input: {
    marginTop: 40,
    width: 263,
    height: 36,
    paddingTop: 0,
    paddingBottom: 12,
    fontFamily: 'Jost_400Regular',
    fontSize: 17,
    lineHeight: 23,
    letterSpacing: 0,
    textAlign: 'center',
    color: '#5C6660',
    backgroundColor: 'transparent',
    borderBottomWidth: 1,
    borderBottomColor: '#CFCFCF',
  },
  button: {
    marginTop: 39,
    backgroundColor: '#328FB7',
    borderRadius: 16,
    width: 231,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    // Botão (disabled state) — opacity 50% in the design
    opacity: 0.5,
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
