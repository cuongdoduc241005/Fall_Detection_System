import { Scenario } from "../types/index";

// Bảng điều khiển trạng thái
let currentScenario: Scenario = "NORMAL"; // Bạn có thể đổi thành "NORMAL", "UNSTABLE", "FALLING" để test
const dt = 0.1; // 10Hz
let t = 0;
let fallPhase = 0; // Biến thời gian riêng cho pha vấp ngã

// Hàm tạo nhiễu cực nhỏ để giống cảm biến thật
const noise = (amp: number) => (Math.random() - 0.5) * amp;

export const setScenario = (scenario: Scenario) => {
  currentScenario = scenario;
  fallPhase = 0; // Reset riêng pha ngã
};

export const generateMockData = () => {
  t += dt;

  let pos_x = 0,
    pos_y = 0,
    pos_z = 0;
  let v_x = 0,
    v_y = 0;
  let a_x = 0,
    a_y = 0,
    a_z = 1;
  let emg = 0;

  // w là tần số bước chân (rad/s)
  let w = 1.5 * Math.PI;

  switch (currentScenario) {
    case "NORMAL":
      // Đi bộ khỏe mạnh: XCoM dao động ngoan ngoãn trong BoS
      pos_x = 3 * Math.sin(w * t);
      pos_y = -4 * Math.sin(w * t * 0.5); // Tiến lùi nhẹ nhàng
      pos_z = 2 * Math.abs(Math.sin(w * t)); // Nhấp nhô hông trục Z

      // Vận tốc là đạo hàm chuẩn của Vị trí
      v_x = 3 * w * Math.cos(w * t);
      v_y = -4 * (w * 0.5) * Math.cos(w * t * 0.5);

      emg = 25 + 10 * Math.sin(w * t * 2); // 🟢 Cơ gồng 15-35 µV
      break;

    case "FATIGUE":
      // Mỏi cơ: Nhịp chậm, bước ngắn, nhưng vẫn an toàn TRONG 80% BoS
      w = 1.0 * Math.PI;
      pos_x = 4 * Math.sin(w * t); // Lắc ngang nhiều hơn chút
      pos_y = -2 * Math.sin(w * t * 0.5); // Bước ngắn lại
      pos_z = 1 * Math.abs(Math.sin(w * t));

      v_x = 4 * w * Math.cos(w * t);
      v_y = -2 * (w * 0.5) * Math.cos(w * t * 0.5);

      emg = 12 + 5 * Math.sin(w * t * 2); // 🔴 Yếu cơ (7-17 µV), KHÔNG báo động vì chưa ra viền
      break;

    case "UNSTABLE":
      // Lảo đảo: XCoM văng hẳn ra NGOÀI BoS (Khoảng 16cm)
      w = 1.8 * Math.PI; // Nhịp loạn
      pos_x = 10 * Math.sin(w * t);
      pos_y = -12 * Math.sin(w * t * 0.5);
      pos_z = 3 * Math.abs(Math.sin(w * t));

      v_x = 10 * w * Math.cos(w * t);
      v_y = -12 * (w * 0.5) * Math.cos(w * t * 0.5);

      // 🟡 Cơ gồng cực mạnh (> 60 µV) để níu lại -> Báo động VÀNG
      emg = 70 + noise(10);
      break;

    case "FALLING":
      // Sắp ngã (Pre-fall): Khóa chặt biên độ để XCoM ghim lại ở màn hình
      fallPhase += dt;
      const slip = Math.min(fallPhase, 1.2); // Dừng di chuyển sau 1.2 giây

      // 👉 Thêm nhiễu sinh lý khi đã ngã nhoài để UI không bị "đông cứng"
      const breathingNoiseX = slip >= 1.2 ? noise(0.2) : 0;
      const breathingNoiseY = slip >= 1.2 ? noise(0.2) : 0;

      pos_x = 6 * slip + breathingNoiseX;
      pos_y = -18 * slip + breathingNoiseY; // Ghim lại ở -18cm (Vừa đủ ra ngoài BoS)
      pos_z = -10 * slip; // Trọng tâm hạ thấp

      // Khi đã ngã nhoài ra (slip = 1.2) thì vận tốc dao động quanh 0 thay vì 0 tuyệt đối
      v_x = slip < 1.2 ? 6 : noise(0.5);
      v_y = slip < 1.2 ? -18 : noise(0.5);

      a_z = slip < 1.2 ? 0.6 : 1.0; // Góc nghiêng tối đa ~50 độ rồi dừng

      // 🔴 Mất trương lực cơ (< 50 µV) kết hợp văng khỏi BoS -> Báo động ĐỎ
      emg = 20 + noise(5);
      break;
  }

  // Đổi cm/s -> m/s để tính gia tốc a = v/t
  a_x = v_x / 100 / dt / 9.81 + noise(0.02);
  a_y = v_y / 100 / dt / 9.81 + noise(0.02);

  return {
    imu_ax: a_x,
    imu_ay: a_y,
    imu_az: a_z,
    emg_rms: Math.max(0, emg),
    sim_px: pos_x,
    sim_py: pos_y,
    sim_pz: pos_z, // Bổ sung trục Z
    sim_vx: v_x,
    sim_vy: v_y,
  };
};
