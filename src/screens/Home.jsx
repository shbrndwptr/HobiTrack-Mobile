import React, { useState, useRef, useEffect } from 'react';
import { useFonts as loadFonts } from 'expo-font';
import { ScrollView, StyleSheet, Text, View, StatusBar as BarStatus, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView as SafeView } from 'react-native-safe-area-context';
import { Bell as BellIcon } from 'lucide-react-native';
import { colors as palette, fontType as fonts } from '../../assets/theme';
import ListBlog from '../components/ListBlog';

const CATEGORIES = [
  { label: 'Semua',      value: 'Semua'      },
  { label: 'Olahraga',   value: 'Olahraga'   },
  { label: 'Fotografi',  value: 'Fotografi'  },
  { label: 'Fashion',    value: 'Fashion'    },
  { label: 'Makanan',    value: 'Makanan'    },
  { label: 'Pendidikan', value: 'Pendidikan' },
];

const Home = () => {
  const [loaded] = loadFonts(fonts);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const bannerY   = useRef(new Animated.Value(-60)).current;
  const bannerOpa = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
    Animated.timing(bannerY, { toValue: 0, duration: 500, useNativeDriver: true }),
    Animated.timing(bannerOpa, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  if (!loaded) return null;

  return (
    <SafeView style={styles.container}>
      <BarStatus barStyle="dark-content" backgroundColor={palette.white()} />

      {/* Header */}
      <Animated.View style={[styles.header, {
        opacity: bannerOpa,
        transform: [{ translateY: bannerY }]
      }]}>
        <Text style={styles.title}>HobiTrack</Text>
        <BellIcon color={palette.black()} size={22} />
      </Animated.View>

      {/* Kategori */}
      <View style={styles.listCategory}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((cat, index) => {
            const isActive = activeCategory === cat.value;
            const isFirst  = index === 0;
            const isLast   = index === CATEGORIES.length - 1;
            return (
              <TouchableOpacity
                key={cat.value}
                onPress={() => setActiveCategory(cat.value)}
                style={[
                  category.item,
                  isFirst && { marginLeft: 24 },
                  isLast  && { marginRight: 24 },
                  isActive && { backgroundColor: palette.blue(0.15) },
                ]}
              >
                <Text style={[category.title, { color: isActive ? palette.blue() : palette.grey(0.9) }]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* List Hobi */}
      <ListBlog styles={styles} activeCategory={activeCategory} />
    </SafeView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.white(),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 10,
    minHeight: 56,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: palette.black(),
  },
  listCategory: {
    paddingTop: 12,
    paddingBottom: 8,
  },
  listBlog: {
    paddingVertical: 12,
    rowGap: 12,
  },
});

const category = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: palette.grey(0.1),
    marginHorizontal: 6,
  },
  title: {
    fontSize: 13,
    color: palette.grey(0.9),
  },
});