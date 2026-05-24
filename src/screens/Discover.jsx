import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from 'lucide-react-native';
import { colors as palette } from '../../assets/theme';
import { useNavigation } from '@react-navigation/native';
import { Pressable } from 'react-native';

const CATEGORIES = [
  { id: 1, label: 'Olahraga',   emoji: '🏋️' },
  { id: 2, label: 'Fotografi',  emoji: '📷' },
  { id: 3, label: 'Fashion',    emoji: '👗' },
  { id: 4, label: 'Makanan',    emoji: '🍳' },
  { id: 5, label: 'Pendidikan', emoji: '📚' },
  { id: 6, label: 'Musik',      emoji: '🎵' },
];

const HOBI_POPULER = [
  { id: 1, title: 'Lari Pagi',      category: 'Olahraga',   emoji: '🏃' },
  { id: 2, title: 'Street Photo',   category: 'Fotografi',  emoji: '📸' },
  { id: 3, title: 'Thrifting',      category: 'Fashion',    emoji: '🛍️' },
  { id: 4, title: 'Meal Prep',      category: 'Makanan',    emoji: '🥗' },
  { id: 5, title: 'Baca Buku',      category: 'Pendidikan', emoji: '📖' },
  { id: 6, title: 'Main Gitar',     category: 'Musik',      emoji: '🎸' },
];

const Discover = () => {
  const [activeCategory, setActiveCategory] = useState(null);
  const navigation = useNavigation();

  // Animated values untuk tiap category card
  const cardAnims = useRef(CATEGORIES.map(() => ({
    opa: new Animated.Value(0),
    x:   new Animated.Value(30),
  }))).current;

  // Animated value untuk list hobi
  const listOpa = useRef(new Animated.Value(1)).current;

  useEffect(() => {
  // Stagger tiap category card masuk dari kanan
    const anims = cardAnims.map(anim =>
      Animated.parallel([
        Animated.timing(anim.opa, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(anim.x,   { toValue: 0, duration: 300, useNativeDriver: true }),
      ])
    );
    Animated.stagger(80, anims).start();
  }, []);

  // Fade out → ganti filter → fade in
  const handleCategoryPress = (label) => {
    Animated.timing(listOpa, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      setActiveCategory(activeCategory === label ? null : label);
      Animated.timing(listOpa, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    });
  };

  const filteredHobi = activeCategory
    ? HOBI_POPULER.filter(item => item.category === activeCategory)
    : HOBI_POPULER;

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Search Bar */}
        <Pressable
          style={styles.searchBar}
          onPress={() => navigation.navigate('SearchPage')}
        >
          <Search size={18} color={palette.grey(0.5)} />
          <Text style={styles.searchPlaceholder}>Cari hobi baru...</Text>
        </Pressable>

        {/* Kategori */}
        <Text style={styles.sectionTitle}>Kategori</Text>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map((cat, i) => (
            <Animated.View
              key={cat.id}
              style={{
                opacity: cardAnims[i].opa,
                transform: [{ translateX: cardAnims[i].x }],
                width: '30%',   // pindah width ke sini dari styles.categoryCard
              }}
            >
              <TouchableOpacity
              style={[
                styles.categoryCard,
                activeCategory === cat.label && { backgroundColor: palette.blue(0.15), borderColor: palette.blue(0.3) }
              ]}
              onPress={() => handleCategoryPress(cat.label)}
              >
                <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
                <Text style={styles.categoryLabel}>{cat.label}</Text>
                </TouchableOpacity>
                </Animated.View>
              ))} 
        </View>

        {/* Hobi Populer */}
        <Text style={styles.sectionTitle}>Hobi Populer</Text>
        <Animated.View style={[styles.hobiList, { opacity: listOpa }]}>
          {filteredHobi.map(item => (
            <View key={item.id} style={styles.hobiCard}>
              <Text style={styles.hobiEmoji}>{item.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.hobiTitle}>{item.title}</Text>
                <Text style={styles.hobiCategory}>{item.category}</Text>
              </View>
            </View>
          ))}
        </Animated.View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default Discover;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 24,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    marginBottom: 20,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: '#999',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0a0a0a',
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 24,
    gap: 10,
    marginBottom: 24,
  },
  categoryCard: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 1,
    gap: 6,
  },
  categoryEmoji: {
    fontSize: 24,
  },
  categoryLabel: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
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
    fontSize: 28,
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
});