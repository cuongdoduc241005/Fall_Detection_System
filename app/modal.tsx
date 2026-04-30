import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSensorStore } from "../src/store/use-sensor-store";

export default function EmergencyModal() {
  const router = useRouter();
  const updateSensorData = useSensorStore((state) => state.updateSensorData);

  const handleDismiss = () => {
    // Reset trạng thái an toàn
    updateSensorData({
      status: "SAFE",
      xcomPosition: { x: 0, y: 0 },
      muscleRMS: 80,
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.alertIcon}>🚨</Text>
      <Text style={styles.title}>NGUY CƠ NGÃ!</Text>
      <Text style={styles.subtitle}>
        Hệ thống phát hiện mất thăng bằng và cơ bắp suy yếu.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleDismiss}>
        <Text style={styles.buttonText}>Đã an toàn (Bỏ qua)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FF3B30", // Đỏ cảnh báo Apple Style
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  alertIcon: { fontSize: 80, marginBottom: 20 },
  title: {
    fontSize: 36,
    fontWeight: "900",
    color: "#FFF",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#FFF",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  buttonText: { color: "#FF3B30", fontSize: 18, fontWeight: "bold" },
});
