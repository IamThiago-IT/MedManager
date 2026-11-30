import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import { Jost_400Regular, Jost_600SemiBold } from '@expo-google-fonts/jost';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    Jost_400Regular,
    Jost_600SemiBold,
  });

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      {fontsLoaded ? (
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="confirmar-nome" options={{ headerShown: false }} />
          <Stack.Screen name="comecar" options={{ headerShown: false }} />
          <Stack.Screen name="escolha-planta" options={{ headerShown: false }} />
          <Stack.Screen name="meus-remedios" options={{ headerShown: false }} />
          <Stack.Screen name="explore" options={{ headerShown: false }} />
        </Stack>
      ) : null}
    </ThemeProvider>
  );
}
