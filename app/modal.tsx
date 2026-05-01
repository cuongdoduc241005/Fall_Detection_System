import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useAppStore } from "../src/store/useAppStore"; // Đảm bảo đường dẫn đúng tới store của bạn

export default function AlertModal() {
  const router = useRouter();
  // Lấy trạng thái hiện tại từ hệ thống để quyết định kịch bản
  const status = useAppStore((s) => s.status);

  // 🛠️ SỬA Ở ĐÂY: Dùng isDanger làm điều kiện gốc thay vì isWarning
  // Bằng cách này, nếu trạng thái lọt về "SAFE", giao diện vẫn giữ nguyên màu Vàng lịch sự,
  // chứ không bị tự động nảy sang Đỏ nữa.
  const isDanger = status === "DANGER";

  // Thiết lập tông màu và nội dung
  const themeColor = isDanger ? "#FF3B30" : "#FF9500"; // Đỏ cho Sắp ngã, mặc định Vàng cam cho Nguy cơ
  const titleText = isDanger ? "🚨 NGUY CƠ NGÃ!" : "⚠️ CHÚ Ý";
  const subTextMsg = isDanger
    ? "Hệ thống phát hiện mất thăng bằng nghiêm trọng!"
    : "Thuật toán XCoM phát hiện dấu hiệu chới với. Hãy cẩn thận bước đi.";
  const btnTextMsg = isDanger ? "TÔI ỔN (Tắt báo động)" : "TÔI ĐÃ ĐỨNG VỮNG";

  return (
    <View style={styles.overlay}>
      <View style={[styles.modalBox, { borderColor: themeColor }]}>
        {/* Header - Phần dải màu chứa Tiêu đề */}
        <View style={[styles.header, { backgroundColor: themeColor }]}>
          <Text style={styles.titleText}>{titleText}</Text>
        </View>

        {/* Body - Phần nền trắng chứa nội dung và Nút */}
        <View style={styles.body}>
          <Text style={styles.subText}>{subTextMsg}</Text>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: themeColor }]}
            onPress={() => router.back()}
          >
            <Text style={styles.btnText}>{btnTextMsg}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Lớp phủ tối màu phía sau
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)", // Nền đen trong suốt 60%
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  // Khối hộp thoại nổi lên
  modalBox: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: "white",
    borderRadius: 24,
    borderWidth: 2,
    overflow: "hidden", // Rất quan trọng để header bo góc theo khối
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  titleText: {
    color: "white",
    fontSize: 22,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  body: {
    padding: 24,
    alignItems: "center",
  },
  subText: {
    color: "#3A3A3C",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32,
    fontWeight: "500",
  },
  btn: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 100,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
