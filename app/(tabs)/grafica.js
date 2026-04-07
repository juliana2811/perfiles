import { LinearGradient } from "expo-linear-gradient";
import { Dimensions, StyleSheet, Text } from "react-native";
import { BarChart } from "react-native-chart-kit";

export default function Grafica() {
  return (
    <LinearGradient
      colors={["#fbcfe8", "#c7d2fe"]}
      style={styles.container}
    >
      <Text style={styles.titulo}>📊 Estadísticas</Text>

      <BarChart
        data={{
          labels: ["Disponible", "No Disponible"],
          datasets: [
            {
              data: [5, 3],
            },
          ],
        }}
        width={Dimensions.get("window").width - 40}
        height={220}
        chartConfig={{
          backgroundColor: "#ffffff",
          backgroundGradientFrom: "#ffffff",
          backgroundGradientTo: "#ffffff",
          decimalPlaces: 0,

          // 👇 COLOR DE LAS BARRAS (ROSADO)
          color: (opacity = 1) => `rgba(236, 72, 153, ${opacity})`,

          // 👇 COLOR DE TEXTOS
          labelColor: () => "#6b7280",
        }}
        style={{
          borderRadius: 20,
          marginTop: 20,
        }}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ec4899",
  },
});