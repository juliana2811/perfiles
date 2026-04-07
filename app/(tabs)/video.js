import { Video } from "expo-av";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

export default function VideoScreen() {
  return (
    <LinearGradient
      colors={["#fbcfe8", "#c7d2fe"]}
      style={styles.container}
    >
      <Text style={styles.titulo}>🎬 Mi Video</Text>

      <View style={styles.card}>
        <Video
          source={{
            uri: "https://www.w3schools.com/html/mov_bbb.mp4",
          }}
          style={styles.video}
          useNativeControls
          resizeMode="contain"
          isLooping
        />
      </View>

      <Text style={styles.descripcion}>
        ✨ Video de demostración de la aplicación
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ec4899",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },

  video: {
    width: 300,
    height: 200,
    borderRadius: 15,
  },

  descripcion: {
    marginTop: 15,
    color: "#6b7280",
    fontSize: 14,
    textAlign: "center",
  },
});