# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

app/
┣ \_layout.tsx # Cấu hình gốc, khởi tạo Provider (nếu có) và Font chữ.
┣ index.tsx # Màn hình chính duy nhất (Dashboard).
┗ modal.tsx # Giao diện Modal hiển thị chi tiết (bật lên từ index).

src/
┣ config/
┃ ┣ env.ts # Biến môi trường: chứa cờ IS_MOCK_MODE = true/false.
┃ ┗ constants.ts # Cấu hình MQTT Broker (IP, Port), Ngưỡng sEMG, ...

┣ types/
┃ ┗ index.ts # Định nghĩa Type/Interface (IMU, sEMG, XCoMPayload).

┣ domain/ # 🔥 "BỘ NÃO" CORE: Hàm thuần túy, 0% React, 100% Toán học
┃ ┣ xcom.ts # Hàm: calculateXCoM(x, vx, w0) -> trả về vị trí xi.
┃ ┣ fall.ts # Hàm: detectFallRisk(xcom, bos, emgRMS) -> trả về enum Trạng thái.
┃ ┗ signal-sync.ts # Hàm: applyZOH() xử lý bù tần số giữa sEMG (50Hz) và IMU (100Hz).

┣ api/ # GIAO TIẾP DỮ LIỆU: Nơi đón data vào App
┃ ┣ mqtt.ts # Code thật: Kết nối MQTT Broker nhận Payload từ ESP32.
┃ ┣ mock-generator.ts # Code giả lập: Sinh data ảo (sin/cos) giống hệt lúc đi bộ/ngã.
┃ ┗ sensor-client.ts # ⚡ BỘ CHUYỂN MẠCH: Tự động gọi 'mqtt' hay 'mock' dựa vào env.ts.

┣ store/
┃ ┗ useAppStore.ts # Zustand: Lưu realtime data (Raw Sensor, XCoM Result, Fall Status).

┣ hooks/ # CẦU NỐI (ORCHESTRATOR): Nối API -> Domain -> Store -> UI
┃ ┣ useSensorStream.ts # Lắng nghe 'sensor-client', đưa data qua 'domain' tính, lưu vào 'store'.
┃ ┗ useFallAlert.ts # Theo dõi 'store', nếu Status = NGUY HIỂM -> Rung/Phát âm thanh.

┗ components/
┗ bento/ # GIAO DIỆN (UI): Chỉ lấy data từ Store và vẽ ra, không tính toán
┣ BentoGrid.tsx # Khung lưới layout Apple Style.
┣ EMGCard.tsx # Widget vẽ biểu đồ lực gồng cơ (sEMG RMS).
┣ XComCard.tsx # Widget vẽ hình chiếu XCoM và mặt chân đế (BoS).
┗ StatusCard.tsx # Widget báo An toàn (Xanh) / Cảnh báo (Đỏ).
