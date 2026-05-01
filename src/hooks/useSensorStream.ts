import { useEffect } from "react";
import { sensorClient } from "../api/sensor-client";
import { detectFallRisk } from "../domain/fall";
import { calculateXCoM } from "../domain/xcom";
import { useAppStore } from "../store/useAppStore";

export const useSensorStream = () => {
  const updateData = useAppStore((state) => state.updateData);

  useEffect(() => {
    const unsubscribe = sensorClient.subscribe((data) => {
      const { xcomX, xcomY } = calculateXCoM(data.imu_ax, data.imu_ay);

      const status = detectFallRisk(xcomX, data.emg_rms);

      updateData({
        emgRMS: data.emg_rms,
        xcomX,
        xcomY,
        status,
      });
    });

    return unsubscribe; // ✅ KHÔNG ép kiểu
  }, []);
};
