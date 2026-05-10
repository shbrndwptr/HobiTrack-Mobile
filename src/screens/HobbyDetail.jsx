import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, Bookmark, Share2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors as palette } from '../../assets/theme';

const HOBI_DATA = [
  {
    id: 1,
    title: 'Lari Pagi',
    category: 'Olahraga',
    emoji: '🏃',
    done: false,
    description:
      'Lari pagi adalah salah satu olahraga paling mudah dan murah yang bisa dilakukan siapa saja. Cukup dengan sepatu lari dan semangat, kamu bisa menjaga kesehatan tubuh, meningkatkan stamina, dan memperbaiki mood sepanjang hari. Mulai dari 15-20 menit sehari sudah cukup untuk merasakan manfaatnya.',
    tips: ['Mulai pelan-pelan', 'Pakai sepatu yang nyaman', 'Minum air sebelum lari', 'Lakukan pemanasan dulu'],
    duration: '30 menit',
    difficulty: 'Mudah',
  },
  {
    id: 2,
    title: 'Membaca Buku',
    category: 'Pendidikan',
    emoji: '📖',
    done: true,
    description:
      'Membaca buku adalah kebiasaan yang sangat bermanfaat untuk memperluas wawasan dan meningkatkan kemampuan berpikir. Dengan membaca, kamu bisa belajar hal baru, meningkatkan kosakata, dan melatih konsentrasi. Target 1 buku per bulan adalah awal yang baik untuk membangun kebiasaan ini.',
    tips: ['Sisihkan 30 menit sehari', 'Pilih genre favorit', 'Bawa buku ke mana-mana', 'Catat hal menarik'],
    duration: '30 menit/hari',
    difficulty: 'Mudah',
  },
  {
    id: 3,
    title: 'Memotret Alam',
    category: 'Fotografi',
    emoji: '📸',
    done: true,
    description:
      'Fotografi alam adalah seni menangkap keindahan alam melalui lensa kamera. Dari sunrise yang memukau hingga detail bunga yang indah, alam menawarkan subjek foto yang tak terbatas. Kamu bisa mulai hanya dengan kamera smartphone dan kepekaan terhadap cahaya dan komposisi.',
    tips: ['Manfaatkan golden hour', 'Perhatikan komposisi', 'Eksplorasi sudut unik', 'Edit foto dengan natural'],
    duration: '1-2 jam',
    difficulty: 'Menengah',
  },
  {
    id: 4,
    title: 'Menjahit Baju',
    category: 'Fashion',
    emoji: '🧵',
    done: false,
    description:
      'Menjahit adalah keterampilan kreatif yang memungkinkan kamu membuat pakaian sendiri sesuai selera. Selain menghemat biaya, menjahit juga melatih kesabaran dan kreativitas. Mulai dari proyek sederhana seperti memperbaiki pakaian sebelum beralih ke membuat baju dari awal.',
    tips: ['Mulai dari proyek kecil', 'Pelajari dasar-dasar dulu', 'Gunakan pola yang ada', 'Sabar dan teliti'],
    duration: '1-3 jam',
    difficulty: 'Menengah',
  },
  {
    id: 5,
    title: 'Memasak',
    category: 'Makanan',
    emoji: '🍳',
    done: true,
    description:
      'Memasak adalah hobi yang sangat bermanfaat karena hasilnya bisa langsung dinikmati. Dengan memasak sendiri, kamu bisa mengontrol bahan makanan yang digunakan sehingga lebih sehat. Coba resep baru setiap minggu untuk terus mengembangkan skill memasak kamu.',
    tips: ['Siapkan bahan sebelumnya', 'Ikuti resep dengan teliti', 'Jangan takut bereksperimen', 'Bersihkan sambil memasak'],
    duration: '30-60 menit',
    difficulty: 'Mudah',
  },
  {
    id: 6,
    title: 'Berenang',
    category: 'Olahraga',
    emoji: '🏊',
    done: false,
    description:
      'Berenang adalah olahraga yang melatih seluruh otot tubuh sekaligus menyegarkan. Sangat cocok untuk semua usia dan minim risiko cedera. Rutin berenang 2-3 kali seminggu dapat meningkatkan kesehatan jantung, kekuatan otot, dan fleksibilitas tubuh.',
    tips: ['Pelajari teknik dasar', 'Mulai di kolam dangkal', 'Konsisten jadwalnya', 'Pakai perlengkapan yang tepat'],
    duration: '45 menit',
    difficulty: 'Menengah',
  },
];

