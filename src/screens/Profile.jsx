import React, { useState, useCallback } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  Animated, ActivityIndicator, RefreshControl, Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Edit } from 'lucide-react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import axios from 'axios';

const Profile = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [hobiData, setHobiData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // GET semua hobi
  const getDataHobi = async () => {
    try {
      const response = await axios.get('https://6a12c18d78d0434e0d5d6e53.mockapi.io/hobi');
      setHobiData(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Refresh saat tarik ke bawah
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    getDataHobi().then(() => setRefreshing(false));
  }, []);

  // Otomatis fetch ulang setiap kali screen difokus
  useFocusEffect(
    useCallback(() => {
      getDataHobi();
    }, [])
  );

  const totalDone = hobiData.filter(item => item.done).length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Settings size={22} color="#0a0a0a" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Avatar */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>HT</Text>
          </View>
          <Text style={styles.name}>HobiTracker</Text>
          <Text style={styles.joined}>Bergabung sejak Mei 2025</Text>
        </View>

        {/* Statistik */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{hobiData.length}</Text>
            <Text style={styles.statLabel}>Total Hobi</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{totalDone}</Text>
            <Text style={styles.statLabel}>Selesai</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{hobiData.length - totalDone}</Text>
            <Text style={styles.statLabel}>Belum</Text>
          </View>
        </View>

        {/* Tombol Edit Profile */}
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>

        {/* Daftar Hobi */}
        <Text style={styles.sectionTitle}>Hobi Saya</Text>

        {loading ? (
          <ActivityIndicator size="large" color="rgba(40,90,200,1)" style={{ marginTop: 20 }} />
        ) : hobiData.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>📭</Text>
            <Text style={styles.emptyText}>Belum ada hobi ditambahkan</Text>
          </View>
        ) : (
          <View style={styles.hobiList}>
            {hobiData.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.hobiCard}
                onPress={() => navigation.navigate('HobbyDetail', { hobbyId: item.id })}
              >
                <Text style={styles.hobiEmoji}>{item.emoji ?? '⭐'}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.hobiTitle}>{item.title}</Text>
                  <Text style={styles.hobiCategory}>{item.category}</Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: item.done ? '#4CAF5020' : '#99999920' }
                ]}>
                  <Text style={[styles.statusText, { color: item.done ? '#4CAF50' : '#999' }]}>
                    {item.done ? 'Done' : 'Belum'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Floating Button tambah hobi */}
      <Pressable
        style={({ pressed }) => [
          styles.floatingButton,
          { opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.95 : 1 }] },
        ]}
        onPress={() => navigation.navigate('AddHobi')}
      >
        <Edit color="#fafafa" size={20} />
      </Pressable>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 24, paddingVertical: 16,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: '#0a0a0a' },
  profileSection: { alignItems: 'center', paddingVertical: 24, gap: 8 },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#285AC8', justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  name: { fontSize: 20, fontWeight: 'bold', color: '#0a0a0a' },
  joined: { fontSize: 13, color: '#999' },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    marginHorizontal: 24, marginBottom: 16, gap: 12,
  },
  statCard: {
    flex: 1, alignItems: 'center', backgroundColor: '#fff',
    paddingVertical: 16, borderRadius: 12, elevation: 2, gap: 4,
  },
  statNumber: { fontSize: 20, fontWeight: 'bold', color: '#285AC8' },
  statLabel: { fontSize: 12, color: '#999' },
  editButton: {
    marginHorizontal: 24, padding: 14, backgroundColor: '#fff',
    borderRadius: 12, alignItems: 'center', elevation: 2, marginBottom: 24,
  },
  editText: { fontSize: 14, fontWeight: '600', color: '#0a0a0a' },
  sectionTitle: {
    fontSize: 16, fontWeight: 'bold', color: '#0a0a0a',
    paddingHorizontal: 24, marginBottom: 12,
  },
  hobiList: { paddingHorizontal: 24, gap: 10, paddingBottom: 100 },
  hobiCard: {
    flexDirection: 'row', alignItems: 'center', gap: 15,
    backgroundColor: '#fff', padding: 15, borderRadius: 12, elevation: 2,
  },
  hobiEmoji: { fontSize: 24 },
  hobiTitle: { fontSize: 14, fontWeight: 'bold', color: '#0a0a0a' },
  hobiCategory: { fontSize: 12, color: '#999', marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: '600' },
  emptyState: { alignItems: 'center', marginTop: 40, gap: 8 },
  emptyEmoji: { fontSize: 48 },
  emptyText: { fontSize: 14, color: '#999' },
  floatingButton: {
    backgroundColor: 'rgba(40,90,200,1)',
    padding: 15, position: 'absolute', bottom: 24, right: 24,
    borderRadius: 12, elevation: 8,
  },
});