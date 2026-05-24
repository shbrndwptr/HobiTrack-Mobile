import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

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
  const [hobiData, setHobiData] = useState({
    title: '',
    description: '',
    category: '',
    duration: '',
    difficulty: 'Mudah',
  });

  const handleChange = (key, value) => {
    setHobiData({ ...hobiData, [key]: value });
  };

  // GET by ID — ambil data hobi yang mau diedit
  useEffect(() => {
    const fetchHobi = async () => {
      try {
        const response = await axios.get(
          `https://6a12c18d78d0434e0d5d6e53.mockapi.io/hobi/${hobiId}`
        );
        const data = response.data;
        setHobiData({
          title: data.title,
          description: data.description,
          category: data.category,
          duration: data.duration,
          difficulty: data.difficulty,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchHobi();
  }, [hobiId]);

  // PUT — update data hobi
  const handleUpdate = async () => {
    setLoading(true);
    try {
      await axios.put(
        `https://6a12c18d78d0434e0d5d6e53.mockapi.io/hobi/${hobiId}`,
        {
          title: hobiData.title,
          description: hobiData.description,
          category: hobiData.category,
          duration: hobiData.duration,
          difficulty: hobiData.difficulty,
        }
      );
      navigation.navigate('HobbyDetail', { hobbyId: hobiId });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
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

        {/* Pilih Tingkat Kesulitan */}
        <View style={input.wrapper}>
          <Text style={catStyle.label}>Tingkat Kesulitan</Text>
          <View style={catStyle.grid}>
            {['Mudah', 'Menengah', 'Sulit'].map(level => {
              const isActive = hobiData.difficulty === level;
              return (
                <TouchableOpacity
                  key={level}
                  onPress={() => handleChange('difficulty', level)}
                  style={[
                    catStyle.chip,
                    { backgroundColor: isActive ? 'rgba(40,90,200,1)' : 'rgba(120,130,150,0.08)' },
                  ]}
                >
                  <Text style={[catStyle.chipText, { color: isActive ? '#fafafa' : 'rgba(120,130,150,1)' }]}>
                    {level}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Pilih Kategori */}
        <View style={input.wrapper}>
          <Text style={catStyle.label}>Kategori</Text>
          <View style={catStyle.grid}>
            {CATEGORIES.map(item => {
              const isActive = hobiData.category === item.name;
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => handleChange('category', item.name)}
                  style={[
                    catStyle.chip,
                    { backgroundColor: isActive ? 'rgba(40,90,200,1)' : 'rgba(120,130,150,0.08)' },
                  ]}
                >
                  <Text style={[catStyle.chipText, { color: isActive ? '#fafafa' : 'rgba(120,130,150,1)' }]}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

      </ScrollView>

      {/* Tombol Update */}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    elevation: 4,
    backgroundColor: '#fafafa',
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
  loadingOverlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(10,10,10,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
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