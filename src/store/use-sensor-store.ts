import { create } from "zustand";

interface SensorState {
  // 1. Nhóm AI / SUY LUẬN (AI Insight)
  fallRiskScore: number; // 0 - 100%
  recoveryAbility: "CAN_RECOVER" | "CANNOT_RECOVER";
  fallClassification:
    | "NONE"
    | "WEAK_MUSCLE"
    | "TRIPPING"
    | "SLIPPING"
    | "INERTIA";
  aiRecommendation: string;

  // 2. Nhóm CỐT LÕI (Balance)
  xcomPosition: { x: number; y: number };
  bosRadius: number;
  bosState: "DOUBLE_SUPPORT" | "SINGLE_SUPPORT" | "NO_CONTACT";
  comVelocity: number; // m/s

  // 3. Nhóm SINH LÝ (Muscle - sEMG)
  muscleRMS: number; // 0 - 100%
  muscleMDF: number; // Hz
  fatigueLevel: "NORMAL" | "TIRED" | "SEVERE";

  // 4. Nhóm CHUYỂN ĐỘNG (Motion - IMU)
  gaitPhase: "HEEL_STRIKE" | "FLAT_FOOT" | "TOE_OFF" | "SWING";
  tiltAngle: { pitch: number; roll: number };
  abnormalAccel: boolean;

  updateSensorData: (data: Partial<SensorState>) => void;
}

export const useSensorStore = create<SensorState>((set) => ({
  fallRiskScore: 12, // Khởi tạo 12% nguy cơ
  recoveryAbility: "CAN_RECOVER",
  fallClassification: "NONE",
  aiRecommendation: "Dáng đi ổn định. Tiếp tục duy trì.",

  xcomPosition: { x: 5, y: 10 },
  bosRadius: 80,
  bosState: "DOUBLE_SUPPORT",
  comVelocity: 0.8,

  muscleRMS: 85,
  muscleMDF: 120,
  fatigueLevel: "NORMAL",

  gaitPhase: "FLAT_FOOT",
  tiltAngle: { pitch: 2.5, roll: 1.0 },
  abnormalAccel: false,

  updateSensorData: (data) => set((state) => ({ ...state, ...data })),
}));
