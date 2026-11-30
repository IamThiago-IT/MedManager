import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import {
  Jost_300Light,
  Jost_400Regular,
  Jost_500Medium,
  Jost_600SemiBold,
} from '@expo-google-fonts/jost';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

const UPCOMING = [
  { name: 'Peperomia', time: '07:30' },
  { name: 'Yucca', time: '10:00' },
  { name: 'Aningapara', time: '10:00' },
  { name: 'Imbé', time: '16:20' },
  { name: 'Imbé', time: '16:20' },
  { name: 'Paracetamol', time: '16:20' },
];

// Figma linear-gradient 148.79deg: rgb(245,250,247) → rgb(240,240,240)
const CARD_GRADIENT = { start: { x: 0.2415, y: 0.072 }, end: { x: 0.7585, y: 0.928 } };

export default function MeusRemediosScreen() {
  const [fontsLoaded] = useFonts({
    Jost_300Light,
    Jost_400Regular,
    Jost_500Medium,
    Jost_600SemiBold,
  });
  const insets = useSafeAreaInsets();

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={[styles.root, styles.background]}>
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
              <Text style={styles.titleLight}>Meus</Text>
              <Text style={styles.titleStrong}>Remedios</Text>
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

          <Text style={styles.sectionTitle}>Próximos medicametos</Text>

          <View style={styles.list}>
            {UPCOMING.map((item, index) => (
              <Swipeable
                key={`${item.name}-${index}`}
                friction={2}
                rightThreshold={40}
                renderRightActions={() => (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Deletar ${item.name}`}
                    onPress={() => router.push('/deletar')}
                    style={({ pressed }) => [styles.deleteAction, pressed && styles.cardPressed]}>
                    <Image
                      source={require('@/assets/images/trash.svg')}
                      style={styles.deleteIcon}
                      accessibilityLabel=""
                    />
                  </Pressable>
                )}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${item.name}, tomar às ${item.time}`}
                  style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
                  <LinearGradient
                    colors={['#F5FAF7', '#F0F0F0']}
                    start={CARD_GRADIENT.start}
                    end={CARD_GRADIENT.end}
                    style={StyleSheet.absoluteFill}
                  />
                  <Text style={styles.cardName}>{item.name}</Text>
                  <View style={styles.cardTime}>
                    <Text style={styles.cardTimeLabel}>Tomar às</Text>
                    <Text style={styles.cardTimeValue}>{item.time}</Text>
                  </View>
                </Pressable>
              </Swipeable>
            ))}
          </View>
        </ScrollView>

        <View style={[styles.menu, { height: 88 + insets.bottom }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Meus remedios"
            style={({ pressed }) => [styles.menuItem, { left: 43, top: 24 }, pressed && styles.menuItemPressed]}>
            <Image
              source={require('@/assets/images/list-active.svg')}
              style={styles.menuIcon}
              accessibilityLabel=""
            />
            <Text style={styles.menuLabelActive}>Meus remedios</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Novo remedio"
            onPress={() => router.push('/escolha-planta')}
            style={({ pressed }) => [styles.menuItem, { left: 225, top: 24 }, pressed && styles.menuItemPressed]}>
            <Image
              source={require('@/assets/images/plus-inactive.svg')}
              style={styles.menuIcon}
              accessibilityLabel=""
            />
            <Text style={styles.menuLabelInactive}>Novo remedio</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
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
    flexGrow: 1,
  },

  // Header — "Meus / Remedios" (x=32, y=80) + photo (x=287, y=88)
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingLeft: 32,
    paddingRight: 32,
  },
  titleLight: {
    fontFamily: 'Jost_300Light',
    fontWeight: '300',
    fontSize: 32,
    lineHeight: 36,
    letterSpacing: 0,
    color: '#52665A',
  },
  titleStrong: {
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

  // "Próximos medicametos" (x=32, y=193, heading - 24)
  sectionTitle: {
    marginTop: 41,
    paddingLeft: 32,
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
    color: '#52665A',
  },

  // Cards — 311x80, r=20, x=32, y=241 step 88
  list: {
    marginTop: 16,
    paddingLeft: 32,
    gap: 8,
  },
  card: {
    width: 311,
    height: 80,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.8,
  },
  cardName: {
    position: 'absolute',
    left: 80,
    top: 28,
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 17,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#5C6660',
  },
  cardTime: {
    position: 'absolute',
    right: 16,
    top: 20,
    height: 40,
    alignItems: 'flex-end',
  },
  cardTimeLabel: {
    fontFamily: 'Jost_400Regular',
    fontWeight: '400',
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#AAB2AD',
    textAlign: 'right',
  },
  cardTimeValue: {
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 13,
    lineHeight: 20,
    letterSpacing: 0,
    color: '#5C6660',
    textAlign: 'right',
  },
  deleteAction: {
    width: 80,
    height: 80,
    backgroundColor: '#E83F5B',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  deleteIcon: {
    width: 24,
    height: 24,
  },

  // Bottom menu (y=724, h=88, shadow 0 4 50 rgba(0,0,0,0.1))
  menu: {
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
  menuLabelActive: {
    marginLeft: 21,
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 15,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#328FB7',
    textAlign: 'center',
  },
  menuLabelInactive: {
    marginLeft: 4,
    fontFamily: 'Jost_400Regular',
    fontWeight: '400',
    fontSize: 15,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#AAB2AD',
    textAlign: 'center',
  },
});
