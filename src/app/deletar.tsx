import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFonts } from '@expo-google-fonts/jost/useFonts';
import {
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

const CARD_GRADIENT = { start: { x: 0.2415, y: 0.072 }, end: { x: 0.7585, y: 0.928 } };

export default function DeletarScreen() {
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
    <View style={[styles.root, styles.background]}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: Math.max(80 - insets.top, 0) },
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

          <Text style={styles.sectionTitle}>Próximas regadas</Text>

          <View style={styles.list}>
            {UPCOMING.map((item, index) => {
              const isDeleting = index === 1;
              return isDeleting ? (
                <View key={`${item.name}-${index}`} style={styles.cardDeleting}>
                  <Image
                    source={require('@/assets/images/trash.svg')}
                    style={styles.trashIcon}
                    accessibilityLabel="Excluir"
                  />
                </View>
              ) : (
                <Pressable
                  key={`${item.name}-${index}`}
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
              );
            })}
          </View>
        </ScrollView>

        {/* Shadow overlay */}
        <View style={styles.shadowOverlay} />

        {/* Modal card */}
        <View style={styles.modalCard}>
          <LinearGradient
            colors={['#F5FAF7', '#F0F0F0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.modalIllustration}
          />
          <Text style={styles.modalQuestion}>Deseja mesmo deletar o Paracetamol?</Text>
          <View style={styles.modalButtons}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Cancelar"
              style={({ pressed }) => [styles.modalBtn, styles.modalBtnCancel, pressed && styles.cardPressed]}>
              <Text style={styles.modalBtnCancelLabel}>Cancelar</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Deletar"
              style={({ pressed }) => [styles.modalBtn, styles.modalBtnDelete, pressed && styles.cardPressed]}>
              <Text style={styles.modalBtnDeleteLabel}>Deletar</Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.menu, { height: 88 + insets.bottom }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Nova planta"
            style={({ pressed }) => [styles.menuItem, { left: 43, top: 24 }, pressed && styles.menuItemPressed]}>
            <Image
              source={require('@/assets/images/plus-circle.svg')}
              style={styles.menuIcon}
              accessibilityLabel=""
            />
            <Text style={styles.menuLabelInactive}>Nova planta</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Minhas plantinhas"
            style={({ pressed }) => [styles.menuItem, { left: 183, top: 24 }, pressed && styles.menuItemPressed]}>
            <Image
              source={require('@/assets/images/list.svg')}
              style={styles.menuIcon}
              accessibilityLabel=""
            />
            <Text style={styles.menuLabelActive}>Minhas plantinhas</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  background: { backgroundColor: '#FFFFFF' },
  safeArea: { flex: 1 },
  scrollContent: { flexGrow: 1 },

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

  sectionTitle: {
    marginTop: 25,
    paddingLeft: 33,
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0,
    color: '#52665A',
  },

  list: {
    marginTop: 8,
    paddingLeft: 32,
    gap: 8,
  },
  card: {
    width: 311,
    height: 80,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardPressed: { opacity: 0.8 },
  cardDeleting: {
    width: 311,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#E83F5B',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 12,
  },
  trashIcon: { width: 24, height: 24 },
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

  shadowOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalCard: {
    position: 'absolute',
    left: 55,
    top: 245,
    width: 265,
    height: 322,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 25,
    elevation: 12,
    alignItems: 'center',
  },
  modalIllustration: {
    marginTop: 32,
    width: 120,
    height: 120,
    borderRadius: 40,
  },
  modalQuestion: {
    marginTop: 16,
    width: 174,
    fontFamily: 'Jost_600SemiBold',
    fontWeight: '600',
    fontSize: 17,
    lineHeight: 25,
    letterSpacing: 0,
    color: '#52665A',
    textAlign: 'center',
  },
  modalButtons: {
    marginTop: 24,
    flexDirection: 'row',
    gap: 4,
  },
  modalBtn: {
    width: 96,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBtnCancel: {
    backgroundColor: '#F0F0F0',
  },
  modalBtnDelete: {
    backgroundColor: '#E83F5B',
  },
  modalBtnCancelLabel: {
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 15,
    lineHeight: 23,
    color: '#52665A',
  },
  modalBtnDeleteLabel: {
    fontFamily: 'Jost_500Medium',
    fontWeight: '500',
    fontSize: 15,
    lineHeight: 23,
    color: '#FFFFFF',
  },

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
  menuItemPressed: { opacity: 0.7 },
  menuIcon: { width: 20, height: 20 },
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
});
