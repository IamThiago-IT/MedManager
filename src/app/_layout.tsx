import { Stack } from 'expo-router';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import { Jost_300Light, Jost_400Regular, Jost_500Medium, Jost_600SemiBold } from '@expo-google-fonts/jost';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Jost_300Light,
    Jost_400Regular,
    Jost_500Medium,
    Jost_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="confirmar-nome" />
      <Stack.Screen name="comecar" />
      <Stack.Screen name="escolha-planta" />
      <Stack.Screen name="meus-remedios" />
      <Stack.Screen name="meus-remedios-deletar" />
      <Stack.Screen name="deletar" />
    </Stack>
  );
}
