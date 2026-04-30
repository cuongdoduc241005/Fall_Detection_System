import { create } from "zustand";

interface AppState {
  mqttStatus: "DISCONNECTED" | "CONNECTING" | "CONNECTED" | "ERROR";
  legLength: number; // Chiều dài chân l (mét) - Dùng tính tần số góc tự nhiên (omega_0)
  bosThreshold: number; // Ngưỡng ranh giới an toàn (m)
  setMqttStatus: (status: AppState["mqttStatus"]) => void;
  setLegLength: (length: number) => void;
}

export const useAppStore = create<AppState>((set) => ({
  mqttStatus: "DISCONNECTED",
  legLength: 1.0, // Mặc định 1 mét
  bosThreshold: 0.15, // Mặc định Mặt chân đế rộng 15cm
  setMqttStatus: (status) => set({ mqttStatus: status }),
  setLegLength: (length) => set({ legLength: length }),
}));
