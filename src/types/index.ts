export type FallStatus = "SAFE" | "WARNING" | "DANGER";

export type FallStatus = "SAFE" | "WARNING" | "DANGER";
export type Scenario = "NORMAL" | "UNSTABLE" | "FATIGUE" | "FALLING";

export interface SensorData {
  imu_ax: number;
  imu_ay: number;
  imu_az: number;
  emg_rms: number;

  // Các biến bổ sung cho Mock Mode
  sim_px?: number;
  sim_py?: number;
  sim_vx?: number;
  sim_vy?: number;
}
