export const MQTT_TOPICS = {
  // Master Node (Thắt lưng) đẩy data XCoM và IMU đã đồng bộ lên
  TELEMETRY_MASTER: "aiot/node_master/telemetry",
  // Node Bắp chân đẩy riêng data cơ bắp (nếu cần)
  TELEMETRY_EMG: "aiot/node_calf/emg",
  // Topic để App bắn lệnh phản hồi (rung/kêu) xuống thiết bị
  CONTROL_FEEDBACK: "aiot/node_master/control",
};
