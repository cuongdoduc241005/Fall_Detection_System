import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface EmgWidgetProps {
  rms: number; // % lực co cơ (0 - 100)
}

export const EmgWidget = ({ rms }: EmgWidgetProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Lực cơ bắp (sEMG)</Text>
      <Text style={styles.value}>{rms.toFixed(1)}%</Text>

      <View style={styles.barBackground}>
        <View
          style={[
            styles.barFill,
            { width: `${Math.min(100, Math.max(0, rms))}%` },
          ]}
        />
      </View>
      <Text style={styles.label}>Bụng chân trong (G. Medialis)</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  title: { fontSize: 16, fontWeight: "600", color: "#1C1C1E" },
  value: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#007AFF",
    marginVertical: 8,
  },
  barBackground: {
    height: 12,
    backgroundColor: "#E5E5EA",
    borderRadius: 6,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: "#007AFF",
    borderRadius: 6,
  },
  label: { fontSize: 12, color: "#8E8E93", marginTop: 12, textAlign: "center" },
});
