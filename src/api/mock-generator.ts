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

    // 🟡 Mất cân bằng
    case "UNSTABLE":
      return {
        imu_ax: gaitWave(t, 0.6),
        imu_ay: gaitWave(t + Math.PI / 3, 0.6),
        emg_rms: 40 + Math.abs(gaitWave(t, 30)),
      };

    // 🔵 Mỏi cơ (EMG cao + chậm)
    case "FATIGUE":
      return {
        imu_ax: gaitWave(t, 0.25),
        imu_ay: gaitWave(t + Math.PI / 2, 0.25),
        emg_rms: 60 + Math.sin(t * 0.5) * 30 + noise(5),
      };

    // 🔴 Ngã (đột ngột + nhiễu mạnh)
    case "FALLING":
      return {
        imu_ax: (Math.random() * 2 - 1) * 1.5,
        imu_ay: (Math.random() * 2 - 1) * 1.5,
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
