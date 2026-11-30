import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import {
  Jost_300Light,
  Jost_400Regular,
  Jost_500Medium,
  Jost_600SemiBold,
} from '@expo-google-fonts/jost';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const DAYS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];

const PLANTS = [
  'Imbé',
  'Paracetamol',
  'Aningapara',
  'Yucca',
  'Espada de São Jorge',
  'Zamioculca',
];

// Figma linear gradients converted to start/end points
const CHIP_GRADIENT = { start: { x: 0.111, y: 0.186 }, end: { x: 0.889, y: 0.814 } };
const CARD_GRADIENT = { start: { x: 0.037, y: 0.311 }, end: { x: 0.963, y: 0.689 } };

export default function EscolhaPlantaScreen() {
  const [fontsLoaded] = useFonts({
    Jost_300Light,
    Jost_400Regular,
    Jost_500Medium,
    Jost_600SemiBold,
  });
  const insets = useSafeAreaInsets();
  const [selectedDay, setSelectedDay] = useState('Terça');

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemedView style={[styles.root, styles.background]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: Math.max(80 - insets.top, 0),
              paddingBottom: 88 + insets.bottom,
            },
          ]}>
          <View style={styles.headerRow}>
            <View>
              <ThemedText style={styles.greeting}>Olá,</ThemedText>
              <ThemedText style={styles.userName}>Thiago</ThemedText>
            </View>
            <View style={styles.avatar}>
              <View style={styles.avatarBackground} />
              <Image
                source={require('@/assets/images/profile-pic.png')}
                contentFit="fill"
                style={styles.avatarImage}
                accessibilityLabel="Foto de perfil"
              />
            </View>
          </View>

          <View style={styles.question}>
            <ThemedText style={styles.questionStrong}>{'Em qual dia da semana '}</ThemedText>
            <ThemedText style={styles.questionText}>
              você quer colocar seu medicamentos?
            </ThemedText>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}>
            {DAYS.map((day) => {
              const selected = day === selectedDay;
              return (
                <Pressable
                  key={day}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={day}
                  onPress={() => setSelectedDay(day)}
                  style={({ pressed }) => pressed && styles.chipPressed}>
                  {selected ? (
                    <View style={[styles.chip, styles.chipSelected]} />
                  ) : (
                    <LinearGradient
                      colors={['#F5FAF7', '#F0F0F0']}
                      start={CHIP_GRADIENT.start}
                      end={CHIP_GRADIENT.end}
                      style={styles.chip}
                    />
                  )}
                  <ThemedText
                    style={[styles.chipLabel, selected ? styles.chipLabelSelected : null]}>
                    {day}
                  </ThemedText>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.grid}>
            {PLANTS.map((plant) => (
              <Pressable
                key={plant}
                accessibilityRole="button"
                accessibilityLabel={plant}
                style={({ pressed }) => [styles.cardWrap, pressed && styles.cardPressed]}>
                <LinearGradient
                  colors={['#F5FAF7', '#F0F0F0']}
                  start={CARD_GRADIENT.start}
                  end={CARD_GRADIENT.end}
                  style={styles.card}>
                  <ThemedText style={styles.cardLabel}>{plant}</ThemedText>
                </LinearGradient>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        <View style={[styles.menu, { height: 88 + insets.bottom }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Meus remedios"
            onPress={() => router.push('/meus-remedios')}
            style={({ pressed }) => [styles.menuItem, { left: 43, top: 24 }, pressed && styles.menuItemPressed]}>
            <Image
              source={require('@/assets/images/list.svg')}
              style={styles.menuIcon}
              accessibilityLabel=""
            />
            <ThemedText style={styles.menuLabelInactive}>Meus remedios</ThemedText>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Novo remedio"
            style={({ pressed }) => [styles.menuItem, { left: 221, top: 24 }, pressed && styles.menuItemPressed]}>
            <Image
              source={require('@/assets/images/plus-circle.svg')}
              style={styles.menuIcon}
              accessibilityLabel=""
            />
            <ThemedText style={styles.menuLabelActive}>Novo remedio</ThemedText>
          </Pressable>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  background: {
    // items/background: #FFFFFF
    backgroundColor: '#FFFFFF',
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    // full-bleed rows position their own content at the design's x offsets
    flexGrow: 1,
  },

  // Header — "Olá, / Thiago" (x=32, y=80) + photo (x=287, y=88, 56x56)
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingLeft: 32,
    paddingRight: 32,
  },
  greeting: {
    fontFamily: 'Jost_300Light',
    fontWeight: '300',
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: 0,
    color: '#52665A',
  },
  userName: {
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: 0,
    color: '#52665A',
  },
  avatar: {
    width: 56,
    height: 56,
    marginTop: 8,
    borderRadius: 100,
    overflow: 'hidden',
  },
  avatarBackground: {
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#32B768',
    borderRadius: 100,
  },
  avatarImage: {
    position: 'absolute',
    left: -5.5,
    top: -17.2,
    width: 70,
    height: 70,
  },

  // Question (x=33, y=192, 17/23)
  question: {
    marginTop: 40,
    paddingLeft: 33,
  },
  questionStrong: {
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 17,
    lineHeight: 23,
    letterSpacing: 0,
    color: '#5C6660',
  },
  questionText: {
    fontFamily: 'Jost_400Regular',
    fontWeight: '400',
    fontSize: 17,
    lineHeight: 23,
    letterSpacing: 0,
    color: '#5C6660',
  },

  // Day chips (y=262, 76x40, r=12, gap=4)
  chipsRow: {
    marginTop: 24,
    paddingLeft: 32,
    paddingRight: 32,
    gap: 4,
    alignItems: 'center',
  },
  chip: {
    width: 76,
    height: 40,
    borderRadius: 12,
  },
  chipSelected: {
    backgroundColor: '#DAF2E4',
  },
  chipPressed: {
    opacity: 0.8,
  },
  chipLabel: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 8,
    fontFamily: 'Jost_400Regular',
    fontWeight: '400',
    fontSize: 13,
    lineHeight: 23,
    letterSpacing: 0,
    color: '#52665A',
    textAlign: 'center',
  },
  chipLabelSelected: {
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    color: '#2B5E7A',
  },

  // Plant cards — 2 columns (x=32 / x=196), 148x154, r=20, gap=16
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
    paddingLeft: 32,
    paddingRight: 31,
    rowGap: 16,
    columnGap: 16,
    marginTop: 40,
  },
  cardWrap: {
    width: 148,
    height: 154,
  },
  card: {
    flex: 1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 16,
  },
  cardPressed: {
    opacity: 0.8,
  },
  cardLabel: {
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 13,
    lineHeight: 23,
    letterSpacing: 0,
    color: '#52665A',
    textAlign: 'center',
  },

  // Bottom menu (y=724, h=88, shadow 0 4 50 rgba(0,0,0,0.1))
  menu: {
    position: 'relative',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 25,
    elevation: 8,
  },
  menuItem: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    height: 25,
  },
  menuItemPressed: {
    opacity: 0.7,
  },
  menuIcon: {
    width: 20,
    height: 20,
  },
  menuLabelInactive: {
    marginLeft: 13.4,
    fontFamily: 'Jost_400Regular',
    fontWeight: '400',
    fontSize: 15,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#AAB2AD',
    textAlign: 'center',
  },
  menuLabelActive: {
    marginLeft: 8,
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 15,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#328FB7',
    textAlign: 'center',
  },
});
