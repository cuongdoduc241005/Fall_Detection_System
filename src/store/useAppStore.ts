import { create } from "zustand";

type State = {
  emgRMS: number;
  xcomX: number;
  xcomY: number;
  status: string;
  updateData: (data: Partial<State>) => void;
};

export const useAppStore = create<State>((set) => ({
  emgRMS: 0,
  xcomX: 0,
  xcomY: 0,
  status: "SAFE",

  updateData: (data) =>
    set((state) => {
      // ✅ tránh update dư → giảm render
      if (
        state.emgRMS === data.emgRMS &&
        state.xcomX === data.xcomX &&
        state.xcomY === data.xcomY &&
        state.status === data.status
      ) {
        return state;
      }

      return { ...state, ...data };
    }),
}));
