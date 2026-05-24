import React, { useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors as palette } from '../../assets/theme';
import { useNavigation } from '@react-navigation/native';
import { Pressable } from 'react-native';
import { Settings, Edit } from 'lucide-react-native';

const ProfileData = {
  name: 'HobiTracker',
  joinedAt: 'Mei 2025',
  totalHobi: 6,
  totalDone: 3,
  totalBookmark: 5,
};

const HOBI_LIST = [
  { id: 1, title: 'Lari Pagi',      category: 'Olahraga',   emoji: '🏃', done: false },
  { id: 2, title: 'Membaca Buku',   category: 'Pendidikan', emoji: '📖', done: true  },
  { id: 3, title: 'Memotret Alam',  category: 'Fotografi',  emoji: '📸', done: true  },
  { id: 4, title: 'Menjahit Baju',  category: 'Fashion',    emoji: '🧵', done: false },
  { id: 5, title: 'Memasak',        category: 'Makanan',    emoji: '🍳', done: true  },
  { id: 6, title: 'Berenang',       category: 'Olahraga',   emoji: '🏊', done: false },
];

const Profile = () => {
  const navigation = useNavigation();
  // Avatar scale bounce
  const avatarScale = useRef(new Animated.Value(0)).current;
  const avatarOpa   = useRef(new Animated.Value(0)).current;

  // Stats slide dari bawah
  const statsY   = useRef(new Animated.Value(40)).current;
  const statsOpa = useRef(new Animated.Value(0)).current;

  // Hobi list fade
  const listOpa = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Avatar muncul pertama
    Animated.parallel([
      Animated.spring(avatarScale, { toValue: 1, friction: 5, useNativeDriver: true }),
      Animated.timing(avatarOpa, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();

    // Stats slide up setelah avatar
    Animated.parallel([
      Animated.timing(statsY, { toValue: 0, duration: 400, delay: 200, useNativeDriver: true }),
      Animated.timing(statsOpa, { toValue: 1, duration: 400, delay: 200, useNativeDriver: true }),
    ]).start();

    // List hobi fade in paling terakhir
    Animated.timing(listOpa, { toValue: 1, duration: 400, delay: 400, useNativeDriver: true }).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Settings size={22} color={palette.black()} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Avatar & Nama */}
        <Animated.View style={[styles.profileSection, {
          opacity: avatarOpa,
          transform: [{ scale: avatarScale }]
        }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>HT</Text>
            </View>
            <Text style={styles.name}>{ProfileData.name}</Text>
            <Text style={styles.joined}>Bergabung sejak {ProfileData.joinedAt}</Text>
        </Animated.View>

        {/* Statistik */}
        <Animated.View style={{ opacity: statsOpa, transform: [{ translateY: statsY }] }}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{ProfileData.totalHobi}</Text>
            <Text style={styles.statLabel}>Total Hobi</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{ProfileData.totalDone}</Text>
            <Text style={styles.statLabel}>Selesai</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{ProfileData.totalBookmark}</Text>
            <Text style={styles.statLabel}>Bookmark</Text>
          </View>
        </Animated.View> 

        {/* Tombol Edit */}
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>

        {/* Daftar Hobi */}
        <Text style={styles.sectionTitle}>Hobi Saya</Text>
        <Animated.View style={[styles.hobiList, { opacity: listOpa }]}>
          {HOBI_LIST.map(item => (
            <View key={item.id} style={styles.hobiCard}>
              <Text style={styles.hobiEmoji}>{item.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.hobiTitle}>{item.title}</Text>
                <Text style={styles.hobiCategory}>{item.category}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                { backgroundColor: item.done ? '#4CAF5020' : '#99999920' }
              ]}>
                <Text style={[
                  styles.statusText,
                  { color: item.done ? '#4CAF50' : '#999' }
                ]}>
                  {item.done ? 'Done' : 'Belum'}
                </Text>
              </View>
            </View>
          ))}
        </Animated.View>

      </ScrollView>
      <Pressable
        style={({ pressed }) => [
          styles.floatingButton,
          { opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.95 : 1 }] },
        ]}
        onPress={() => navigation.navigate('AddHobi')}
      >
        <Edit color={palette.white()} size={20} />
      </Pressable>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 8,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#285AC8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  joined: {
    fontSize: 13,
    color: '#999',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 24,
    marginBottom: 16,
  },
  statCard: {
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    elevation: 2,
    gap: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#285AC8',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
  },
  editButton: {
    marginHorizontal: 24,
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    marginBottom: 24,
  },
  editText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a0a0a',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a0a0a',
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  hobiList: {
    paddingHorizontal: 24,
    gap: 10,
    paddingBottom: 30,
  },
  hobiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    elevation: 2,
  },
  hobiEmoji: {
    fontSize: 24,
  },
  hobiTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  hobiCategory: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  floatingButton: {
  backgroundColor: 'rgb(253, 38, 235)',
  padding: 15,
  position: 'absolute',
  bottom: 24,
  right: 24,
  borderRadius: 12,
  elevation: 8,
}
});