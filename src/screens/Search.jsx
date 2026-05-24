import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../components/SearchBar';
import { colors } from '../../assets/theme';

const ALL_HOBI = [
  { id: 1, title: 'Lari Pagi',     category: 'Olahraga',   emoji: '🏃' },
  { id: 2, title: 'Membaca Buku',  category: 'Pendidikan', emoji: '📖' },
  { id: 3, title: 'Memotret Alam', category: 'Fotografi',  emoji: '📸' },
  { id: 4, title: 'Menjahit Baju', category: 'Fashion',    emoji: '🧵' },
  { id: 5, title: 'Memasak',       category: 'Makanan',    emoji: '🍳' },
  { id: 6, title: 'Berenang',      category: 'Olahraga',   emoji: '🏊' },
  { id: 7, title: 'Main Gitar',    category: 'Musik',      emoji: '🎸' },
];

const Search = () => {
  const [searchPhrase, setSearchPhrase] = useState('');

  const filteredHobi = ALL_HOBI.filter(item =>
    item.title.toLowerCase().includes(searchPhrase.toLowerCase()) ||
    item.category.toLowerCase().includes(searchPhrase.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <SearchBar
          searchPhrase={searchPhrase}
          setSearchPhrase={setSearchPhrase}
        />
      </View>

      <View style={styles.content}>
        {searchPhrase.length > 0 && (
          <Text style={styles.resultInfo}>
            {filteredHobi.length} hasil untuk "{searchPhrase}"
          </Text>
        )}

        {searchPhrase.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>Ketik untuk mencari hobi</Text>
          </View>
        ) : filteredHobi.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>😅</Text>
            <Text style={styles.emptyText}>Hobi tidak ditemukan</Text>
          </View>
        ) : (
          <FlatList
            data={filteredHobi}
            keyExtractor={item => item.id.toString()}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.emoji}>{item.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardCategory}>{item.category}</Text>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    backgroundColor: '#fafafa',
    elevation: 2,
  },
  content: { flex: 1, paddingTop: 8 },
  resultInfo: {
    fontSize: 13,
    color: 'rgba(120,130,150,0.7)',
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  list: { paddingHorizontal: 24, paddingBottom: 30, gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    elevation: 2,
  },
  emoji: { fontSize: 26 },
  cardTitle: { fontSize: 14, fontWeight: 'bold', color: '#0a0a0a' },
  cardCategory: { fontSize: 12, color: 'rgba(120,130,150,0.7)', marginTop: 2 },
  emptyState: { alignItems: 'center', marginTop: 80, gap: 8 },
  emptyEmoji: { fontSize: 48 },
  emptyText: { fontSize: 16, fontWeight: 'bold', color: '#333' },
});