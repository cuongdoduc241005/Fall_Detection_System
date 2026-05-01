// src/components/bento/EMGCard.tsx
import React, { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppStore } from "../../store/useAppStore";

const MAX_POINTS = 60;
const SMOOTHING = 0.2;

export const EMGCard = () => {
  const emgRMS = useAppStore((s) => s.emgRMS);

  const [waveData, setWaveData] = useState<number[]>(Array(MAX_POINTS).fill(0));
  const [smoothValue, setSmoothValue] = useState(0);

  useEffect(() => {
    setSmoothValue((prev) => prev + SMOOTHING * (emgRMS - prev));
  }, [emgRMS]);

  useEffect(() => {
    setWaveData((prev) => [...prev.slice(1), smoothValue]);
  }, [smoothValue]);

  const maxVal = Math.max(...waveData, 100);
  const gaugePercent = (smoothValue / maxVal) * 100;

  const barColor = gaugePercent > 80 ? "#FF3B30" : "#007AFF";

  return (
    <View style={styles.card}>
      {/* 🔥 Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Tín hiệu điện cơ (sEMG)</Text>
        <Pressable onPress={() => console.log("detail")}>
          <Text style={styles.detailBtn}>Chi tiết</Text>
        </Pressable>
      </View>

      {/* 🔥 Chart + Axis */}
      <View style={styles.chartWrapper}>
        {/* Y Axis */}
        <View style={styles.yAxis}>
          <Text style={styles.axisText}>{maxVal.toFixed(0)}</Text>
          <Text style={styles.axisText}>{(maxVal / 2).toFixed(0)}</Text>
          <Text style={styles.axisText}>0</Text>
        </View>

        {/* Waveform */}
        <View style={styles.waveformContainer}>
          {waveData.map((val, index) => {
            const height = (val / maxVal) * 100;
            return (
              <View key={index} style={styles.waveColumn}>
                <View
                  style={[
                    styles.waveBar,
                    {
                      height: `${height}%`,
                      backgroundColor: barColor,
                    },
                  ]}
                />
              </View>
            );
          })}
        </View>
      </View>

      {/* 🔥 X Axis */}
      <View style={styles.xAxis}>
        <Text style={styles.axisText}>0s</Text>
        <Text style={styles.axisText}>1s</Text>
        <Text style={styles.axisText}>2s</Text>
      </View>

      {/* 🔥 Gauge */}
      <View style={styles.gaugeSection}>
        <View style={styles.gaugeTrack}>
          <View
            style={[
              styles.gaugeFill,
              { width: `${gaugePercent}%`, backgroundColor: barColor },
            ]}
          />
        </View>
        <Text style={[styles.gaugeText, { color: barColor }]}>
          {gaugePercent.toFixed(0)}%
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "800",
    color: "#000",
  },

  detailBtn: {
    color: "#007AFF",
    fontWeight: "600",
  },

  chartWrapper: {
    flexDirection: "row",
    marginTop: 10,
    height: 120,
  },

  yAxis: {
    justifyContent: "space-between",
    marginRight: 6,
  },

  waveformContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F8F8F8",
    borderRadius: 10,
    overflow: "hidden",
  },

  waveColumn: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },

  waveBar: {
    width: 2,
    borderRadius: 1,
    minHeight: 2,
  },

  xAxis: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
    paddingHorizontal: 10,
  },

  axisText: {
    fontSize: 10,
    color: "#8E8E93",
  },

  gaugeSection: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  gaugeTrack: {
    flex: 1,
    height: 16,
    backgroundColor: "#E5E5EA",
    borderRadius: 8,
  },

  gaugeFill: {
    height: "100%",
    borderRadius: 8,
  },

  gaugeText: {
    marginLeft: 8,
    fontWeight: "700",
  },
});
