import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Vibration } from "react-native";
import { useAppStore } from "../store/useAppStore";

export const useFallAlert = () => {
  const status = useAppStore((state) => state.status);
  const router = useRouter();
  const lastStatus = useRef(status);

  useEffect(() => {
    if (status === "DANGER" && lastStatus.current !== "DANGER") {
      Vibration.vibrate(500); // Rung thiết bị
      router.push("/modal"); // Bật màn hình cảnh báo
    }
    lastStatus.current = status;
  }, [status]);
};
