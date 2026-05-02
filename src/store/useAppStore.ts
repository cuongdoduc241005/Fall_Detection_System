import { create } from "zustand";
import { Scenario } from "../types"; // ✅ sửa path

type State = {
  // 🔥 IMU RAW (bắt buộc phải có)
  imu_ax: number;
  imu_ay: number;
  imu_az: number;

  emgRMS: number;

  velocity: number;
  tilt: number;

  // XCoM
  xcomX: number;
  xcomY: number;

  // trạng thái
  status: "SAFE" | "WARNING" | "DANGER";
  scenario: Scenario;

  // config
  footLength: number | null;
  legLength: number | null;

  // actions
  updateData: (data: Partial<State>) => void;
};

export const useAppStore = create<State>((set) => ({
  velocity: 0,
  tilt: 0,
  footLength: null,
  legLength: null,
  emgRMS: 0,
  xcomX: 0,
  xcomY: 0,
  xcomZ: 0,
  imuAx: 0,
  imuAy: 0,
  imuAz: 1.0,
  scenario: "NORMAL",
  status: "SAFE",

  updateData: (data) => set((state) => ({ ...state, ...data })),
}));
