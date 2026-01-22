import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import * as Location from "expo-location";
import axios from "axios";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function ProducteurModal({ visible, onClose }: Props) {
  // États pour le formulaire
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [siret, setSiret] = useState("");
  const [description, setDescription] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [siteWeb, setSiteWeb] = useState("");
  const [adresse, setAdresse] = useState("");
  const [ville, setVille] = useState("");
  const [codePostal, setCodePostal] = useState("");

  const [position, setPosition] = useState<{ latitude: number | null; longitude: number | null }>({
    latitude: null,
    longitude: null,
  });

  // Récupération de la position quand la modale s'ouvre
  useEffect(() => {
    if (!visible) return;

    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission refusée", "Impossible de récupérer la localisation.");
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      setPosition({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
    })();
  }, [visible]);

  // Envoyer le formulaire au backend
  const handleSend = async () => {
    if (!position.latitude || !position.longitude) {
      Alert.alert("Erreur", "La localisation n'a pas été récupérée.");
      return;
    }

    const formData = {
      prenom,
      nom,
      entreprise,
      siret,
      description,
      telephone,
      email,
      siteWeb,
      adresse,
      ville,
      codePostal,
      latitude: position.latitude,
      longitude: position.longitude,
    };

    try {
      console.log("debut d'entrer de la modale");
      await axios.post("http://localhost:3000/send-producteur-mail", formData);

      Alert.alert("Inscription envoyée", "Le mail d'inscription a été envoyé avec succès !");
      onClose();

      // Réinitialiser les champs
      setPrenom(""); setNom(""); setEntreprise(""); setSiret(""); setDescription("");
      setTelephone(""); setEmail(""); setSiteWeb(""); setAdresse(""); setVille(""); setCodePostal("");
      setPosition({ latitude: null, longitude: null });
    } catch (err) {
      console.error(err);
      Alert.alert("Erreur", "Impossible d'envoyer le mail.");
    }
  };

  return (
    <Modal visible={visible} animationType="slide">
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Inscription Producteur</Text>

        <TextInput placeholder="Prénom" style={styles.input} value={prenom} onChangeText={setPrenom} />
        <TextInput placeholder="Nom" style={styles.input} value={nom} onChangeText={setNom} />
        <TextInput placeholder="Entreprise" style={styles.input} value={entreprise} onChangeText={setEntreprise} />
        <TextInput placeholder="SIRET" style={styles.input} value={siret} onChangeText={setSiret} />
        <TextInput placeholder="Description" style={styles.input} value={description} onChangeText={setDescription} />
        <TextInput placeholder="Téléphone" style={styles.input} value={telephone} onChangeText={setTelephone} />
        <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
        <TextInput placeholder="Site Web" style={styles.input} value={siteWeb} onChangeText={setSiteWeb} />
        <TextInput placeholder="Adresse" style={styles.input} value={adresse} onChangeText={setAdresse} />
        <TextInput placeholder="Ville" style={styles.input} value={ville} onChangeText={setVille} />
        <TextInput placeholder="Code Postal" style={styles.input} value={codePostal} onChangeText={setCodePostal} />

        <Text style={styles.positionText}>
          Latitude : {position.latitude ?? "en attente..."}
        </Text>
        <Text style={styles.positionText}>
          Longitude : {position.longitude ?? "en attente..."}
        </Text>

        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
          <Text style={styles.sendText}>Envoyer la demande</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
          <Text style={styles.cancelText}>Annuler</Text>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    borderRadius: 8,
  },
  positionText: {
    marginBottom: 8,
    fontStyle: "italic",
  },
  sendBtn: {
    backgroundColor: "#166534",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  sendText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  cancelBtn: {
    backgroundColor: "#ccc",
    padding: 12,
    borderRadius: 8,
  },
  cancelText: {
    textAlign: "center",
    fontWeight: "bold",
  },
});
