import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useAppStore } from "../../src/store/use-app-store";

export default function ExploreScreen() {
  const mqttStatus = useAppStore((state) => state.mqttStatus);

  const getStatusColor = () => {
    if (mqttStatus === "CONNECTED") return "#34C759";
    if (mqttStatus === "CONNECTING") return "#FF9500";
    return "#FF3B30";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Quản lý Thiết bị AIoT</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Trạng thái Cloud Broker (MQTT)</Text>
          <View style={styles.statusRow}>
            <View style={[styles.dot, { backgroundColor: getStatusColor() }]} />
            <Text style={styles.statusText}>{mqttStatus}</Text>
          </View>
        </View>

        {/* Chừa sẵn UI cho các Node */}
        <View style={styles.card}>
          <Text style={styles.label}>Node 1: Thắt lưng (Master)</Text>
          <Text style={styles.subText}>Đo XCoM - Đang đồng bộ ZOH</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F2F2F7" },
  container: { padding: 16 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  label: { fontSize: 16, fontWeight: "600", color: "#1C1C1E" },
  subText: { fontSize: 14, color: "#8E8E93", marginTop: 4 },
  statusRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  dot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },
  statusText: { fontSize: 16, fontWeight: "bold", color: "#1C1C1E" },
});
