import { useEffect } from "react";
import { sensorClient } from "../api/sensor-client";
import { detectFallRisk } from "../domain/fall";
import { calculateXCoM } from "../domain/xcom";
import { useAppStore } from "../store/useAppStore";

export const useSensorStream = () => {
  const updateData = useAppStore((state) => state.updateData);
  const legLength = useAppStore((state) => state.legLength) || 90;
  const footLength = useAppStore((state) => state.footLength) || 25;
  const bosRadius = footLength * 0.8;

  useEffect(() => {
    const unsubscribe = sensorClient.subscribe((data) => {
      const px = data.sim_px || 0;
      const py = data.sim_py || 0;
      const vx = data.sim_vx || 0;
      const vy = data.sim_vy || 0;

      const { xcomX_cm, xcomY_cm } = calculateXCoM(px, py, vx, vy, legLength);
      const distance_cm = Math.sqrt(xcomX_cm * xcomX_cm + xcomY_cm * xcomY_cm);
      const status = detectFallRisk(distance_cm, data.emg_rms, bosRadius);

      // 👉 TÍNH TOÁN VẬN TỐC THỰC (Đổi cm/s sang m/s)
      const speed_ms = Math.sqrt(vx * vx + vy * vy) / 100;

      // 👉 TÍNH TOÁN GÓC NGHIÊNG CHUẨN BẰNG LƯỢNG GIÁC (Pitch/Roll)
      const ax = data.imu_ax;
      const ay = data.imu_ay;
      const az = data.imu_az;
      // Công thức tính góc nghiêng so với phương thẳng đứng
      const tilt_angle =
        Math.atan2(Math.sqrt(ax * ax + ay * ay), az) * (180 / Math.PI);

      updateData({
        imuAx: ax,
        imuAy: ay,
        imuAz: az,
        emgRMS: data.emg_rms,
        xcomX: xcomX_cm,
        xcomY: xcomY_cm,
        status: status,
        velocity: speed_ms, // Lưu lên store
        tilt: tilt_angle, // Lưu lên store
      });
    });

    return unsubscribe;
  }, [legLength, footLength]);
};
