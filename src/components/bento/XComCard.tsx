import React, { useEffect, useState } from "react";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAppStore } from "../../store/useAppStore";

const getMovementState = (scenario: string, velocity: number) => {
  if (scenario === "FALLING") return "Sắp ngã / Trượt chân";
  if (scenario === "UNSTABLE") return "Lảo đảo";
  if (scenario === "FATIGUE") return "Đi chậm / Mỏi";
  if (velocity < 0.02) return "Đứng yên";
  return "Đi bộ";
};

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

export const XComCard = () => {
  const xcomX = useAppStore((s) => s.xcomX);
  const xcomY = useAppStore((s) => s.xcomY);

  const status = useAppStore((s) => s.status);

  const imuAx = useAppStore((s) => s.imuAx);
  const imuAy = useAppStore((s) => s.imuAy);
  const imuAz = useAppStore((s) => s.imuAz);
  const scenario = useAppStore((s) => s.scenario);

  const updateData = useAppStore((s) => s.updateData);

  const storeFoot = useAppStore((s) => s.footLength);
  const storeLeg = useAppStore((s) => s.legLength);

  const isMissingConfig = !storeFoot || !storeLeg;

  const [inputFoot, setInputFoot] = useState(
    storeFoot ? storeFoot.toString() : "",
  );
  const [inputLeg, setInputLeg] = useState(storeLeg ? storeLeg.toString() : "");
  const [showModal, setShowModal] = useState(false);

  const [isSection1Open, setIsSection1Open] = useState(false);
  const [isSection2Open, setIsSection2Open] = useState(true);

  const comVelocityRaw = useAppStore((s) => s.velocity) || 0;
  const bodyTiltRaw = useAppStore((s) => s.tilt) || 0;

  const [comVelocity, setComVelocity] = useState(0);
  const [bodyTilt, setBodyTilt] = useState(0);
  const [dz, setDz] = useState(0);
  const [cadence, setCadence] = useState(0);
  const phaseRef = React.useRef(0);

  useEffect(() => {
    setComVelocity((prev) => {
      const next = prev + (comVelocityRaw - prev) * 0.15;
      setCadence((prevC) => {
        const targetC = next > 0.05 ? next * 85 + (Math.random() * 2 - 1) : 0;
        return prevC + (targetC - prevC) * 0.15;
      });
      phaseRef.current += next * 0.4;
      setDz((prevZ) => {
        if (next > 0.05)
          return Math.abs(Math.sin(phaseRef.current)) * 2.5 * Math.min(1, next);
        return prevZ * 0.8;
      });
      return next;
    });

    setBodyTilt((prev) => prev + (bodyTiltRaw - prev) * 0.15);
  }, [comVelocityRaw, bodyTiltRaw]);

  // ---------------- CORE LOGIC ----------------
  const dx = xcomX || 0;
  const dy = xcomY || 0;

  const BOS_RADIUS_CM = storeFoot ? storeFoot * 0.8 : 15;
  const bosRadiusPx = 120;
  const distance = Math.sqrt(dx * dx + dy * dy);

  // Clamp UI
  const maxDistance = BOS_RADIUS_CM * 1.5;
  const clampedDx = distance > maxDistance ? dx * (maxDistance / distance) : dx;
  const clampedDy = distance > maxDistance ? dy * (maxDistance / distance) : dy;

  const translateX = (clampedDx / BOS_RADIUS_CM) * bosRadiusPx;
  const translateY = (clampedDy / BOS_RADIUS_CM) * bosRadiusPx;

  const xcomOffset = Math.max(0, distance - BOS_RADIUS_CM);
  const xcomTilt = Math.atan2(distance, storeLeg || 90) * (180 / Math.PI);

  const movementState = getMovementState(scenario, comVelocity);

  const config = {
    SAFE: { color: "#34C759", text: "Ổn định", bg: "#EAF9ED" },
    WARNING: {
      color: "#FF9500",
      text: "Nguy cơ mất thăng bằng",
      bg: "#FFF4E5",
    },
    DANGER: { color: "#FF3B30", text: "Sắp ngã", bg: "#FFECEB" },
  };

  const currentStatus = config[status as keyof typeof config] || config.SAFE;

  // Lưu Config khi Thiết lập ban đầu
  const saveInitialConfig = () => {
    const f = parseFloat(inputFoot);
    const l = parseFloat(inputLeg);
    if (f > 0 && l > 0) {
      updateData({ footLength: f, legLength: l });
    } else {
      Alert.alert("Cảnh báo", "Vui lòng nhập chiều dài hợp lệ (> 0)");
    }
  };

  // Lưu Config tự động khi sửa trong phần Chi tiết
  const saveDetailsConfig = () => {
    Keyboard.dismiss();
    const f = parseFloat(inputFoot);
    const l = parseFloat(inputLeg);
    if (f > 0 && l > 0) {
      updateData({ footLength: f, legLength: l });
    }
  };

  return (
    <View style={styles.card}>
      {/* 🔴 MODAL 1: THIẾT LẬP BAN ĐẦU (Nằm giữa màn hình, chống che bàn phím) */}
      <Modal visible={isMissingConfig} transparent animationType="fade">
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.centeredOverlay}
        >
          <View style={styles.centeredBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Thiết lập hệ thống</Text>
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <View
                style={[
                  styles.sectionBox,
                  { marginBottom: 0, paddingVertical: 16 },
                ]}
              >
                <Text style={[styles.sectionTitle, { marginBottom: 16 }]}>
                  1. Thông số sinh trắc học
                </Text>

                <Text style={styles.inputLabel}>Chiều dài bàn chân (cm)</Text>
                <TextInput
                  value={inputFoot}
                  onChangeText={setInputFoot}
                  keyboardType="numeric"
                  placeholder="VD: 25"
                  style={styles.input}
                />

                <Text style={styles.inputLabel}>
                  Chiều dài chân (lên thắt lưng - cm)
                </Text>
                <TextInput
                  value={inputLeg}
                  onChangeText={setInputLeg}
                  keyboardType="numeric"
                  placeholder="VD: 90"
                  style={styles.input}
                />

                <Pressable onPress={saveInitialConfig} style={styles.submitBtn}>
                  <Text style={styles.submitBtnText}>Bắt đầu theo dõi</Text>
                </Pressable>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* 🔵 MODAL 2: CHI TIẾT THÔNG SỐ (Tùy chọn) */}
      <Modal
        visible={showModal && !isMissingConfig}
        transparent
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Chi tiết thông số</Text>
              <Pressable
                onPress={() => setShowModal(false)}
                style={styles.closeBtn}
              >
                <Text style={styles.closeBtnText}>Đóng</Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* BẢNG TRẠNG THÁI TỔNG QUAN */}
              <View
                style={[
                  styles.statusBanner,
                  {
                    backgroundColor: currentStatus.bg,
                    borderColor: currentStatus.color,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusBannerLabel,
                    { color: currentStatus.color },
                  ]}
                >
                  Trạng thái hiện tại
                </Text>
                <Text
                  style={[
                    styles.statusBannerValue,
                    { color: currentStatus.color },
                  ]}
                >
                  {currentStatus.text}
                </Text>
              </View>

              {/* KHU VỰC 1: THÔNG SỐ VỀ CHÂN (Accordion Edit) */}
              <View style={styles.sectionBox}>
                <Pressable
                  style={styles.accordionHeader}
                  onPress={() => setIsSection1Open(!isSection1Open)}
                >
                  <Text style={styles.sectionTitle}>1. Thông số về chân</Text>
                  <Text style={styles.arrowIcon}>
                    {isSection1Open ? "▼" : "▶"}
                  </Text>
                </Pressable>

                {isSection1Open && (
                  <View style={{ paddingBottom: 16 }}>
                    <View style={styles.inputContainer}>
                      <TextInput
                        value={inputFoot}
                        onChangeText={setInputFoot}
                        onEndEditing={saveDetailsConfig}
                        keyboardType="numeric"
                        placeholder="Chiều dài bàn chân (VD: 25 cm)"
                        placeholderTextColor="#A1A1AA"
                        style={styles.inputBox}
                      />
                    </View>

                    <View style={styles.inputContainer}>
                      <TextInput
                        value={inputLeg}
                        onChangeText={setInputLeg}
                        onEndEditing={saveDetailsConfig}
                        keyboardType="numeric"
                        placeholder="Chiều dài chân (VD: 90 cm)"
                        placeholderTextColor="#A1A1AA"
                        style={styles.inputBox}
                      />
                    </View>
                  </View>
                )}
              </View>

              {/* KHU VỰC 2: TRỌNG TÂM NGOẠI SUY (Accordion) */}
              <View style={[styles.sectionBox, { marginBottom: 40 }]}>
                <Pressable
                  style={styles.accordionHeader}
                  onPress={() => setIsSection2Open(!isSection2Open)}
                >
                  <Text style={styles.sectionTitle}>
                    2. Trọng tâm ngoại suy (XCoM)
                  </Text>
                  <Text style={styles.arrowIcon}>
                    {isSection2Open ? "▼" : "▶"}
                  </Text>
                </Pressable>

                {isSection2Open && (
                  <View style={{ paddingBottom: 16 }}>
                    <DataRow
                      label="Vị trí CoM (X, Y, Z)"
                      value={`${dx.toFixed(1)}, ${dy.toFixed(1)}, ${dz.toFixed(1)} cm`}
                    />
                    <DataRow
                      label="Góc nghiêng của tâm"
                      value={`${xcomTilt.toFixed(1)}°`}
                    />
                    <DataRow
                      label="Vận tốc lệch tâm"
                      value={`${(comVelocityRaw * 100).toFixed(1)} cm/s`}
                    />
                    <DataRow
                      label="Gia tốc tâm (3D)"
                      value={`${Math.sqrt((imuAx || 0) ** 2 + (imuAy || 0) ** 2 + (imuAz || 0) ** 2).toFixed(2)} g`}
                    />
                    <DataRow
                      label="Độ lệch khỏi BoS"
                      value={`${xcomOffset.toFixed(1)} cm`}
                      highlight={xcomOffset > 0}
                    />
                    <DataRow
                      label="Nhịp bước chân"
                      value={`${Math.round(cadence)} bước/phút`}
                    />
                  </View>
                )}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ---------------- MÀN HÌNH CHÍNH (RADAR) ---------------- */}
      <View style={styles.header}>
        <Text style={styles.title}>Trọng tâm cơ thể (XCoM)</Text>
        <Pressable onPress={() => setShowModal(true)}>
          <Text style={styles.detailText}>Chi tiết</Text>
        </Pressable>
      </View>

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

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Trạng thái</Text>
          <Text style={styles.statValue}>{movementState}</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Góc nghiêng</Text>
          <Text style={styles.statValue}>{bodyTilt.toFixed(1)}°</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Vận tốc</Text>
          <Text style={styles.statValue}>
            {comVelocity.toFixed(2)} <Text style={styles.statUnit}>m/s</Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

