import { useEffect } from "react";
import { sensorClient } from "../api/sensor-client";
import { detectFallRisk } from "../domain/fall";
import { calculateXCoM } from "../domain/xcom";
import { useAppStore } from "../store/useAppStore";

export const useSensorStream = () => {
  const updateData = useAppStore((state) => state.updateData);
  // Sửa lại cho chuẩn fallback 90cm (chân người trưởng thành)
  const legLength = useAppStore((state) => state.legLength) || 90;

  useEffect(() => {
    const unsubscribe = sensorClient.subscribe((data) => {
      // Tạm giả lập vận tốc từ gia tốc
      const mock_vx = data.imu_ax * 5;
      const mock_vy = data.imu_ay * 5;

      // 1. Chạy thuật toán XCoM chuẩn (Tính ra đơn vị cm)
      const { xcomX_cm, xcomY_cm } = calculateXCoM(
        data.imu_ax * 25,
        data.imu_ay * 25,
        mock_vx,
        mock_vy,
        legLength,
      );

      // 2. Tính khoảng cách và xác định rủi ro ngã (BỔ SUNG PHẦN BỊ THIẾU)
      const distance_cm = Math.sqrt(xcomX_cm * xcomX_cm + xcomY_cm * xcomY_cm);
      const status = detectFallRisk(distance_cm, data.emg_rms);

      // 3. Đẩy lên Store (Map đúng tên biến xcomX, xcomY của UI)
      updateData({
        emgRMS: data.emg_rms,
        xcomX: xcomX_cm,
        xcomY: xcomY_cm,
        status: status,
      });
    });

    return unsubscribe; // Cleanup an toàn
  }, [legLength]); // ✅ Thêm legLength vào đây để thuật toán XCoM tự cập nhật khi user nhập chiều dài chân mới
};
