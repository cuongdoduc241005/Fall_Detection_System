// src/components/bento/XComCard.tsx
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppStore } from "../../store/useAppStore";

export const XComCard = () => {
  const xcomX = useAppStore((s) => s.xcomX);
  const xcomY = useAppStore((s) => s.xcomY);
  const status = useAppStore((s) => s.status); // Lấy trạng thái hiện tại từ thuật toán

  // --------------------------------------------------------
  // 🔥 ĐỒNG BỘ TOÁN HỌC VỚI MOCKDATA (Gait Waveform)
  // --------------------------------------------------------
  const dx = xcomX - 50; // Trích xuất lại giá trị tương đương imu_ax * 10
  const dy = xcomY - 50;

  // 1. Chuyển đổi tọa độ ra Pixel (Hệ số x10)
  // Ví dụ: Kịch bản "FALLING" imu_ax = 1.5 -> dx = 15 -> translateX = 150px
  const translateX = dx * 10;
  const translateY = dy * 10;
  const distancePx = Math.sqrt(
    translateX * translateX + translateY * translateY,
  );

  // 2. Tính độ lệch XCoM (cm)
  // Vòng BoS trên UI có bán kính 120px, giả định bằng 15cm thực tế
  const bosRadiusPx = 120;
  const xcomOffset = Math.max(0, distancePx - bosRadiusPx) * (15 / bosRadiusPx);

  // 3. Tính Vận tốc COM (m/s)
  // Vận tốc tỷ lệ thuận với gia tốc dời tâm. Hệ số 0.05 để map ra khoảng 0.5 - 1.2 m/s
  const comVelocity = Math.sqrt(dx * dx + dy * dy) * 0.05;

  // 4. Xác định Trạng thái BoS (Đứng, Bước, Mất tiếp xúc)
  let bosStatus = "Đứng 2 chân";
  if (status === "DANGER" || distancePx > bosRadiusPx) {
    bosStatus = "Mất tiếp xúc";
  } else if (status === "WARNING" || comVelocity > 0.2) {
    bosStatus = "Đang bước";
  }

  // Ánh xạ trạng thái UI
  const config = {
    SAFE: { color: "#34C759", text: "Ổn định" },
    WARNING: { color: "#FF9500", text: "Nguy cơ" },
    DANGER: { color: "#FF3B30", text: "Sắp ngã" },
  };
  const currentStatus = config[status as keyof typeof config] || config.SAFE;

  return (
    <View style={styles.card}>
      {/* 1. Tiêu đề và Trạng thái (Balance State) */}
      <View style={styles.header}>
        <Text style={styles.title}>Trọng tâm cơ thể (XCoM)</Text>
        <View
          style={[styles.statusBadge, { backgroundColor: currentStatus.color }]}
        >
          <Text style={styles.statusText}>{currentStatus.text}</Text>
        </View>
      </View>

      {/* 2. Radar XCoM (Chiếm diện tích chính) */}
      <View style={styles.radarSection}>
        <View style={styles.radarContainer}>
          {/* Lưới Radar */}
          <View style={styles.gridOuter} />
          <View style={styles.gridInner} />
          <View style={styles.axisHorizontal} />
          <View style={styles.axisVertical} />

          {/* Mặt chân đế (BoS) - Bán kính 120px */}
          <View style={styles.bosCircle}>
            <Text style={styles.bosLabel}>BoS</Text>
          </View>

          {/* Chấm đỏ XCoM */}
          <View
            style={[
              styles.xcomDot,
              { transform: [{ translateX }, { translateY }] },
            ]}
          >
            <Text style={styles.xcomLabel}>XCoM</Text>
          </View>
        </View>
      </View>

      {/* 3. Bảng thông số CỐT LÕI */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Độ lệch XCoM</Text>
          <Text style={styles.statValue}>
            {xcomOffset.toFixed(1)} <Text style={styles.statUnit}>cm</Text>
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Trạng thái BoS</Text>
          <Text
            style={[
              styles.statValue,
              { fontSize: 13, marginTop: 4, textAlign: "center" },
            ]}
          >
            {bosStatus}
          </Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Vận tốc COM</Text>
          <Text style={styles.statValue}>
            {comVelocity.toFixed(2)} <Text style={styles.statUnit}>m/s</Text>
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
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  title: { color: "#000", fontSize: 18, fontWeight: "800" },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  radarSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
  },
  radarContainer: {
    width: 300,
    height: 300,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 999,
  },
  gridOuter: {
    position: "absolute",
    width: 240, // Lưới ngoài = BoS (đường kính 240)
    height: 240,
    borderRadius: 120,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  gridInner: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  axisHorizontal: {
    position: "absolute",
    width: 240,
    height: 1,
    backgroundColor: "#E5E5EA",
  },
  axisVertical: {
    position: "absolute",
    width: 1,
    height: 240,
    backgroundColor: "#E5E5EA",
  },
  bosCircle: {
    position: "absolute",
    width: 240, // Đường kính 240px (Bán kính 120px)
    height: 240,
    borderRadius: 999,
    backgroundColor: "rgba(52, 199, 89, 0.15)",
    borderWidth: 2,
    borderColor: "#34C759",
    paddingTop: 10,
  },
  bosLabel: {
    position: "absolute",
    top: -25,
    left: "50%",
    transform: [{ translateX: -20 }],
    color: "#34C759",
    fontWeight: "900",
    fontSize: 14,
    width: 40,
    textAlign: "center",
  },
  xcomDot: {
    position: "absolute",
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#FF3B30",
    shadowColor: "#FF3B30",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 5,
  },
  xcomLabel: {
    position: "absolute",
    top: -18,
    left: -12,
    color: "#FF3B30",
    fontSize: 12,
    width: 40,
    fontWeight: "bold",
  },

  statsContainer: {
    flexDirection: "row",
    backgroundColor: "#F2F2F7",
    borderRadius: 16,
    padding: 12,
    justifyContent: "space-between",
    alignItems: "center",
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#D1D1D6",
  },
  statLabel: {
    color: "#8E8E93",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  statValue: {
    color: "#000",
    fontSize: 18,
    fontWeight: "800",
  },
  statUnit: {
    fontSize: 12,
    color: "#8E8E93",
  },
});
