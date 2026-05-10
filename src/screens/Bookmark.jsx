import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bookmark as BookmarkIcon, Trash2 } from 'lucide-react-native';
import { colors as palette } from '../../assets/theme';

const INITIAL_BOOKMARKS = [
  { id: 1, title: 'Lari Pagi',      category: 'Olahraga',   emoji: '🏃', note: 'Rutin setiap pagi jam 6' },
  { id: 2, title: 'Membaca Buku',   category: 'Pendidikan', emoji: '📖', note: 'Target 1 buku per bulan' },
  { id: 3, title: 'Memotret Alam',  category: 'Fotografi',  emoji: '📸', note: 'Hunting foto tiap weekend' },
  { id: 4, title: 'Memasak',        category: 'Makanan',    emoji: '🍳', note: 'Coba resep baru tiap minggu' },
  { id: 5, title: 'Main Gitar',     category: 'Musik',      emoji: '🎸', note: 'Latihan 30 menit sehari' },
];

const Bookmark = () => {
  // STATE: daftar bookmark — bisa dihapus
  const [bookmarks, setBookmarks] = useState(INITIAL_BOOKMARKS);

  // Animated value untuk title slide dari kiri
  const titleX   = useRef(new Animated.Value(-100)).current;
  const titleOpa = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(titleX, { toValue: 0, duration: 400, useNativeDriver: true }),
      Animated.timing(titleOpa, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, []);

  // Hapus dengan animasi slide ke kanan
  const handleDeleteAnimated = (id) => {
    // cari index item yang dihapus
    const index = bookmarks.findIndex(item => item.id === id);
    if (index === -1) return;

    // buat animated value khusus item ini
    const slideAnim = new Animated.Value(0);
    setBookmarks(prev =>
      prev.map(item => item.id === id ? { ...item, slideAnim } : item)
    );

    Animated.timing(slideAnim, {
      toValue: 400,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      setBookmarks(prev => prev.filter(item => item.id !== id));
    });
  };

  // HANDLER: hapus bookmark berdasarkan id
  const handleDelete = (id) => {
    setBookmarks(prev => prev.filter(item => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Animated.View style={{
          opacity: titleOpa,
          transform: [{ translateX: titleX }]
        }}>
          <Text style={styles.title}>Bookmark</Text>
        </Animated.View>
          <Text style={styles.count}>{bookmarks.length} hobi</Text>
      </View>

      {/* List Bookmark */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listCard}>

          {bookmarks.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🔖</Text>
              <Text style={styles.emptyText}>Belum ada bookmark</Text>
              <Text style={styles.emptySubtext}>Tambahkan hobi favoritmu!</Text>
            </View>
          ) : (
            bookmarks.map(item => (
              <Animated.View
                key={item.id}
                style={[
                  styles.card,
                  {
                    transform: [{ translateX: item.slideAnim ?? new Animated.Value(0) }]
                  }
                ]}
              >

                {/* Emoji */}
                <View style={styles.emojiBox}>
                  <Text style={styles.emoji}>{item.emoji}</Text>
                </View>

                {/* Info */}
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardCategory}>{item.category}</Text>
                  <Text style={styles.cardNote}>{item.note}</Text>
                </View>

                {/* Tombol Hapus */}
                <TouchableOpacity
                  onPress={() => handleDelete(item.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Trash2 size={18} color={palette.grey(0.4)} />
                </TouchableOpacity>

              </Animated.View> 
            ))
          )}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Bookmark;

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
  count: {
    fontSize: 13,
    color: '#999',
  },
  listCard: {
    paddingHorizontal: 24,
    paddingBottom: 30,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    elevation: 2,
  },
  emojiBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 24,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  cardCategory: {
    fontSize: 12,
    color: '#999',
  },
  cardNote: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 80,
    gap: 8,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  emptySubtext: {
    fontSize: 13,
    color: '#999',
  },
});