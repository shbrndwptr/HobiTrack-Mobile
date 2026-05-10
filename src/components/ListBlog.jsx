import React, { useState } from "react";
import HobbyItem from "./HobbyItem";
import { ScrollView, View, StyleSheet, Text, ImageBackground } from "react-native";
import { colors } from "../../assets/theme";
import { Bookmark } from "lucide-react-native";

export default function ListBlog({ styles, activeCategory }) {
   const [hobbies, setHobbies] = useState([
    { id: 1, title: "Membaca Buku",  category: "Pendidikan", done: true  },
    { id: 2, title: "Berenang",      category: "Olahraga",   done: false },
    { id: 3, title: "Memotret Alam", category: "Fotografi",  done: true  },
    { id: 4, title: "Menjahit Baju", category: "Fashion",    done: false },
    { id: 5, title: "Memasak",       category: "Makanan",    done: true  },
    { id: 6, title: "Lari Pagi",     category: "Olahraga",   done: false },
  ]);

  const handleToggle = (id) => {
    setHobbies(prev =>
      prev.map(item =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const filteredHobbies =
    activeCategory === "Semua"
      ? hobbies
      : hobbies.filter((item) => item.category === activeCategory);

  return (
    <ScrollView>
      <View style={styles.listBlog}>

        {/* 🔥 HORIZONTAL (FITUR APP) */}
        <ScrollView
          showsHorizontalScrollIndicator={false}
          horizontal
          contentContainerStyle={{ gap: 15 }}
        >
          <View style={{ ...itemHorizontal.cardItem, marginLeft: 24 }}>
            <ImageBackground
              style={itemHorizontal.cardImage}
              imageStyle={{ borderRadius: 15 }}
              source={{ uri: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438" }}
            >
              <View style={itemHorizontal.cardContent}>
                <View>
                  <Text style={itemHorizontal.cardTitle}>Track Hobimu</Text>
                  <Text style={itemHorizontal.cardText}>Pantau progres harian 🔥</Text>
                </View>
                <Bookmark color="#fff" size={20} />
              </View>
            </ImageBackground>
          </View>

          <View style={itemHorizontal.cardItem}>
            <ImageBackground
              style={itemHorizontal.cardImage}
              imageStyle={{ borderRadius: 15 }}
              source={{ uri: "https://images.unsplash.com/photo-1506126613408-eca07ce68773" }}
            >
              <View style={itemHorizontal.cardContent}>
                <View>
                  <Text style={itemHorizontal.cardTitle}>Konsisten Setiap Hari</Text>
                  <Text style={itemHorizontal.cardText}>Bangun kebiasaan baik</Text>
                </View>
                <Bookmark color="#fff" size={20} />
              </View>
            </ImageBackground>
          </View>
        </ScrollView>

        {/*  HABIT TRACKER LIST */}
        <View style={itemVertical.listCard}>
          {filteredHobbies.map((item, index) => (
            <HobbyItem
            key={item.id}
            id={item.id}
            index={index}
            title={item.title}
            category={item.category}
            done={item.done}
            onToggle={() => handleToggle(item.id)}
            />
            ))}
        </View>

      </View>
    </ScrollView>
  );
}

const itemHorizontal = StyleSheet.create({
  cardItem: {
    width: 250,
  },
  cardImage: {
    height: 140,
    justifyContent: "flex-end",
  },
  cardContent: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  cardText: {
    color: "#fff",
    fontSize: 12,
  },
});

const itemVertical = StyleSheet.create({
  listCard: {
    padding: 24,
    gap: 15,
  },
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
  cardTitle: {
    fontSize: 14,
    fontWeight: "bold",
  },
  cardCategory: {
    fontSize: 12,
    color: "#999",
  },
});