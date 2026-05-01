import { ENV } from "@/src/config/env";
import { generateMockData } from "./mock-generator";

export const sensorClient = {
  subscribe: (cb: (data: any) => void) => {
    if (ENV.IS_MOCK_MODE) {
      const id = setInterval(() => {
        const data = generateMockData();
        cb(data);
      }, 100); // ✅ 10Hz ổn định

      return () => clearInterval(id); // ✅ đúng chuẩn
    }

    // TODO: MQTT sau này
    return () => {};
  },
};
