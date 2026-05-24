import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable,
  StyleSheet, ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../../assets/theme';

const CATEGORIES = [
  { id: 1, name: 'Olahraga' },
  { id: 2, name: 'Fotografi' },
  { id: 3, name: 'Fashion' },
  { id: 4, name: 'Makanan' },
  { id: 5, name: 'Pendidikan' },
  { id: 6, name: 'Musik' },
];

const AddHobiForm = () => {
  const navigation = useNavigation();
  const [hobiData, setHobiData] = useState({
    title: '',
    description: '',
    category: {},
    duration: '',
  });

  const handleChange = (key, value) => {
    setHobiData({ ...hobiData, [key]: value });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <ArrowLeft color={colors.black()} size={24} />
        </Pressable>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.headerTitle}>Tambah Hobi</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.form}>

        {/* Input Nama Hobi */}
        <View style={input.wrapper}>
          <TextInput
            placeholder="Nama hobi (contoh: Lari Pagi)"
            value={hobiData.title}
            onChangeText={text => handleChange('title', text)}
            placeholderTextColor={colors.grey(0.5)}
            style={input.title}
          />
        </View>

        {/* Input Deskripsi */}
        <View style={[input.wrapper, { minHeight: 120 }]}>
          <TextInput
            placeholder="Deskripsikan hobiku..."
            value={hobiData.description}
            onChangeText={text => handleChange('description', text)}
            placeholderTextColor={colors.grey(0.5)}
            multiline
            style={input.content}
          />
        </View>

        {/* Input Durasi */}
        <View style={input.wrapper}>
          <TextInput
            placeholder="Durasi (contoh: 30 menit/hari)"
            value={hobiData.duration}
            onChangeText={text => handleChange('duration', text)}
            placeholderTextColor={colors.grey(0.5)}
            style={input.content}
          />
        </View>

        {/* Pilih Kategori */}
        <View style={input.wrapper}>
          <Text style={catStyle.label}>Kategori</Text>
          <View style={catStyle.grid}>
            {CATEGORIES.map(item => {
              const isActive = item.id === hobiData.category.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => handleChange('category', { id: item.id, name: item.name })}
                  style={({ pressed }) => [
                    catStyle.chip,
                    { backgroundColor: isActive ? colors.blue() : colors.grey(0.08) },
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <Text style={[catStyle.chipText, { color: isActive ? colors.white() : colors.grey() }]}>
                    {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

      </ScrollView>

      {/* Tombol Simpan */}
      <View style={styles.bottomBar}>
        <Pressable
          style={({ pressed }) => [styles.saveBtn, { opacity: pressed ? 0.8 : 1 }]}
          onPress={() => {}}
        >
          <Text style={styles.saveBtnText}>Simpan Hobi</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default AddHobiForm;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    elevation: 4,
  },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#0a0a0a' },
  form: { paddingHorizontal: 24, paddingVertical: 16, gap: 12 },
  bottomBar: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#fafafa',
    elevation: 5,
  },
  saveBtn: {
    backgroundColor: 'rgba(40,90,200,1)',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveBtnText: { color: '#fafafa', fontSize: 15, fontWeight: '600' },
});

const input = StyleSheet.create({
  wrapper: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    borderColor: 'rgba(120,130,150,0.35)',
  },
  title: { fontSize: 16, fontWeight: '600', color: '#0a0a0a', padding: 0 },
  content: { fontSize: 13, color: '#0a0a0a', padding: 0 },
});

const catStyle = StyleSheet.create({
  label: { fontSize: 12, color: 'rgba(120,130,150,0.6)', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  chipText: { fontSize: 12, fontWeight: '500' },
});