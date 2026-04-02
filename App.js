import {ScrollView,StyleSheet,Text,View,StatusBar as BarStatus} from 'react-native';

import { SafeAreaView as SafeView } from 'react-native-safe-area-context';
import { Bell as BellIcon } from 'lucide-react-native';

import { colors as palette, fontType as fonts } from './assets/theme';
import BlogList from './src/components/ListBlog';

import { useFonts as loadFonts } from 'expo-font';

export default function App() {
  const [loaded] = loadFonts(fonts);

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
          
          <View style={[category.item, { marginLeft: 24 }]}>
            <Text style={[category.title, { color: palette.blue() }]}>
              Semua
            </Text>
          </View>

          <View style={category.item}>
            <Text style={category.title}>Olahraga</Text>
          </View>

          <View style={category.item}>
            <Text style={category.title}>Musik</Text>
          </View>

          <View style={category.item}>
            <Text style={category.title}>Membaca</Text>
          </View>

          <View style={category.item}>
            <Text style={category.title}>Gaming</Text>
          </View>

          <View style={[category.item, { marginRight: 24 }]}>
            <Text style={category.title}>Produktif</Text>
          </View>

        </ScrollView>
      </View>

      {/* List Aktivitas */}
      <BlogList styles={styles} />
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

