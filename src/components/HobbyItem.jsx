import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from '@react-navigation/native';

export default function HobbyItem({ title, category, done, onToggle, id }) {
  const navigation = useNavigation();  //
  return (
    <TouchableOpacity
      style={styles.cardItem}
      onPress={() => navigation.navigate('HobbyDetail', { hobbyId: id })}
      activeOpacity={0.7}
    >
      {/* STATUS BULAT */}
      <View
        style={[
          styles.statusCircle,
          { backgroundColor: done ? "#4CAF50" : "#ccc" },
        ]}
      >
        <Text style={styles.checkmark}>{done ? "✓" : ""}</Text>
      </View>

      {/* TEKS JUDUL & KATEGORI */}
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardCategory}>{category}</Text>
      </View>

      {/* LABEL DONE / BELUM */}
      <Text style={[styles.statusLabel, { color: done ? "#4CAF50" : "#999" }]}>
        {done ? "Done" : "Belum"}
      </Text>
    </TouchableOpacity>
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