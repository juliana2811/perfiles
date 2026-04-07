import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const perfiles = [
  {
    id: "1",
    nombre: "Juliana Ruiz",
    ciudad: "Pasto",
    programa: "Ingeniería de Sistemas",
    imagen: require("../../assets/images/avatar1.png"),
  },
  {
    id: "2",
    nombre: "Gabriel Ruiz",
    ciudad: "Cali",
    programa: "Ingeniería Civil",
    imagen: require("../../assets/images/avatar2.png"),
  },
  {
    id: "3",
    nombre: "Luis Erazo",
    ciudad: "Bogotá",
    programa: "Administración",
    imagen: require("../../assets/images/avatar3.png"),
  },
];

function TarjetaPerfil({ item, estado, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;

  const animar = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => onPress());
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable style={styles.card} onPress={animar}>
        <View style={styles.avatarContainer}>
          <Image source={item.imagen} style={styles.avatar} />
        </View>

        <Text style={styles.nombre}>{item.nombre}</Text>

        <View style={styles.row}>
          <Ionicons name="location" size={16} color="#ec4899" />
          <Text style={styles.info}> {item.ciudad}</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="school" size={16} color="#ec4899" />
          <Text style={styles.info}> {item.programa}</Text>
        </View>

        <View style={styles.estadoBox}>
          <Text style={styles.estado}>{estado}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function Home() {
  const router = useRouter();
  const [estado, setEstado] = useState("Disponible");

  const cambiarEstado = () => {
    setEstado((prev) =>
      prev === "Disponible" ? "No Disponible" : "Disponible"
    );
  };

  return (
    <LinearGradient
      colors={["#fbcfe8", "#c7d2fe"]}
      style={styles.container}
    >
      <Text style={styles.titulo}>✨ Mis Perfiles</Text>

      <Pressable style={styles.boton} onPress={cambiarEstado}>
        <Text style={styles.botonTexto}>🔄 Cambiar estado</Text>
      </Pressable>

      <FlatList
        data={perfiles}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TarjetaPerfil
            item={item}
            estado={estado}
            onPress={() =>
              router.push({
                pathname: "/detalle",
                params: {
                  nombre: item.nombre,
                  ciudad: item.ciudad,
                  programa: item.programa,
                  estado: estado,
                },
              })
            }
          />
        )}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ec4899",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 25,
    padding: 15,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#ec4899",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },

  avatarContainer: {
    backgroundColor: "#f472b6",
    padding: 10,
    borderRadius: 50,
    marginBottom: 10,
  },

  avatar: {
    width: 70,
    height: 70,
  },

  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1f2937",
  },

  row: {
    flexDirection: "row",
    marginTop: 5,
  },

  info: {
    color: "#6b7280",
  },

  estadoBox: {
    marginTop: 10,
    backgroundColor: "#22c55e",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
  },

  estado: {
    color: "white",
    fontWeight: "bold",
  },

  boton: {
    backgroundColor: "#ec4899",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: "center",
    marginBottom: 15,
  },

  botonTexto: {
    color: "white",
    fontWeight: "bold",
  },
});