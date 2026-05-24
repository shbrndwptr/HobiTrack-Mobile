import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  Animated, ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, Bookmark, Share2, Edit, Trash2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { formatDate } from '../utils/formatDate';

const HobbyDetail = ({ route }) => {
  const { hobbyId } = route.params;
  const navigation = useNavigation();

  const [hobby, setHobby] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const heroScale  = useRef(new Animated.Value(0.3)).current;
  const heroOpa    = useRef(new Animated.Value(0)).current;
  const contentY   = useRef(new Animated.Value(50)).current;
  const contentOpa = useRef(new Animated.Value(0)).current;

  // GET by ID
  useEffect(() => {
    const fetchHobi = async () => {
      try {
        const response = await axios.get(
          `https://6a12c18d78d0434e0d5d6e53.mockapi.io/hobi/${hobbyId}`
        );
        setHobby(response.data);
        setLoading(false);

        // Jalankan animasi setelah data masuk
        Animated.spring(heroScale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
        Animated.timing(heroOpa, { toValue: 1, duration: 300, useNativeDriver: true }).start();
        Animated.parallel([
          Animated.timing(contentY, { toValue: 0, duration: 400, delay: 150, useNativeDriver: true }),
          Animated.timing(contentOpa, { toValue: 1, duration: 400, delay: 150, useNativeDriver: true }),
        ]).start();
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchHobi();
  }, [hobbyId]);

  // DELETE
  const handleDelete = () => {
    Alert.alert(
      'Hapus Hobi',
      `Yakin mau hapus "${hobby?.title}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await axios.delete(
                `https://6a12c18d78d0434e0d5d6e53.mockapi.io/hobi/${hobbyId}`
              );
              navigation.navigate('MainApp', { screen: 'Profile' });
            } catch (error) {
              console.error(error);
              Alert.alert('Error', 'Gagal menghapus hobi');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="rgba(40,90,200,1)" />
      </View>
    );
  }

  if (!hobby) return null;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ArrowLeft color="rgba(120,130,150,0.6)" size={24} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => setLiked(!liked)}>
            <Heart
              size={24}
              color={liked ? '#e53935' : 'rgba(120,130,150,0.6)'}
              fill={liked ? '#e53935' : 'none'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setBookmarked(!bookmarked)}>
            <Bookmark
              size={24}
              color={bookmarked ? 'rgba(40,90,200,1)' : 'rgba(120,130,150,0.6)'}
              fill={bookmarked ? 'rgba(40,90,200,1)' : 'none'}
            />
          </TouchableOpacity>
          {/* Tombol Edit */}
          <TouchableOpacity onPress={() => navigation.navigate('EditHobi', { hobiId: hobbyId })}>
            <Edit size={24} color="rgba(120,130,150,0.6)" />
          </TouchableOpacity>
          {/* Tombol Delete */}
          <TouchableOpacity onPress={handleDelete}>
            <Trash2 size={24} color="#e53935" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={[styles.heroSection, { opacity: heroOpa, transform: [{ scale: heroScale }] }]}>
          <View style={styles.emojiBox}>
            <Text style={styles.heroEmoji}>{hobby.emoji ?? '⭐'}</Text>
          </View>
          <Text style={styles.heroTitle}>{hobby.title}</Text>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{hobby.category}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: hobby.done ? '#4CAF5020' : '#99999920' }]}>
              <Text style={[styles.badgeText, { color: hobby.done ? '#4CAF50' : '#999' }]}>
                {hobby.done ? '✓ Done' : 'Belum'}
              </Text>
            </View>
          </View>
          <Text style={styles.createdAt}>{formatDate(hobby.createdAt)}</Text>
        </Animated.View>

        <Animated.View style={{ opacity: contentOpa, transform: [{ translateY: contentY }] }}>
          <View style={styles.infoRow}>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Durasi</Text>
              <Text style={styles.infoValue}>{hobby.duration ?? '-'}</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoLabel}>Tingkat</Text>
              <Text style={styles.infoValue}>{hobby.difficulty ?? '-'}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tentang Hobi Ini</Text>
            <Text style={styles.description}>{hobby.description ?? '-'}</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HobbyDetail;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  headerRight: { flexDirection: 'row', gap: 16 },
  scrollContent: { paddingBottom: 40 },
  heroSection: { alignItems: 'center', paddingVertical: 24, gap: 10 },
  emojiBox: {
    width: 100, height: 100, borderRadius: 25,
    backgroundColor: '#f5f5f5', justifyContent: 'center', alignItems: 'center',
  },
  heroEmoji: { fontSize: 52 },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#0a0a0a' },
  badgeRow: { flexDirection: 'row', gap: 10 },
  badge: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: '#285AC820' },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#285AC8' },
  createdAt: { fontSize: 12, color: '#999', marginTop: 4 },
  infoRow: { flexDirection: 'row', gap: 12, paddingHorizontal: 24, marginBottom: 20 },
  infoCard: {
    flex: 1, backgroundColor: '#f9f9f9', padding: 16,
    borderRadius: 12, alignItems: 'center', gap: 4,
  },
  infoLabel: { fontSize: 12, color: '#999' },
  infoValue: { fontSize: 14, fontWeight: 'bold', color: '#0a0a0a' },
  section: { paddingHorizontal: 24, marginBottom: 24, gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#0a0a0a' },
  description: { fontSize: 13, lineHeight: 22, color: '#555' },
});