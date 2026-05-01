import { StyleSheet, Text, View } from "react-native";
import { useAppStore } from "../../store/useAppStore";

export const EMGCard = () => {
  const emgRMS = useAppStore((s) => s.emgRMS);
  return (
    <View style={[styles.card, { flex: 1 }]}>
      <Text style={styles.title}>Muscle (sEMG)</Text>
      <Text style={styles.value}>{emgRMS.toFixed(0)} mV</Text>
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
