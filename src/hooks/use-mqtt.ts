import { useEffect } from "react";
import { useAppStore } from "../store/use-app-store";
import { useSensorStore } from "../store/use-sensor-store";

export const useMqtt = () => {
  const setMqttStatus = useAppStore((state) => state.setMqttStatus);
  const updateSensorData = useSensorStore((state) => state.updateSensorData);

  useEffect(() => {
    // 1. Giả lập quá trình kết nối Broker
    setMqttStatus("CONNECTING");
    setTimeout(() => setMqttStatus("CONNECTED"), 1500); // Mock delay

    /* CHỖ NÀY ĐỂ KẾT NỐI MQTT.js SAU NÀY
    client.onMessageArrived = (message) => {
      if (message.destinationName === MQTT_TOPICS.TELEMETRY_MASTER) {
        const payload = JSON.parse(message.payloadString);
        // Nhận ZOH Payload từ ESP32 và ném vào Store để Bento Grid tự re-render
        updateSensorData({
          xcomPosition: { x: payload.xcom_x, y: payload.xcom_y },
          bosRadius: payload.bos_radius,
          muscleRMS: payload.emg_rms
        });
      }
    };
    */

    return () => {
      // Cleanup: client.disconnect();
      setMqttStatus("DISCONNECTED");
    };
  }, []);
};
