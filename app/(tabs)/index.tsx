import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusCard } from "../src/components/bento/status-card";
import { XComWidget } from "../src/components/bento/xcom-widget";
import { useSensorStore } from "../src/store/use-sensor-store";

export default function OverviewScreen() {
  const theme = useColorScheme() ?? "light";
  const isDark = theme === "dark";
  const { fallRiskScore, fatigueLevel } = useSensorStore();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: isDark ? "#000" : "#F2F2F7" }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* 1. Hero Card */}
        <StatusCard />

        {/* 2. XCoM Visualization */}
        <View style={styles.vizRow}>
          <XComWidget />
        </View>

        {/* 3. Fall Risk & Muscle Status (Row) */}
        <View style={styles.bottomRow}>
          {/* Fall Risk Block */}
          <View
            style={[
              styles.smallCard,
              { backgroundColor: isDark ? "#1C1C1E" : "#FFF" },
            ]}
          >
            <Text style={styles.label}>Nguy cơ ngã</Text>
            <Text
              style={[
                styles.score,
                { color: fallRiskScore > 50 ? "#FF3B30" : "#007AFF" },
              ]}
            >
              {fallRiskScore}%
            </Text>
          </View>

          {/* Muscle Status Block */}
          <View
            style={[
              styles.smallCard,
              { backgroundColor: isDark ? "#1C1C1E" : "#FFF" },
            ]}
          >
            <Text style={styles.label}>Trạng thái cơ</Text>
            <Text
              style={[
                styles.muscleText,
                { color: fatigueLevel === "NORMAL" ? "#34C759" : "#FF9500" },
              ]}
            >
              {fatigueLevel === "NORMAL" ? "Tốt" : "Mỏi"}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  vizRow: { height: 280, marginBottom: 16 },
  bottomRow: { flexDirection: "row", gap: 16 },
  smallCard: {
    flex: 1,
    padding: 20,
    borderRadius: 28,
    justifyContent: "center",
    shadowOpacity: 0.05,
    elevation: 2,
  },
  label: { fontSize: 13, color: "#8E8E93", fontWeight: "600", marginBottom: 4 },
  score: { fontSize: 32, fontWeight: "900" },
  muscleText: { fontSize: 24, fontWeight: "800" },
});
