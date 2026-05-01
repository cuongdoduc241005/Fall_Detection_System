import { FallStatus } from "../types";

// So sánh XCoM với BoS và kiểm tra sEMG để ra quyết định
export const detectFallRisk = (xcomX: number, emgRMS: number): FallStatus => {
  // Mock logic: Giả sử giới hạn mặt chân đế (BoS) là [20, 80]
  const isOutOfBoS = xcomX < 20 || xcomX > 80;

  if (isOutOfBoS && emgRMS < 30) return "DANGER"; // Trọng tâm lệch + Cơ yếu -> Ngã
  if (isOutOfBoS && emgRMS >= 30) return "WARNING"; // Trọng tâm lệch + Cơ gồng -> Tự cứu
  return "SAFE"; // Trong BoS
};
