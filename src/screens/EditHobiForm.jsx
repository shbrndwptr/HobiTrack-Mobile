import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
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

const EditHobiForm = ({ route }) => {
  const { hobiId } = route.params;
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [image, setImage] = useState(null);
  const [oldImage, setOldImage] = useState(null);
  const [hobiData, setHobiData] = useState({
    title: '',
    description: '',
    category: '',
    duration: '',
    difficulty: 'Mudah',
  });

  const handleChange = (key, value) => setHobiData({ ...hobiData, [key]: value });

  // GET by ID
  useEffect(() => {
    const fetchHobi = async () => {
      try {
        const { data, error } = await supabase
          .from('hobi').select('*').eq('id', hobiId).single();
        if (error) throw error;
        setHobiData({
          title: data.title,
          description: data.description,
          category: data.category,
          duration: data.duration,
          difficulty: data.difficulty,
        });
        setImage(data.image_url);
        setOldImage(data.image_url);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchHobi();
  }, [hobiId]);

  const handleImagePick = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Izin galeri diperlukan.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 1,
    });
    if (!result.canceled) {
      const manipulated = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1920 } }],
        { compress: 1, format: ImageManipulator.SaveFormat.JPEG }
      );
      setImage(manipulated.uri);
    }
  };

  // PUT — update data
  const handleUpdate = async () => {
    setLoading(true);
    try {
      let imageUrl = oldImage;

      // Upload gambar baru kalau diganti
      if (image && image !== oldImage) {
        let filename = image.substring(image.lastIndexOf('/') + 1);
        const ext = filename.split('.').pop();
        const name = filename.split('.').slice(0, -1).join('.');
        filename = name + Date.now() + '.' + ext;

        const response = await fetch(image);
        const arrayBuffer = await response.arrayBuffer();

        const { error: uploadError } = await supabase.storage
          .from('hobitrack').upload(filename, arrayBuffer, { contentType: 'image/jpeg' });
        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('hobitrack').getPublicUrl(filename);
        imageUrl = publicUrl;
      }

      const { error } = await supabase.from('hobi').update({
        title: hobiData.title,
        description: hobiData.description,
        category: hobiData.category,
        duration: hobiData.duration,
        difficulty: hobiData.difficulty,
        image_url: imageUrl,
      }).eq('id', hobiId);
      if (error) throw error;

      navigation.navigate('HobbyDetail', { hobbyId: hobiId });
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Gagal mengupdate hobi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="#0a0a0a" size={24} />
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={styles.headerTitle}>Edit Hobi</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.form}>

        <View style={input.wrapper}>
          <TextInput
            placeholder="Nama hobi"
            value={hobiData.title}
            onChangeText={text => handleChange('title', text)}
            placeholderTextColor="rgba(120,130,150,0.5)"
            style={input.title}
          />
        </View>

        <View style={[input.wrapper, { minHeight: 120 }]}>
          <TextInput
            placeholder="Deskripsi"
            value={hobiData.description}
            onChangeText={text => handleChange('description', text)}
            placeholderTextColor="rgba(120,130,150,0.5)"
            multiline
            style={input.content}
          />
        </View>

        <View style={input.wrapper}>
          <TextInput
            placeholder="Durasi"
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
              <TouchableOpacity
                key={level}
                onPress={() => handleChange('difficulty', level)}
                style={[catStyle.chip, { backgroundColor: hobiData.difficulty === level ? 'rgba(40,90,200,1)' : 'rgba(120,130,150,0.08)' }]}
              >
                <Text style={[catStyle.chipText, { color: hobiData.difficulty === level ? '#fafafa' : 'rgba(120,130,150,1)' }]}>
                  {level}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={input.wrapper}>
          <Text style={catStyle.label}>Kategori</Text>
          <View style={catStyle.grid}>
            {CATEGORIES.map(item => (
              <TouchableOpacity
                key={item.id}
                onPress={() => handleChange('category', item.name)}
                style={[catStyle.chip, { backgroundColor: hobiData.category === item.name ? 'rgba(40,90,200,1)' : 'rgba(120,130,150,0.08)' }]}
              >
                <Text style={[catStyle.chipText, { color: hobiData.category === item.name ? '#fafafa' : 'rgba(120,130,150,1)' }]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Gambar */}
        {image ? (
          <View style={{ position: 'relative' }}>
            <Image style={{ width: '100%', height: 127, borderRadius: 10 }} source={{ uri: image }} contentFit="cover" />
            <TouchableOpacity
              style={{ position: 'absolute', top: -5, right: -5, backgroundColor: 'rgba(40,90,200,1)', borderRadius: 25, padding: 2 }}
              onPress={() => setImage(null)}
            >
              <Text style={{ color: '#fff', fontSize: 16, paddingHorizontal: 4 }}>✕</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onPress={handleImagePick}>
            <View style={[input.wrapper, { paddingVertical: 30, justifyContent: 'center', alignItems: 'center', gap: 8 }]}>
              <Text style={{ fontSize: 32 }}>🖼️</Text>
              <Text style={{ fontSize: 12, color: 'rgba(120,130,150,0.6)' }}>Pilih Foto dari Galeri</Text>
            </View>
          </TouchableOpacity>
        )}

      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate}>
          <Text style={styles.saveBtnText}>Update Hobi</Text>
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

export default EditHobiForm;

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