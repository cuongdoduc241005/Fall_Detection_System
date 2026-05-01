// Giả lập tính toán vị trí Trọng tâm ngoại suy (XCoM) dựa trên gia tốc
// Công thức thực tế: x + (vx / w0)
export const calculateXCoM = (ax: number, ay: number) => {
  // Mock logic: Biến đổi gia tốc thành tọa độ XCoM giả lập trên màn hình
  const xcomX = 50 + ax * 10;
  const xcomY = 50 + ay * 10;
  return { xcomX, xcomY };
};
