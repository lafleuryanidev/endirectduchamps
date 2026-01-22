import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  StyleSheet,
  Dimensions,
} from "react-native";

import ProducteurModal from "../components/ProducteurModal";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

const listings = [
  {
    id: "1",
    title: "Panier de légumes",
    price: "45 €",
    seller: "Pierre Hinard",
    location: "Saint-Aubin-des-Châteaux (44)",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e",
  },
  {
    id: "2",
    title: "Barquettes de fraises",
    price: "6 € / 500 g",
    seller: "Flamin Richard",
    location: "Cisson (44)",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
  },
  {
    id: "3",
    title: "Viande de bœuf",
    price: "80 € / 5 kg",
    seller: "Fermer Marchand",
    location: "Cisson (44)",
    image: "https://images.unsplash.com/photo-1603048297224-63d1c8f31c47",
  },
];

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>🌱 EnDirectDuChamp</Text>
          <TouchableOpacity
            style={styles.publishBtn}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.publishText}>+ Publier</Text>
          </TouchableOpacity>
        </View>

        {/* Hero */}
        <View style={styles.heroContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1524594154908-edd15c1e35f1",
            }}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>
              L’agriculture locale directement du producteur au consommateur
            </Text>
            <View style={styles.searchRow}>
              <TextInput
                placeholder="Que recherchez-vous ?"
                style={styles.input}
              />
              <TouchableOpacity style={styles.searchBtn}>
                <Text style={{ color: "white" }}>Rechercher</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <Text>🚜 Du champ à l’assiette</Text>
          <Text>🤝 Soutenir nos agriculteurs locaux</Text>
        </View>

        {/* Listings */}
        <Text style={styles.sectionTitle}>Les dernières annonces</Text>
        <FlatList
          data={listings}
          horizontal={!isTablet}
          numColumns={isTablet ? 3 : 1}
          key={isTablet ? "h" : "v"}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardPrice}>{item.price}</Text>
                <Text style={styles.cardSeller}>{item.seller}</Text>
                <Text style={styles.cardLocation}>{item.location}</Text>
              </View>
            </View>
          )}
        />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <Text>Accueil</Text>
        <Text>Recherche</Text>
        <Text>Publier</Text>
        <Text>Messages</Text>
        <Text>Profil</Text>
      </View>

      {/* Modale Producteur */}
      <ProducteurModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f2ee",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "white",
  },
  logo: {
    fontSize: 18,
    fontWeight: "bold",
  },
  publishBtn: {
    backgroundColor: "#facc15",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  publishText: {
    fontWeight: "600",
  },
  heroContainer: {
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: 260,
  },
  heroOverlay: {
    position: "absolute",
    top: 40,
    left: 20,
    right: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 16,
    borderRadius: 12,
  },
  heroTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  searchRow: {
    flexDirection: "row",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginRight: 8,
  },
  searchBtn: {
    backgroundColor: "#166534",
    paddingHorizontal: 14,
    justifyContent: "center",
    borderRadius: 8,
  },
  features: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
    backgroundColor: "#eee",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    margin: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    margin: 10,
    overflow: "hidden",
    width: isTablet ? width / 3 - 24 : width - 40,
    alignSelf: "center",
  },
  cardImage: {
    height: 140,
    width: "100%",
  },
  cardContent: {
    padding: 10,
  },
  cardTitle: {
    fontWeight: "600",
  },
  cardPrice: {
    color: "#166534",
    fontWeight: "bold",
  },
  cardSeller: {
    fontSize: 12,
  },
  cardLocation: {
    fontSize: 11,
    color: "gray",
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "white",
  },
});
