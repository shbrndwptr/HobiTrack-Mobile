import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, StatusBar as BarStatus, TouchableOpacity } from 'react-native';

import { SafeAreaView as SafeView } from 'react-native-safe-area-context';
import { Bell as BellIcon } from 'lucide-react-native';

import { colors as palette, fontType as fonts } from './assets/theme';
import BlogList from './src/components/ListBlog';

import { useFonts as loadFonts } from 'expo-font';

// Daftar kategori — nilai ini juga dipakai untuk filter di ListBlog
// "Semua" adalah nilai default yang menampilkan semua hobi
const CATEGORIES = [
  { label: 'Semua',      value: 'Semua'      },
  { label: 'Olahraga',   value: 'Olahraga'   },
  { label: 'Fotografi',  value: 'Fotografi'  },
  { label: 'Fashion',    value: 'Fashion'    },
  { label: 'Makanan',    value: 'Makanan'    },
  { label: 'Pendidikan', value: 'Pendidikan' },
];

export default function App() {
  const [loaded] = loadFonts(fonts);

  // ── STATE: kategori aktif ─────────────────────────────────────────────────
  // Menyimpan string kategori yang sedang dipilih user.
  // Nilai default "Semua" agar semua hobi tampil saat pertama buka.
  // State ini dikirim sebagai prop `activeCategory` ke <BlogList>.
  const [activeCategory, setActiveCategory] = useState('Semua');

  if (!loaded) return null;

  return (
    <SafeView style={styles.container}>
      <BarStatus barStyle="dark-content" backgroundColor={palette.white()} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>HobiTrack</Text>
        <BellIcon color={palette.black()} size={22} />
      </View>

      {/* Kategori Hobi */}
      <View style={styles.listCategory}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((cat, index) => {
            const isActive = activeCategory === cat.value;
            const isFirst  = index === 0;
            const isLast   = index === CATEGORIES.length - 1;

            return (
              // TouchableOpacity agar bisa ditekan
              // Saat ditekan, setActiveCategory dipanggil → state berubah → UI re-render
              <TouchableOpacity
                key={cat.value}
                onPress={() => setActiveCategory(cat.value)}
                style={[
                  category.item,
                  isFirst  && { marginLeft: 24 },
                  isLast   && { marginRight: 24 },
                  // Background biru transparan jika kategori ini aktif
                  isActive && { backgroundColor: palette.blue(0.15) },
                ]}
              >
                <Text
                  style={[
                    category.title,
                    // Warna teks biru jika aktif, abu-abu jika tidak
                    { color: isActive ? palette.blue() : palette.grey(0.9) },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* List Aktivitas */}
      {/* activeCategory dikirim sebagai prop ke BlogList untuk dipakai sebagai filter */}
      <BlogList styles={styles} activeCategory={activeCategory} />
    </SafeView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.white(),
    elevation: 2
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingVertical: 10,
    minHeight: 56,
    backgroundColor: palette.white()
  },

  title: {
    fontSize: 22,
    fontFamily: 'pjsExtraBold',
    color: palette.black(),
    letterSpacing: 0.5
  },

  listCategory: {
    paddingTop: 12,
    paddingBottom: 8
  },

  listBlog: {
    paddingVertical: 12,
    rowGap: 12
  }
});

const category = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    justifyContent: 'center',
    backgroundColor: palette.grey(0.1),
    marginHorizontal: 6
  },

  title: {
    fontFamily: 'pjsSemiBold',
    fontSize: 13,
    lineHeight: 17,
    color: palette.grey(0.9)
  }
});