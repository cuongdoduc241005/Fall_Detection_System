import { useRouter } from "expo-router";
import { useEffect } from "react";
import { useSensorStore } from "../store/use-sensor-store";
// import * as Haptics from 'expo-haptics'; // Tích hợp Rung

export const useFallAlert = () => {
  const router = useRouter();
  const { xcomPosition, bosRadius, muscleRMS, updateSensorData } =
    useSensorStore();

  useEffect(() => {
    // Tính khoảng cách từ trọng tâm hiện tại đến tâm trục
    const distance = Math.sqrt(xcomPosition.x ** 2 + xcomPosition.y ** 2);

    // Điều kiện 1: Động năng lớn, Trọng tâm vọt ra khỏi ranh giới chân (Mất thăng bằng)
    const isXComOutsideBoS = distance > bosRadius;

    // Điều kiện 2: Cơ bụng chân trong yếu (< 30% công suất)
    const isMuscleWeak = muscleRMS < 30;

    if (isXComOutsideBoS) {
      if (isMuscleWeak) {
        // Cảnh báo đỏ: Ngã chắc chắn!
        updateSensorData({ status: "DANGER" });
        // Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        router.push("/modal"); // Bật màn hình cảnh báo khẩn cấp
      } else {
        // Cảnh báo vàng: Cơ còn khỏe, có thể tự bước lên cứu vãn
        updateSensorData({ status: "WARNING" });
        // Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      }
    } else {
      updateSensorData({ status: "SAFE" }); // XCoM nằm trong BoS -> An toàn
    }
  }, [xcomPosition, bosRadius, muscleRMS]);
};