const HobbyDetail = ({ route }) => {
  const { hobbyId } = route.params;
  const navigation = useNavigation();

  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const hobby = HOBI_DATA.find(item => item.id === hobbyId);

  // Animated values
  const heroScale  = useRef(new Animated.Value(0.3)).current;
  const heroOpa    = useRef(new Animated.Value(0)).current;
  const contentY   = useRef(new Animated.Value(50)).current;
  const contentOpa = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Emoji bounce masuk
    Animated.spring(heroScale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
    Animated.timing(heroOpa, { toValue: 1, duration: 300, useNativeDriver: true }).start();

    // Konten slide up setelah emoji
    Animated.parallel([
      Animated.timing(contentY, { toValue: 0, duration: 400, delay: 150, useNativeDriver: true }),
      Animated.timing(contentOpa, { toValue: 1, duration: 400, delay: 150, useNativeDriver: true }),
    ]).start();
  }, []);

  if (!hobby) return null;

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color={palette.grey(0.6)} size={24} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => setLiked(!liked)}>
            <Heart
              size={24}
              color={liked ? '#e53935' : palette.grey(0.6)}
              fill={liked ? '#e53935' : 'none'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setBookmarked(!bookmarked)}>
            <Bookmark
              size={24}
              color={bookmarked ? palette.blue() : palette.grey(0.6)}
              fill={bookmarked ? palette.blue() : 'none'}
            />
          </TouchableOpacity>
          <Share2 size={24} color={palette.grey(0.6)} />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={[styles.heroSection, {
          opacity: heroOpa,
          transform: [{ scale: heroScale }]
        }]}>
          <View style={styles.emojiBox}>
            <Text style={styles.heroEmoji}>{hobby.emoji}</Text>
          </View>
            <Text style={styles.heroTitle}>{hobby.title}</Text>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{hobby.category}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: hobby.done ? '#4CAF5020' : '#99999920' }]}>
              <Text style={[styles.badgeText, { color: hobby.done ? '#4CAF50' : '#999' }]}>
                {hobby.done ? '✓ Done' : 'Belum'}
              </Text>
            </View>
          </View>
        </Animated.View>

      <Animated.View style={{       
        opacity: contentOpa,
        transform: [{ translateY: contentY }]
      }}>
        {/* Info */}
        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Durasi</Text>
            <Text style={styles.infoValue}>{hobby.duration}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Tingkat</Text>
            <Text style={styles.infoValue}>{hobby.difficulty}</Text>
          </View>
        </View>

        {/* Deskripsi */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tentang Hobi Ini</Text>
          <Text style={styles.description}>{hobby.description}</Text>
        </View>

        {/* Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tips</Text>
          {hobby.tips.map((tip, index) => (
            <View key={index} style={styles.tipRow}>
              <View style={styles.tipDot} />
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HobbyDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 16,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
    gap: 10,
  },
  emojiBox: {
    width: 100,
    height: 100,
    borderRadius: 25,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroEmoji: {
    fontSize: 52,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#285AC820',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#285AC8',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 4,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  description: {
    fontSize: 13,
    lineHeight: 22,
    color: '#555',
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  tipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#285AC8',
  },
  tipText: {
    fontSize: 13,
    color: '#555',
    flex: 1,
  },
});