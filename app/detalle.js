import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Detalle() {
  const { nombre, ciudad, programa, estado } = useLocalSearchParams();
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={["#fbcfe8", "#c7d2fe"]}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.card,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Muñequito bonito */}
        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/4140/4140061.png",
            }}
            style={styles.avatar}
          />
        </View>

        <Text style={styles.nombre}>{nombre}</Text>

        <Text style={styles.info}>📍 {ciudad}</Text>
        <Text style={styles.info}>🎓 {programa}</Text>

        <View style={styles.estadoBox}>
          <Text style={styles.estado}>{estado}</Text>
        </View>
      </Animated.View>

      <Pressable style={styles.boton} onPress={() => router.back()}>
        <Text style={styles.botonTexto}>⬅ Volver</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
    width: "100%",
    shadowColor: "#ec4899",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 20,
  },

  avatarContainer: {
    backgroundColor: "#f472b6",
    padding: 10,
    borderRadius: 50,
    marginBottom: 10,
  },

  avatar: {
    width: 80,
    height: 80,
  },

  nombre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 10,
  },

  info: {
    fontSize: 15,
    color: "#6b7280",
    marginBottom: 5,
  },

  estadoBox: {
    marginTop: 10,
    backgroundColor: "#22c55e",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },

  estado: {
    color: "white",
    fontWeight: "bold",
  },

  boton: {
    backgroundColor: "#ec4899",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 20,
  },

  botonTexto: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});