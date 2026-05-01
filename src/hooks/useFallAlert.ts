import { usePathname, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Vibration } from "react-native";
import { useAppStore } from "../store/useAppStore";

export const useFallAlert = () => {
  const status = useAppStore((state) => state.status);
  const router = useRouter();
  const pathname = usePathname();
  const lastStatus = useRef(status);

  // 🚀 CHÌA KHÓA Ở ĐÂY: Tạo một "Cờ khóa" (Cooldown Lock)
  const isLocked = useRef(false);

  useEffect(() => {
    // 1. Đang khóa thì KHÔNG LÀM GÌ CẢ (Chặn đứng hiện tượng spam)
    if (isLocked.current) return;

    const isAlertState = status === "WARNING" || status === "DANGER";
    const wasAlertState =
      lastStatus.current === "WARNING" || lastStatus.current === "DANGER";

    // 2. Chỉ kích hoạt khi chớm có nguy cơ và chưa bật Modal
    if (isAlertState && !wasAlertState && pathname !== "/modal") {
      // Khóa họng hệ thống lại ngay lập tức (Thời gian thực thi 0ms)
      isLocked.current = true;

      // Rung cảnh báo
      if (status === "DANGER") {
        Vibration.vibrate([0, 500, 200, 500]);
      } else {
        Vibration.vibrate(300);
      }

      // Bật 1 popup duy nhất
      router.push("/modal");

      // 3. Mở khóa sau 3 giây (Đủ thời gian an toàn cho UI xử lý chuyển trang)
      // Điều này cũng cho người dùng 3s để thở trước khi app quét lại
      setTimeout(() => {
        isLocked.current = false;
      }, 3000);
    }

    lastStatus.current = status;
  }, [status, pathname, router]);
};