// ---------------- STYLES ----------------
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
  detailText: { color: "#007AFF", fontWeight: "700" },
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
    width: 240,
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
    width: 240,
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
    marginTop: -7,
    marginLeft: -7,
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
  statBox: { flex: 1, alignItems: "center" },
  statDivider: { width: 1, height: 30, backgroundColor: "#D1D1D6" },
  statLabel: {
    color: "#8E8E93",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  statValue: { color: "#000", fontSize: 18, fontWeight: "800" },
  statUnit: { fontSize: 12, color: "#8E8E93" },

  // ============================================
  // Styles mới cho Modal 1 (Center Popup)
  // ============================================
  centeredOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 24,
  },
  centeredBox: {
    width: "100%",
    backgroundColor: "#F2F2F7",
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },

  // Modal 2 (Bottom Sheet) Layout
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

  // Banner trạng thái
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

  // Section Accordion (Đã sửa CSS chống thừa khoảng trắng)
  sectionBox: {
    backgroundColor: "white",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  accordionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: "#1C1C1E" },
  arrowIcon: { fontSize: 14, color: "#8E8E93" },

  // Form Inputs Modal 1 (Thiết lập ban đầu)
  inputLabel: {
    fontSize: 14,
    color: "#3A3A3C",
    marginBottom: 6,
    fontWeight: "500",
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: "#FAFAFA",
    fontSize: 15,
  },
  submitBtn: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  submitBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },

  // Form Inputs Modal 2 (Chi tiết)
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#FAFAFA",
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  inputBox: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1C1C1E",
    fontWeight: "500",
  },

  // Data Rows
  dataRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  dataLabel: { fontSize: 14, color: "#636366", fontWeight: "500" },
  dataValue: { fontSize: 14, color: "#1C1C1E", fontWeight: "600" },
});
