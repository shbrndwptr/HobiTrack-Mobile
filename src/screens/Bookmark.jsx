import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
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

  // HANDLER: hapus bookmark berdasarkan id
  const handleDelete = (id) => {
    setBookmarks(prev => prev.filter(item => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Bookmark</Text>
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
              <View key={item.id} style={styles.card}>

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

              </View>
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