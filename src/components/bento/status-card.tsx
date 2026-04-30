import React from "react";
import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { useSensorStore } from "../../store/use-sensor-store";

export const StatusCard = () => {
  const theme = useColorScheme() ?? "light";
  const status = useSensorStore((state) => state.status);

  const getStatusConfig = () => {
    switch (status) {
      case "SAFE":
        return { color: "#34C759", label: "AN TOÀN", sub: "Hệ thống ổn định" };
      case "WARNING":
        return { color: "#FF9500", label: "MẤT ỔN ĐỊNH", sub: "Chú ý bước đi" };
      case "DANGER":
        return {
          color: "#FF3B30",
          label: "NGUY CƠ NGÃ",
          sub: "Dừng lại ngay!",
        };
      default:
        return { color: "#8E8E93", label: "--", sub: "Đang kết nối" };
    }
  };

  const config = getStatusConfig();

  return (
    <View style={[styles.card, { backgroundColor: config.color }]}>
      <Text style={styles.title}>{config.label}</Text>
      <Text style={styles.subtitle}>{config.sub}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 30,
    borderRadius: 28,
    alignItems: "center",
    marginBottom: 16,
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  title: { fontSize: 36, fontWeight: "900", color: "#FFF" },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    marginTop: 8,
    fontWeight: "600",
  },
});
