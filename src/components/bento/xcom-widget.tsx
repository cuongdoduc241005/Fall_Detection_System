import React from "react";
import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { useSensorStore } from "../../store/use-sensor-store";

export const XComWidget = () => {
  const theme = useColorScheme() ?? "light";
  const isDark = theme === "dark";
  const { bosRadius, xcomPosition, comVelocity } = useSensorStore();

  const posX = xcomPosition?.x ?? 0;
  const posY = xcomPosition?.y ?? 0;
  const radius = bosRadius ?? 80;

  return (
    <View
      style={[styles.card, { backgroundColor: isDark ? "#1C1C1E" : "#FFF" }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: isDark ? "#FFF" : "#000" }]}>
          XCoM vs BoS
        </Text>
        <Text style={styles.velocityText}>{comVelocity.toFixed(2)} m/s</Text>
      </View>

      <View style={styles.container}>
        <View
          style={[
            styles.bosCircle,
            { width: radius * 2, height: radius * 2, borderRadius: radius },
          ]}
        >
          <View style={styles.axisX} />
          <View style={styles.axisY} />
          <View
            style={[
              styles.dot,
              {
                transform: [
                  { translateX: Number(posX) },
                  { translateY: Number(posY) },
                ],
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 28,
    flex: 1,
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  header: { flexDirection: "row", justifyContent: "space-between" },
  title: { fontSize: 18, fontWeight: "700" },
  velocityText: { color: "#007AFF", fontWeight: "bold" },
  container: {
    alignItems: "center",
    justifyContent: "center",
    height: 200,
    marginTop: 10,
  },
  bosCircle: {
    borderWidth: 2,
    borderColor: "#34C759",
    backgroundColor: "rgba(52, 199, 89, 0.05)",
    alignItems: "center",
    justifyContent: "center",
  },
  axisX: {
    position: "absolute",
    width: "100%",
    height: 1,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  axisY: {
    position: "absolute",
    height: "100%",
    width: 1,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#007AFF",
    position: "absolute",
  },
});
