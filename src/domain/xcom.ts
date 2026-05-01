// src/domain/xcom.ts
const G = 9.81; // Gia tốc trọng trường (m/s^2)

export const calculateXCoM = (
  x_com: number, // Vị trí khối tâm hiện tại (cm)
  y_com: number,
  vx: number, // Vận tốc khối tâm trục X (cm/s)
  vy: number, // Vận tốc khối tâm trục Y (cm/s)
  legLength_cm: number, // Chiều dài con lắc (l)
) => {
  // Đổi l ra mét để tính tần số góc tự nhiên w0
  const l_m = legLength_cm / 100;

  // Tính w0 = căn bậc hai của (g/l)
  const w0 = Math.sqrt(G / l_m);

  // Tính XCoM thực tế: Vị trí + (Vận tốc / w0)
  const xcomX_cm = x_com + vx / w0;
  const xcomY_cm = y_com + vy / w0;

  return { xcomX_cm, xcomY_cm };
};
