import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet,
  ScrollView, ActivityIndicator, TouchableOpacity, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Plus } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../libs/supabase';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import { Image } from 'expo-image';

const CATEGORIES = [
  { id: 1, name: 'Olahraga' },
  { id: 2, name: 'Fotografi' },
  { id: 3, name: 'Fashion' },
  { id: 4, name: 'Makanan' },
  { id: 5, name: 'Pendidikan' },
  { id: 6, name: 'Musik' },
];

const EMOJI_MAP = {
  Olahraga: '🏃', Fotografi: '📸', Fashion: '🧵',
  Makanan: '🍳', Pendidikan: '📖', Musik: '🎸',
};

const AddHobiForm = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [hobiData, setHobiData] = useState({
    title: '',
    description: '',
    category: {},
    duration: '',
    difficulty: 'Mudah',
  });

  const handleChange = (key, value) => setHobiData({ ...hobiData, [key]: value });

  const handleImagePick = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Izin kamera diperlukan.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });
    if (!result.canceled) {
      const manipulated = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1920, height: 1080 } }],
        { compress: 1, format: ImageManipulator.SaveFormat.JPEG }
      );
      setImage(manipulated.uri);
    }
  };

  const handleSimpan = async () => {
    if (!hobiData.title || !hobiData.category.name) {
      Alert.alert('Error', 'Nama hobi dan kategori harus diisi.');
      return;
    }
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      let imageUrl = null;

      // Upload gambar ke Supabase Storage kalau ada
      if (image) {
        let filename = image.substring(image.lastIndexOf('/') + 1);
        const ext = filename.split('.').pop();
        const name = filename.split('.').slice(0, -1).join('.');
        filename = name + Date.now() + '.' + ext;

        const fileResponse = await fetch(image);
        const arrayBuffer = await fileResponse.arrayBuffer();

        const { error: uploadError } = await supabase.storage
          .from('hobitrack')
          .upload(filename, arrayBuffer, { contentType: 'image/jpeg', upsert: true });

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('hobitrack').getPublicUrl(filename);
        imageUrl = publicUrl;
      }

      // INSERT ke tabel hobi
      const { error } = await supabase.from('hobi').insert({
        title: hobiData.title,
        category: hobiData.category.name,
        emoji: EMOJI_MAP[hobiData.category.name] ?? '⭐',
        description: hobiData.description,
        duration: hobiData.duration,
        difficulty: hobiData.difficulty,
        done: false,
        image_url: imageUrl,
        user_id: user.id,
        created_at: new Date().toISOString(),
      });
      if (error) throw error;

      navigation.navigate('MainApp', { screen: 'Profile' });
    } catch (e) {
      console.error(e);
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <ArrowLeft color="#0a0a0a" size={24} />
        </Pressable>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.headerTitle}>Tambah Hobi</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.form}>

        <View style={input.wrapper}>
          <TextInput
            placeholder="Nama hobi (contoh: Lari Pagi)"
            value={hobiData.title}
            onChangeText={text => handleChange('title', text)}
            placeholderTextColor="rgba(120,130,150,0.5)"
            style={input.title}
          />
        </View>

        <View style={[input.wrapper, { minHeight: 120 }]}>
          <TextInput
            placeholder="Deskripsikan hobiku..."
            value={hobiData.description}
            onChangeText={text => handleChange('description', text)}
            placeholderTextColor="rgba(120,130,150,0.5)"
            multiline
            style={input.content}
          />
        </View>

        <View style={input.wrapper}>
          <TextInput
            placeholder="Durasi (contoh: 30 menit/hari)"
            value={hobiData.duration}
            onChangeText={text => handleChange('duration', text)}
            placeholderTextColor="rgba(120,130,150,0.5)"
            style={input.content}
          />
        </View>

        <View style={input.wrapper}>
          <Text style={catStyle.label}>Tingkat Kesulitan</Text>
          <View style={catStyle.grid}>
            {['Mudah', 'Menengah', 'Sulit'].map(level => (
              <Pressable
                key={level}
                onPress={() => handleChange('difficulty', level)}
                style={[catStyle.chip, { backgroundColor: hobiData.difficulty === level ? 'rgba(40,90,200,1)' : 'rgba(120,130,150,0.08)' }]}
              >
                <Text style={[catStyle.chipText, { color: hobiData.difficulty === level ? '#fafafa' : 'rgba(120,130,150,1)' }]}>
                  {level}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={input.wrapper}>
          <Text style={catStyle.label}>Kategori</Text>
          <View style={catStyle.grid}>
            {CATEGORIES.map(item => (
              <Pressable
                key={item.id}
                onPress={() => handleChange('category', { id: item.id, name: item.name })}
                style={[catStyle.chip, { backgroundColor: item.id === hobiData.category.id ? 'rgba(40,90,200,1)' : 'rgba(120,130,150,0.08)' }]}
              >
                <Text style={[catStyle.chipText, { color: item.id === hobiData.category.id ? '#fafafa' : 'rgba(120,130,150,1)' }]}>
                  {item.name}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Upload Foto */}
        {image ? (
          <View style={{ position: 'relative' }}>
            <Image style={{ width: '100%', height: 127, borderRadius: 10 }} source={image} contentFit="cover" />
            <TouchableOpacity
              style={{ position: 'absolute', top: -5, right: -5, backgroundColor: 'rgba(40,90,200,1)', borderRadius: 25 }}
              onPress={() => setImage(null)}
            >
              <Plus size={20} color="#fafafa" style={{ transform: [{ rotate: '45deg' }] }} />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={handleImagePick}>
            <View style={[input.wrapper, { paddingVertical: 30, justifyContent: 'center', alignItems: 'center', gap: 8 }]}>
              <Text style={{ fontSize: 32 }}>📷</Text>
              <Text style={{ fontSize: 12, color: 'rgba(120,130,150,0.6)' }}>Ambil Foto Hobi (Opsional)</Text>
            </View>
          </TouchableOpacity>
        )}

      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSimpan}>
          <Text style={styles.saveBtnText}>Simpan Hobi</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="rgba(40,90,200,1)" />
        </View>
      )}
    </SafeAreaView>
  );
};

export default AddHobiForm;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafafa' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 24, paddingVertical: 12, elevation: 4, backgroundColor: '#fafafa' },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: '#0a0a0a' },
  form: { paddingHorizontal: 24, paddingVertical: 16, gap: 12 },
  bottomBar: { paddingHorizontal: 24, paddingVertical: 12, backgroundColor: '#fafafa', elevation: 5 },
  saveBtn: { backgroundColor: 'rgba(40,90,200,1)', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  saveBtnText: { color: '#fafafa', fontSize: 15, fontWeight: '600' },
  loadingOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(10,10,10,0.4)', justifyContent: 'center', alignItems: 'center' },
});

const input = StyleSheet.create({
  wrapper: { borderStyle: 'dashed', borderWidth: 1, borderRadius: 10, padding: 12, borderColor: 'rgba(120,130,150,0.35)' },
  title: { fontSize: 16, fontWeight: '600', color: '#0a0a0a', padding: 0 },
  content: { fontSize: 13, color: '#0a0a0a', padding: 0 },
});

const catStyle = StyleSheet.create({
  label: { fontSize: 12, color: 'rgba(120,130,150,0.6)', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  chipText: { fontSize: 12, fontWeight: '500' },
});