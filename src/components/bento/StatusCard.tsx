import { View, Text, StyleSheet } from "react-native";
import { useAppStore } from "../../store/useAppStore";

export const StatusCard = () => {
  const status = useAppStore((s) => s.status);
  const bgColor =
    status === "SAFE"
      ? "#34C759"
      : status === "WARNING"
        ? "#FF9500"
        : "#FF3B30";

  return (
    <View style={[styles.card, { backgroundColor: bgColor, flex: 0.5 }]}>
      <Text style={styles.title}>System Status</Text>
      <Text style={styles.value}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1C1C1E",
    borderRadius: 24,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: { color: "#8E8E93", fontSize: 14, fontWeight: "600", marginBottom: 8 },
  value: { color: "#FFFFFF", fontSize: 24, fontWeight: "bold" },
});
