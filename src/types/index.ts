export type FallStatus = "SAFE" | "WARNING" | "DANGER";

export interface SensorData {
  imu_ax: number;
  imu_ay: number;
  imu_az: number;
  emg_rms: number; // Đã qua chỉnh lưu
}

export interface AppState {
  emgRMS: number;
  xcomX: number;
  xcomY: number;
  status: FallStatus;
  updateData: (data: Partial<AppState>) => void;
}
