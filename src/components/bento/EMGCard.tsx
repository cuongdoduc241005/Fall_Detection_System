import React, { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Line, Polyline } from "react-native-svg";
import { useAppStore } from "../../store/useAppStore";

const MAX_POINTS = 30; // Downsample để biểu đồ thoáng và dễ đọc
const SMOOTHING = 0.2;

// Component hiển thị dòng dữ liệu trong Modal
const DataRow = ({
  label,
  value,
  highlight = false,
  highlightColor = "#FF3B30",
}: any) => (
  <View style={styles.dataRow}>
    <Text style={styles.dataLabel}>{label}</Text>
    <Text
      style={[
        styles.dataValue,
        highlight && { color: highlightColor, fontWeight: "700" },
      ]}
    >
      {value}
    </Text>
  </View>
);

// Component vẽ biểu đồ đường (Line Chart) xu hướng trong Modal Chi tiết
const Sparkline = ({
  data,
  color,
  maxVal,
}: {
  data: number[];
  color: string;
  maxVal: number;
}) => {
  const points = data
    .map((val, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - (val / (maxVal || 1)) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <View style={styles.sparklineContainer}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <Polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
};

export const EMGCard = () => {
  const emgRMS = useAppStore((s) => s.emgRMS);

  // Lịch sử dữ liệu cho biểu đồ
  const [historyRMS, setHistoryRMS] = useState<number[]>(
    Array(MAX_POINTS).fill(0),
  );
  const [historyMDF, setHistoryMDF] = useState<number[]>(
    Array(MAX_POINTS).fill(120),
  );

  const [smoothValue, setSmoothValue] = useState(0);
  const [mdf, setMdf] = useState(120);
  const [stability, setStability] = useState(100);
  const [showModal, setShowModal] = useState(false);

  // Trạng thái đóng/mở Accordion trong Modal
  const [isSection1Open, setIsSection1Open] = useState(true);
  const [isSection2Open, setIsSection2Open] = useState(true);
  const [isSection3Open, setIsSection3Open] = useState(false);

  useEffect(() => {
    const targetMDF = Math.max(20, 120 - emgRMS * 0.5);

    setSmoothValue((prev) => prev + SMOOTHING * (emgRMS - prev));
    setMdf((prev) => prev + SMOOTHING * (targetMDF - prev));

    const noiseLevel = Math.abs(emgRMS - smoothValue);
    const instStability = Math.max(0, 100 - noiseLevel * 1.5);
    setStability((prev) => prev + 0.1 * (instStability - prev));

    setHistoryRMS((prev) => [...prev.slice(1), emgRMS]);
    setHistoryMDF((prev) => [...prev.slice(1), targetMDF]);
  }, [emgRMS]);

  const maxRMS = Math.max(...historyRMS, 100);
  const maxMDF = 150;

  // Logic dóng hàng: Bám theo giá trị emgRMS mới nhất (cột cuối cùng)
  const currentLevelPercent = (emgRMS / maxRMS) * 100;
  const clampedLinePercent = Math.min(100, Math.max(0, currentLevelPercent));
  const labelBottomPercent = Math.max(10, Math.min(90, currentLevelPercent));

  // PHÂN LOẠI TRẠNG THÁI (INSIGHTS)
  let fatigueText = "Thấp";
  let fatigueColor = "#34C759";
  if (mdf < 80) {
    fatigueText = "Cao";
    fatigueColor = "#FF3B30";
  } else if (mdf <= 100) {
    fatigueText = "Trung bình";
    fatigueColor = "#FF9500";
  }

  let barColor = "#007AFF";
  if (currentLevelPercent > 60) {
    barColor = "#FF3B30";
  } else if (currentLevelPercent > 30) {
    barColor = "#FF9500";
  }

  let muscleState = "Bình thường";
  let stateColor = "#007AFF";
  if (stability < 60) {
    muscleState = "Co giật";
    stateColor = "#FF3B30";
  } else if (fatigueText === "Cao") {
    muscleState = "Đuối sức";
    stateColor = "#FF3B30";
  } else if (fatigueText === "Trung bình" && currentLevelPercent > 40) {
    muscleState = "Gồng bù trừ";
    stateColor = "#FF9500";
  } else if (currentLevelPercent < 10) {
    muscleState = "Thư giãn";
    stateColor = "#636366";
  }

  const trendRMS =
    emgRMS - smoothValue > 2 ? "↑" : emgRMS - smoothValue < -2 ? "↓" : "→";
  let trendText =
    trendRMS === "↑" ? "Tăng" : trendRMS === "↓" ? "Giảm" : "Ổn định";
  let trendColor =
    trendRMS === "↑" ? "#FF9500" : trendRMS === "↓" ? "#007AFF" : "#34C759";

  return (
    <View style={styles.card}>
      {/* MODAL CHI TIẾT */}
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Phân tích Cơ sinh học</Text>
              <Pressable
                onPress={() => setShowModal(false)}
                style={styles.closeBtn}
              >
                <Text style={styles.closeBtnText}>Đóng</Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View
                style={[
                  styles.statusBanner,
                  {
                    backgroundColor: stateColor + "15",
                    borderColor: stateColor,
                  },
                ]}
              >
                <Text style={[styles.statusBannerLabel, { color: stateColor }]}>
                  Trạng thái cơ
                </Text>
                <Text style={[styles.statusBannerValue, { color: stateColor }]}>
                  {muscleState}
                </Text>
              </View>

              <View style={styles.sectionBox}>
                <Pressable
                  style={styles.accordionHeader}
                  onPress={() => setIsSection1Open(!isSection1Open)}
                >
                  <Text style={styles.sectionTitle}>
                    1. Đánh giá Mỏi & Kiểm soát
                  </Text>
                  <Text style={styles.arrowIcon}>
                    {isSection1Open ? "▼" : "▶"}
                  </Text>
                </Pressable>
                {isSection1Open && (
                  <View style={{ paddingTop: 8 }}>
                    <DataRow
                      label="Độ mỏi cơ (Fatigue)"
                      value={fatigueText}
                      highlight={fatigueText !== "Thấp"}
                      highlightColor={fatigueColor}
                    />
                    <DataRow
                      label="Khả năng kiểm soát"
                      value={`${stability.toFixed(0)}% (${stability < 85 ? "Kém" : "Ổn định"})`}
                      highlight={stability < 85}
                      highlightColor="#FF9500"
                    />
                  </View>
                )}
              </View>

              <View style={styles.sectionBox}>
                <Pressable
                  style={styles.accordionHeader}
                  onPress={() => setIsSection2Open(!isSection2Open)}
                >
                  <Text style={styles.sectionTitle}>
                    2. Hoạt động điện (RMS)
                  </Text>
                  <Text style={styles.arrowIcon}>
                    {isSection2Open ? "▼" : "▶"}
                  </Text>
                </Pressable>
                {isSection2Open && (
                  <View style={{ paddingTop: 8 }}>
                    <Sparkline
                      data={historyRMS}
                      color="#007AFF"
                      maxVal={maxRMS}
                    />
                    <DataRow
                      label="Biên độ thực tế"
                      value={`${emgRMS.toFixed(1)} µV`}
                    />
                    <DataRow
                      label="Mức kích hoạt (%MVC)"
                      value={`${((smoothValue / maxRMS) * 100).toFixed(0)}%`}
                      highlight={(smoothValue / maxRMS) * 100 > 40}
                      highlightColor="#FF3B30"
                    />
                  </View>
                )}
              </View>

              <View style={[styles.sectionBox, { marginBottom: 40 }]}>
                <Pressable
                  style={styles.accordionHeader}
                  onPress={() => setIsSection3Open(!isSection3Open)}
                >
                  <Text style={styles.sectionTitle}>3. Tần số (MDF)</Text>
                  <Text style={styles.arrowIcon}>
                    {isSection3Open ? "▼" : "▶"}
                  </Text>
                </Pressable>
                {isSection3Open && (
                  <View style={{ paddingTop: 8 }}>
                    <Sparkline
                      data={historyMDF}
                      color="#FF9500"
                      maxVal={maxMDF}
                    />
                    <DataRow
                      label="Tần số trung bình"
                      value={`${mdf.toFixed(0)} Hz`}
                    />
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* MÀN HÌNH CHÍNH */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <Text style={styles.title}>Lực cơ bắp</Text>
          <View style={[styles.badge, { backgroundColor: stateColor + "15" }]}>
            <Text
              style={{
                color: stateColor,
                fontWeight: "800",
                fontSize: 10,
                textTransform: "uppercase",
              }}
            >
              {muscleState}
            </Text>
          </View>
        </View>
        <Pressable onPress={() => setShowModal(true)}>
          <Text style={styles.detailBtn}>Chi tiết</Text>
        </Pressable>
      </View>

      <View style={styles.chartWrapper}>
        <View style={styles.yAxis}>
          <Text style={styles.axisText}>{maxRMS.toFixed(0)}</Text>
          <View
            style={[
              styles.movingLabelBox,
              { bottom: `${labelBottomPercent}%` },
            ]}
          >
            <Text style={[styles.movingLabelText, { color: barColor }]}>
              {emgRMS.toFixed(0)}
            </Text>
          </View>
          <Text style={styles.axisText}>0</Text>
        </View>

        <View style={styles.waveformContainer}>
          <View style={styles.baseline} />
          {/* Đường dóng ngang nằm dưới cột (zIndex: 0) */}
          <View
            style={[
              styles.dynamicMidline,
              { bottom: `${clampedLinePercent}%` },
            ]}
          >
            <Svg width="100%" height="2">
              <Line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke={barColor}
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
            </Svg>
          </View>

          {historyRMS.map((val, index) => {
            const h = (val / maxRMS) * 100;
            const c = h > 60 ? "#FF3B30" : h > 30 ? "#FF9500" : "#007AFF";
            return (
              <View key={index} style={styles.waveColumn}>
                <View
                  style={[
                    styles.waveBar,
                    {
                      height: `${h}%`,
                      backgroundColor: c,
                      opacity: index === MAX_POINTS - 1 ? 1 : 0.7,
                    },
                  ]}
                />
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Mức độ mỏi</Text>
          <Text style={[styles.statValue, { color: fatigueColor }]}>
            {fatigueText}
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Kích hoạt</Text>
          <Text style={[styles.statValue, { color: barColor }]}>
            {((smoothValue / maxRMS) * 100).toFixed(0)}%
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Xu hướng</Text>
          <Text style={[styles.statValue, { color: trendColor }]}>
            {trendText}
          </Text>
        </View>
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
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: { fontSize: 18, fontWeight: "800", color: "#1C1C1E" },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  detailBtn: { color: "#007AFF", fontWeight: "700", fontSize: 14 },
  chartWrapper: { flexDirection: "row", marginTop: 20, height: 120 },
  yAxis: {
    justifyContent: "space-between",
    marginRight: 8,
    paddingVertical: 2,
    position: "relative",
    width: 25,
  },
  axisText: { fontSize: 10, color: "#636366", fontWeight: "700" },
  movingLabelBox: {
    position: "absolute",
    right: 0,
    transform: [{ translateY: 7 }],
  },
  movingLabelText: { fontSize: 11, fontWeight: "900" },
  dynamicMidline: {
    position: "absolute",
    width: "100%",
    left: 0,
    height: 2,
    zIndex: 0,
  },
  waveformContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    overflow: "hidden",
    paddingHorizontal: 4,
    position: "relative",
  },
  baseline: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 1,
    backgroundColor: "#D1D1D6",
  },
  waveColumn: { flex: 1, justifyContent: "flex-end", alignItems: "center" },
  waveBar: { width: 4, borderRadius: 2, minHeight: 4, zIndex: 1 },
  sparklineContainer: {
    width: "100%",
    height: 60,
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#F2F2F7",
    borderRadius: 16,
    padding: 12,
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  statBox: { flex: 1, alignItems: "center" },
  statDivider: { width: 1, height: 30, backgroundColor: "#D1D1D6" },
  statLabel: {
    color: "#48484A",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  statValue: { fontSize: 14, fontWeight: "800", textAlign: "center" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalBox: {
    backgroundColor: "#F2F2F7",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    height: "85%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: { fontSize: 20, fontWeight: "800", color: "#1C1C1E" },
  closeBtn: {
    padding: 8,
    backgroundColor: "#E5E5EA",
    borderRadius: 20,
    paddingHorizontal: 16,
  },
  closeBtnText: { color: "#007AFF", fontWeight: "700" },
  statusBanner: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    alignItems: "center",
  },
  statusBannerLabel: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 4,
    opacity: 0.8,
  },
  statusBannerValue: { fontSize: 22, fontWeight: "900", letterSpacing: 0.5 },
  sectionBox: {
    backgroundColor: "white",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    marginBottom: 16,
  },
  accordionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 8,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#1C1C1E" },
  arrowIcon: { fontSize: 14, color: "#636366" },
  dataRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  dataLabel: { fontSize: 14, color: "#48484A", fontWeight: "500" },
  dataValue: { fontSize: 14, color: "#1C1C1E", fontWeight: "600" },
});
