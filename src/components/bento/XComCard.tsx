// src/components/bento/XComCard.tsx
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAppStore } from "../../store/useAppStore";

export const XComCard = () => {
  const xcomX = useAppStore((s) => s.xcomX);
  const xcomY = useAppStore((s) => s.xcomY);
  const status = useAppStore((s) => s.status);
  const updateData = useAppStore((s) => s.updateData); // Lấy hàm update để đẩy chiều dài chân lên store

  // ---------------- UI CONFIG LENGTH ----------------
  const [footLength, setFootLength] = useState<number | null>(null);
  const [legLength, setLegLength] = useState<number | null>(null);

  const [inputFoot, setInputFoot] = useState("");
  const [inputLeg, setInputLeg] = useState("");
  const [showModal, setShowModal] = useState(true);

  // ---------------- CORE LOGIC ----------------
  const dx = xcomX;
  const dy = xcomY;

  // BoS theo input người dùng (fallback 15cm)
  const BOS_RADIUS_CM = footLength ? footLength * 0.8 : 15;
  const bosRadiusPx = 120;

  const distance = Math.sqrt(dx * dx + dy * dy);
  const normalized = distance / BOS_RADIUS_CM;

  const translateX = (dx / BOS_RADIUS_CM) * bosRadiusPx;
  const translateY = (dy / BOS_RADIUS_CM) * bosRadiusPx;

  const xcomOffset = Math.max(0, distance - BOS_RADIUS_CM);
  const comVelocity = distance * 0.02;

  let bosStatus = "Đứng 2 chân";
  if (status === "DANGER") {
    bosStatus = "Mất tiếp xúc"; // Thực sự ngã
  } else if (status === "WARNING") {
    bosStatus = "Đang bước / Chới với"; // Lệch nhưng cơ vẫn cứu được
  }

  const config = {
    SAFE: { color: "#34C759", text: "Ổn định" },
    WARNING: { color: "#FF9500", text: "Nguy cơ" },
    DANGER: { color: "#FF3B30", text: "Sắp ngã" },
  };

  const currentStatus = config[status as keyof typeof config] || config.SAFE;

  // ---------------- SAVE CONFIG ----------------
  const saveConfig = () => {
    const f = Number(inputFoot);
    const l = Number(inputLeg);

    if (!isNaN(f) && f > 0) setFootLength(f);
    if (!isNaN(l) && l > 0) {
      setLegLength(l);
      if (updateData) updateData({ legLength: l }); // Đẩy chiều dài chân lên store cho thuật toán XCoM
    }

    setShowModal(false);
  };

  return (
    <View style={styles.card}>
      {/* POPUP nhập thông số cơ thể */}
      <Modal visible={showModal} transparent animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.4)",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <View
            style={{ backgroundColor: "#fff", padding: 20, borderRadius: 16 }}
          >
            <Text style={{ fontSize: 16, fontWeight: "700", marginBottom: 15 }}>
              Thiết lập thông số cơ thể
            </Text>

            <TextInput
              value={inputFoot}
              onChangeText={setInputFoot}
              keyboardType="numeric"
              placeholder="Chiều dài bàn chân (VD: 25 cm)"
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                padding: 10,
                borderRadius: 10,
                marginBottom: 10,
              }}
            />

            <TextInput
              value={inputLeg}
              onChangeText={setInputLeg}
              keyboardType="numeric"
              placeholder="Chiều dài chân (lên thắt lưng, VD: 90 cm)"
              style={{
                borderWidth: 1,
                borderColor: "#ddd",
                padding: 10,
                borderRadius: 10,
                marginBottom: 15,
              }}
            />

            <Pressable
              onPress={saveConfig}
              style={{
                backgroundColor: "#007AFF",
                padding: 12,
                borderRadius: 10,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: "700",
                }}
              >
                Lưu & Bắt đầu
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setShowModal(false)}
              style={{ marginTop: 15 }}
            >
              <Text style={{ textAlign: "center", color: "#999" }}>Bỏ qua</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* HEADER + nút chi tiết */}
      <View style={styles.header}>
        <Text style={styles.title}>Trọng tâm cơ thể (XCoM)</Text>

        <Pressable onPress={() => setShowModal(true)}>
          <Text style={{ color: "#007AFF", fontWeight: "700" }}>Chi tiết</Text>
        </Pressable>
      </View>

      {/* RADAR */}
      <View style={styles.radarSection}>
        <View style={styles.radarContainer}>
          <View style={styles.gridOuter} />
          <View style={styles.gridInner} />
          <View style={styles.axisHorizontal} />
          <View style={styles.axisVertical} />

          <View style={styles.bosCircle}>
            <Text style={styles.bosLabel}>BoS</Text>
          </View>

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

      {/* STATS (giữ nguyên UI gốc) */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Độ lệch XCoM</Text>
          <Text style={styles.statValue}>
            {xcomOffset.toFixed(1)} <Text style={styles.statUnit}>cm</Text>
          </Text>
        </View>

        <View style={styles.statDivider} />

        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Góc nghiêng</Text>
          <Text style={styles.statValue}>
            {(Math.abs(dy) * 0.2).toFixed(1)}°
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
    left: "42%",
    transform: [{ translateX: -20 }],
    color: "#34C759",
    fontWeight: "900",
    fontSize: 14,
    width: 40,
    textAlign: "center",
  },
  xcomDot: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -7, // Kéo lùi lại một nửa chiều cao (14/2)
    marginLeft: -7, // Kéo lùi lại một nửa chiều rộng (14/2)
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
