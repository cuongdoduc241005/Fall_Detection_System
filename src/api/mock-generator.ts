let t = 0;

export const generateMockData = () => {
  t += 0.1;

  return {
    imu_ax: Math.sin(t) * 0.5,
    imu_ay: Math.cos(t) * 0.5,
    emg_rms: Math.abs(Math.sin(t)) * 100,
  };
};
