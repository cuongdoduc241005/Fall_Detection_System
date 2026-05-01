import { create } from "zustand";

type State = {
  emgRMS: number;
  xcomX: number;
  xcomY: number;
  status: string;
  footLength: number | null; // BoS
  legLength: number | null; // Chiều dài chân (l) cho XCoM
  updateData: (data: Partial<State>) => void;
};

export const useAppStore = create<State>((set) => ({
  footLength: null,
  legLength: null,
  emgRMS: 0,
  xcomX: 0,
  xcomY: 0,
  status: "SAFE",

  updateData: (data) =>
    set((state) => {
      // ✅ Check thông minh hơn cho Partial update
      const isUnchanged =
        (data.emgRMS === undefined || state.emgRMS === data.emgRMS) &&
        (data.xcomX === undefined || state.xcomX === data.xcomX) &&
        (data.xcomY === undefined || state.xcomY === data.xcomY) &&
        (data.status === undefined || state.status === data.status) &&
        (data.footLength === undefined ||
          state.footLength === data.footLength) &&
        (data.legLength === undefined || state.legLength === data.legLength);

      if (isUnchanged) {
        return state;
      }

      return { ...state, ...data };
    }),
}));
