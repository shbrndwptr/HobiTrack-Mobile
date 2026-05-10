import { Animated } from 'react-native';
import { useRef, useEffect } from 'react';
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from '@react-navigation/native';

export default function HobbyItem({ title, category, done, onToggle, id, index }) {
  const navigation = useNavigation();  //
  // Animated values
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Animasi masuk saat mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 100, // stagger per kartu
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Animasi press
  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };
  return (
    <Animated.View    // ← pembungkus baru
      style={[
        styles.cardItem,   // ← style pindah ke sini
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        },
      ]}>
      <TouchableOpacity
        onPress={() => navigation.navigate('HobbyDetail', { hobbyId: id })}
        onPressIn={handlePressIn}    // ← tambah ini
        onPressOut={handlePressOut}  // ← tambah ini
        activeOpacity={0.7}
        style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        {/* STATUS BULAT — gak berubah */}
        <View style={[styles.statusCircle, { backgroundColor: done ? "#4CAF50" : "#ccc" }]}>
          <Text style={styles.checkmark}>{done ? "✓" : ""}</Text>
        </View>

        {/* TEKS — gak berubah */}
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardCategory}>{category}</Text>
        </View>

        {/* LABEL — gak berubah */}
        <Text style={[styles.statusLabel, { color: done ? "#4CAF50" : "#999" }]}>
          {done ? "Done" : "Belum"}
        </Text>
      </TouchableOpacity>
    </Animated.View>   // ← tutup pembungkus
  );
}

const styles = StyleSheet.create({
  cardItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    elevation: 3,
  },
  statusCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  checkmark: {
    color: "#fff",
    fontWeight: "bold",
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "bold",
  },
  cardCategory: {
    fontSize: 12,
    color: "#999",
  },
  statusLabel: {
    fontWeight: "600",
    fontSize: 13,
  },
});