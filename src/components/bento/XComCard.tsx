import React, { useState } from "react";
import {
  Alert, // ✅ Bổ sung thư viện Alert để báo lỗi
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAppStore } from "../../store/useAppStore";

const getMovementState = (scenario: string, ax: number) => {
  if (scenario === "FALLING") return "Đang ngã / Nằm";
  if (scenario === "UNSTABLE") return "Lảo đảo";
  if (scenario === "FATIGUE") return "Đi bộ (chậm)";
  if (Math.abs(ax) < 0.05) return "Đứng yên";
  return "Đi bộ";
};

// Component phụ hiển thị từng hàng dữ liệu trong Modal
const DataRow = ({
  label,
  value,
  highlight = false,
  highlightColor = "#FF3B30",
}: any) => (
  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: "#F2F2F7",
    }}
  >
    <Text style={{ fontSize: 14, color: "#636366", fontWeight: "500" }}>
      {label}
    </Text>
    <Text
      style={[
        { fontSize: 14, color: "#1C1C1E", fontWeight: "600" },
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
  const xcomZ = useAppStore((s) => s.xcomZ);

  const status = useAppStore((s) => s.status);

  const imuAx = useAppStore((s) => s.imuAx);
  const imuAy = useAppStore((s) => s.imuAy);
  const imuAz = useAppStore((s) => s.imuAz);
  const scenario = useAppStore((s) => s.scenario);

  const updateData = useAppStore((s) => s.updateData);

  const storeFoot = useAppStore((s) => s.footLength);
  const storeLeg = useAppStore((s) => s.legLength);

  const isMissingConfig = !storeFoot || !storeLeg;

  // ✅ Để mặc định rỗng để không bị điền sẵn số cũ
  const [inputFoot, setInputFoot] = useState("");
  const [inputLeg, setInputLeg] = useState("");

  const [showModal, setShowModal] = useState(false);

  // ---------------- CORE LOGIC ----------------
  const dx = xcomX || 0;
  const dy = xcomY || 0;
  const dz = xcomZ || 0;

  const BOS_RADIUS_CM = storeFoot ? storeFoot * 0.8 : 15;
  const bosRadiusPx = 120;

  const distance = Math.sqrt(dx * dx + dy * dy);

  const translateX = (dx / BOS_RADIUS_CM) * bosRadiusPx;
  const translateY = (dy / BOS_RADIUS_CM) * bosRadiusPx;

  const xcomOffset = Math.max(0, distance - BOS_RADIUS_CM);

  const movementState = getMovementState(scenario, imuAx || 0);
  const bodyTilt = Math.min(45, Math.abs(imuAy || 0) * 45);
  const comVelocity = Math.min(1.5, Math.abs(imuAx || 0) * 2);

  const config = {
    SAFE: { color: "#34C759", text: "Ổn định" },
    WARNING: { color: "#FF9500", text: "Nguy cơ" },
    DANGER: { color: "#FF3B30", text: "Sắp ngã" },
  };

  const currentStatus = config[status as keyof typeof config] || config.SAFE;

  const saveConfig = () => {
    // Ép kiểu dữ liệu sang số thực (parseFloat) để chắc chắn nó là số
    const f = parseFloat(inputFoot);
    const l = parseFloat(inputLeg);

    if (f > 0 && l > 0) {
      // 1. Lưu thẳng lên Store toàn cục
      updateData({ footLength: f, legLength: l });

      // 2. Đóng Modal
      setShowModal(false);

      // ❌ Đã xóa các lệnh setInputFoot("") để số liệu KHÔNG bị biến mất nữa!
    } else {
      // Báo lỗi nếu người dùng bỏ trống hoặc nhập chữ linh tinh
      Alert.alert(
        "Cảnh báo",
        "Vui lòng nhập chiều dài hợp lệ (phải lớn hơn 0) để bắt đầu!",
      );
    }
  };

  return (
    <View style={styles.card}>
      <Modal
        visible={showModal || isMissingConfig}
        transparent
        animationType="slide"
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              backgroundColor: "#F2F2F7",
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              height: isMissingConfig ? "50%" : "85%",
              padding: 20,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <Text
                style={{ fontSize: 20, fontWeight: "800", color: "#1C1C1E" }}
              >
                {isMissingConfig ? "Thiết lập hệ thống" : "Chi tiết thông số"}
              </Text>

              {!isMissingConfig && (
                <Pressable
                  onPress={() => setShowModal(false)}
                  style={{
                    padding: 8,
                    backgroundColor: "#E5E5EA",
                    borderRadius: 20,
                    paddingHorizontal: 16,
                  }}
                >
                  <Text style={{ color: "#007AFF", fontWeight: "700" }}>
                    Đóng
                  </Text>
                </Pressable>
              )}
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* KHU VỰC 1 */}
              <View
                style={{
                  backgroundColor: "white",
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 16,
                }}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "700",
                    color: "#1C1C1E",
                    marginBottom: 15,
                  }}
                >
                  1. Thông số sinh trắc học
                </Text>

                <Text
                  style={{
                    fontSize: 14,
                    color: "#3A3A3C",
                    marginBottom: 6,
                    fontWeight: "500",
                  }}
                >
                  Chiều dài bàn chân (cm)
                </Text>
                <TextInput
                  value={inputFoot}
                  onChangeText={setInputFoot}
                  keyboardType="numeric"
                  placeholder="VD: 25"
                  placeholderTextColor="#A1A1AA" // ✅ Màu chữ gợi ý mờ
                  style={{
                    borderWidth: 1,
                    borderColor: "#ddd",
                    padding: 12,
                    borderRadius: 10,
                    marginBottom: 16,
                    backgroundColor: "#FAFAFA",
                    fontSize: 15,
                  }}
                />

                <Text
                  style={{
                    fontSize: 14,
                    color: "#3A3A3C",
                    marginBottom: 6,
                    fontWeight: "500",
                  }}
                >
                  Chiều dài chân (lên thắt lưng - cm)
                </Text>
                <TextInput
                  value={inputLeg}
                  onChangeText={setInputLeg}
                  keyboardType="numeric"
                  placeholder="VD: 90"
                  placeholderTextColor="#A1A1AA" // ✅ Màu chữ gợi ý mờ
                  style={{
                    borderWidth: 1,
                    borderColor: "#ddd",
                    padding: 12,
                    borderRadius: 10,
                    marginBottom: 20,
                    backgroundColor: "#FAFAFA",
                    fontSize: 15,
                  }}
                />

                <Pressable
                  onPress={saveConfig}
                  style={{
                    backgroundColor: "#007AFF",
                    padding: 14,
                    borderRadius: 10,
                  }}
                >
                  <Text
                    style={{
                      color: "#fff",
                      textAlign: "center",
                      fontWeight: "700",
                      fontSize: 16,
                    }}
                  >
                    {isMissingConfig ? "Bắt đầu theo dõi" : "Lưu cập nhật"}
                  </Text>
                </Pressable>
              </View>

              {/* KHU VỰC 2 */}
              {!isMissingConfig && (
                <View
                  style={{
                    backgroundColor: "white",
                    borderRadius: 16,
                    padding: 16,
                    marginBottom: 40,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "700",
                      color: "#1C1C1E",
                      marginBottom: 12,
                    }}
                  >
                    2. Trọng tâm ngoại suy (IMU)
                  </Text>

                  <DataRow
                    label="Vị trí CoM (X, Y, Z)"
                    value={`${dx.toFixed(1)}, ${dy.toFixed(1)}, ${dz.toFixed(1)} cm`}
                  />
                  <DataRow
                    label="Góc nghiêng cơ thể"
                    value={`${bodyTilt.toFixed(1)}°`}
                  />
                  <DataRow
                    label="Vận tốc di chuyển"
                    value={`${comVelocity.toFixed(2)} m/s`}
                  />
                  <DataRow
                    label="Gia tốc tổng hợp (3D)"
                    value={`${Math.sqrt((imuAx || 0) ** 2 + (imuAy || 0) ** 2 + (imuAz || 0) ** 2).toFixed(2)} g`}
                  />
                  <DataRow
                    label="Độ lệch khỏi Vùng đứng"
                    value={`${xcomOffset.toFixed(1)} cm`}
                    highlight={xcomOffset > 0}
                  />
                  <DataRow
                    label="Trạng thái phân tích"
                    value={currentStatus.text}
                    highlightColor={currentStatus.color}
                    highlight
                  />
                  <DataRow
                    label="Nhịp bước (Cadence)"
                    value={
                      movementState === "Đi bộ" ? "95 bước/phút" : "0 bước/phút"
                    }
                  />
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ---------------- MÀN HÌNH CHÍNH (RADAR) ---------------- */}
      <View style={styles.header}>
        <Text style={styles.title}>Trọng tâm cơ thể (XCoM)</Text>
        <Pressable onPress={() => setShowModal(true)}>
          <Text style={{ color: "#007AFF", fontWeight: "700" }}>Chi tiết</Text>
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

// ---------------- STYLES GỐC ĐƯỢC GIỮ NGUYÊN 100% ----------------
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
