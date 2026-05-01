import { Scenario } from "../types/scenario";

let t = 0;
let currentScenario: Scenario = "UNSTABLE";

// 👉 đổi trạng thái từ UI
export const setScenario = (scenario: Scenario) => {
  currentScenario = scenario;
  t = 0;
};

// 👉 noise nhỏ cho tự nhiên
const noise = (scale = 0.05) => (Math.random() - 0.5) * scale;

// 👉 gait waveform (dáng đi thật)
const gaitWave = (t: number, amp = 1, freq = 1.5) => {
  return (
    amp * Math.sin(t * freq) + // bước chính
    amp * 0.3 * Math.sin(t * freq * 2) + // harmonic
    noise(0.02) // jitter nhẹ
  );
};

export const generateMockData = () => {
  t += 0.05; // ~20Hz

  switch (currentScenario) {
    // 🟢 Bình thường (đi bộ)
    case "NORMAL":
      return {
        imu_ax: gaitWave(t, 0.3),
        imu_ay: gaitWave(t + Math.PI / 2, 0.3), // lệch pha
        emg_rms: 20 + Math.abs(gaitWave(t, 20)),
      };

    // 🟡 Mất cân bằng (Lảo đảo nhưng ráng trụ lại)
    // Chấm đỏ sẽ lượn chủ yếu bên trong BoS (10-13cm), thỉnh thoảng chạm mép hoặc vượt ranh giới nhẹ
    case "UNSTABLE":
      return {
        // Giảm biên độ ax, ay xuống để tổng vector không vọt quá xa
        imu_ax: gaitWave(t, 0.48, 1.5) + noise(0.05),
        imu_ay: gaitWave(t + Math.PI / 3, 0.4, 1.5),

        // Cơ bắp vẫn phải gồng nền ở mức cao (>50) để níu trọng tâm lại
        emg_rms: 60 + Math.abs(gaitWave(t, 20)) + noise(5),
      };

    // 🔵 Mỏi cơ (Giữ nguyên của bạn)
    case "FATIGUE":
      return {
        imu_ax: gaitWave(t, 0.25),
        imu_ay: gaitWave(t + Math.PI / 2, 0.25),
        emg_rms: 60 + Math.sin(t * 0.5) * 30 + noise(5),
      };

    // 🔴 Ngã (Làm cho gia tốc tuột thẳng về 1 hướng để văng ra khỏi Radar)
    case "FALLING":
      return {
        // Cộng dồn t để gia tốc tăng dần đều -> XCoM trượt ra ngoài mượt mà
        imu_ax: 1.0 + t * 0.8 + noise(0.2),
        imu_ay: 0.8 + t * 0.5 + noise(0.2),
        emg_rms: 100 + Math.random() * 50,
      };

    default:
      return {
        imu_ax: 0,
        imu_ay: 0,
        emg_rms: 0,
      };
  }
};
