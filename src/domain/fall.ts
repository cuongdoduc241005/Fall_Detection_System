// src/domain/fall.ts

export const detectFallRisk = (
  distance_cm: number,
  emgRMS: number,
  bosRadius: number = 15, // Bán kính mặt chân đế (15cm)
) => {
  // 1. Trọng tâm đã văng hẳn ra NGOÀI mặt chân đế (> 15cm)
  if (distance_cm > bosRadius) {
    if (emgRMS < 50) {
      // Cơ bắp yếu, không đủ lực níu lại
      return "DANGER"; // 🔴 Báo Đỏ (Sắp ngã)
    } else {
      // Cơ bắp đang gồng cực mạnh để tự cứu
      // return "WARNING"; // 🟡 Báo Vàng (Nguy cơ)
    }
  }

  // 2. Trọng tâm vẫn ở TRONG mặt chân đế, nhưng ĐÃ TIẾN SÁT MÉP (> 80% bán kính)
  // Tính ra là khoảng 12cm - 15cm
  if (distance_cm > bosRadius * 0.8) {
    // Dù cơ gồng hay không, việc lảo đảo sát mép cũng là tín hiệu cảnh báo
    // return "WARNING"; // 🟡 Báo Vàng (Nguy cơ)
  }

  // 3. Trọng tâm an toàn ở giữa trọng tâm
  return "SAFE";
};
