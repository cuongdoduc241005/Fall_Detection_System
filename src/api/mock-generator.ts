import { Scenario } from "../types/index";

let t = 0;
let currentScenario: Scenario = "UNSTABLE";

const dt = 0.05;

// ===== STATE =====
let vx = 0;
let vy = 0;
let px = 0;
let py = 0;

const g = 9.81;
let legLength = 0.9; // m (giả định)

export const setScenario = (scenario: Scenario) => {
  currentScenario = scenario;
  t = 0;

  vx = vy = 0;
  px = py = 0;
};

// ===== UTILS =====
const noise = (s = 0.05) => (Math.random() - 0.5) * s;

const gaitWave = (t: number, amp = 1, freq = 1.5) =>
  amp * Math.sin(t * freq) + amp * 0.3 * Math.sin(t * freq * 2);

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

// ===== MAIN =====
export const generateMockData = () => {
  t += dt;

  let ax = 0;
  let ay = 0;
  let az = 1;
  let emg = 0;
  let cadence = 0;

  switch (currentScenario) {
    case "NORMAL":
      ax = gaitWave(t, 0.35, 1.8) + noise(0.05);
      ay = gaitWave(t + Math.PI / 2, 0.3, 1.8);
      az = 1 + gaitWave(t, 0.2, 3.2);

      emg = 20 + Math.abs(gaitWave(t, 20));
      cadence = 95 + noise(3);
      break;

    case "UNSTABLE":
      ax = gaitWave(t, 0.6, 1.5) + noise(0.1);
      ay = gaitWave(t + Math.PI / 3, 0.5, 1.5);
      az = 1 + gaitWave(t, 0.35, 3.0) + noise(0.2);

      emg = 60 + Math.abs(gaitWave(t, 25)) + noise(10);
      cadence = 110 + noise(5);
      break;

    case "FATIGUE":
      ax = gaitWave(t, 0.25, 1.2);
      ay = gaitWave(t + Math.PI / 2, 0.2, 1.2);
      az = 1 + gaitWave(t, 0.05, 2.5);

      emg = 70 + Math.sin(t * 0.4) * 30;
      cadence = 70 + noise(2);
      break;

    case "FALLING":
      ax = 1.2 + t * 1.5 + noise(0.2);
      ay = 1.0 + t * 1.2 + noise(0.2);
      az = clamp(1 - t * 2.5, 0, 1) + noise(0.3);

      emg = 120 + Math.random() * 40;
      cadence = 0;
      break;

    default:
      ax = noise(0.01);
      ay = noise(0.01);
      az = 1 + noise(0.01);

      emg = 10 + noise(2);
      cadence = 0;
  }

  // ===== INTEGRATION =====
  vx += ax * dt;
  vy += ay * dt;

  px += vx * dt;
  py += vy * dt;

  // ===== DERIVED =====
  const speed = Math.sqrt(vx * vx + vy * vy);

  const tilt = Math.atan2(Math.sqrt(ax * ax + ay * ay), az) * (180 / Math.PI);

  const accMag = Math.sqrt(ax * ax + ay * ay + (az - 1) ** 2);

  const jerk = accMag / dt;

  // ===== XCoM =====
  const omega0 = Math.sqrt(g / legLength);

  const xcom_x = px + vx / omega0;
  const xcom_y = py + vy / omega0;

  // ===== BOS =====
  const BOS = 0.15; // 15 cm

  const dist = Math.sqrt(xcom_x * xcom_x + xcom_y * xcom_y);
  const xcom_offset = Math.max(0, dist - BOS);

  // ===== RISK (simple heuristic) =====
  let risk = "SAFE";

  if (dist > BOS * 1.2 || tilt > 20 || jerk > 15) {
    risk = "WARNING";
  }

  if (dist > BOS * 1.5 || tilt > 35) {
    risk = "DANGER";
  }

  return {
    // ===== RAW =====
    imu_ax: ax,
    imu_ay: ay,
    imu_az: az,

    // ===== FUSION =====
    velocity_x: vx,
    velocity_y: vy,

    com_x: px,
    com_y: py,

    com_velocity: speed,
    com_acceleration: accMag,

    tilt_angle: tilt,
    jerk,

    cadence,

    emg_rms: emg,

    // ===== XCoM (🔥 dùng luôn cho UI) =====
    xcom_x,
    xcom_y,
    xcom_offset,

    // ===== STATUS =====
    risk,
  };
};
