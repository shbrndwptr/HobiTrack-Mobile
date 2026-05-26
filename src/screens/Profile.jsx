import React, { useState, useCallback } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  ActivityIndicator, RefreshControl, Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings, Edit } from 'lucide-react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { supabase } from '../libs/supabase';
import { useActionSheet } from '@expo/react-native-action-sheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { formatDate } from '../utils/formatDate';

const Profile = () => {
  const navigation = useNavigation();
  const { showActionSheetWithOptions } = useActionSheet();
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({});
  const [hobiData, setHobiData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    await AsyncStorage.removeItem('userData');
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  const openActionSheet = () => {
    const options = ['Log out', 'Batal'];
    showActionSheetWithOptions(
      { options, cancelButtonIndex: 1, destructiveButtonIndex: 0 },
      (selectedIndex) => { if (selectedIndex === 0) handleLogout(); }
    );
  };

  const getDataProfile = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from('users').select('*').eq('id', user.id).single();
        if (error) throw error;
        setProfileData(data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const getDataHobi = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from('hobi').select('*').eq('user_id', user.id);
        if (error) throw error;
        setHobiData(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    Promise.all([getDataProfile(), getDataHobi()])
      .then(() => setRefreshing(false));
  }, []);

  useFocusEffect(
    useCallback(() => {
      getDataProfile();
      getDataHobi();
    }, [])
  );

  const totalDone = hobiData.filter(item => item.done).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity onPress={openActionSheet}>
          <Settings size={22} color="#0a0a0a" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {profileData.full_name ? profileData.full_name.charAt(0).toUpperCase() : 'HT'}
            </Text>
          </View>
          <Text style={styles.name}>{profileData.full_name ?? 'HobiTracker'}</Text>
          <Text style={styles.joined}>
            Bergabung sejak {formatDate(profileData.created_at)}
          </Text>
        </View>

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

        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>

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
                <View style={[styles.statusBadge, { backgroundColor: item.done ? '#4CAF5020' : '#99999920' }]}>
                  <Text style={[styles.statusText, { color: item.done ? '#4CAF50' : '#999' }]}>
                    {item.done ? 'Done' : 'Belum'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <Pressable
        style={({ pressed }) => [styles.floatingButton, { opacity: pressed ? 0.8 : 1 }]}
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