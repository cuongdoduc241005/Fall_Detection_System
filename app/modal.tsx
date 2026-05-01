import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AlertModal() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.dangerText}>⚠️ NGUY CƠ NGÃ!</Text>
      <Text style={styles.subText}>
        Thuật toán XCoM phát hiện mất thăng bằng.
      </Text>

      <TouchableOpacity style={styles.btn} onPress={() => router.back()}>
        <Text style={styles.btnText}>TÔI ỔN (Tắt báo động)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FF3B30",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  dangerText: {
    color: "white",
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
  },
  subText: { color: "white", fontSize: 16, marginTop: 10, textAlign: "center" },
  btn: {
    backgroundColor: "white",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 100,
    marginTop: 40,
  },
  btnText: { color: "#FF3B30", fontWeight: "bold", fontSize: 16 },
});
