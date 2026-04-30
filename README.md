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

📦app - Routing & Màn hình chính của hệ thống (Sử dụng Expo Router)
┣ 📂(tabs) - Cấu hình thanh điều hướng bên dưới (Bottom Tab Navigation)
┃ ┣ 📜_layout.tsx - Cấu hình layout chung cho các màn hình tab.
┃ ┣ 📜index.tsx - Màn hình Dashboard: Lắp ghép Bento Grid hiển thị XCoM, BoS, RMS real-time[cite: 1, 2].
┃ ┣ 📜explore.tsx - Màn hình Lịch sử/Thiết bị: Quản lý kết nối 3 Node cảm biến và log sự kiện vấp ngã[cite: 1, 2].
┃ ┗ 📜settings.tsx - Cài đặt thông số thuật toán: Chiều dài chân (tính ω0), cân nặng, ngưỡng cảnh báo cơ[cite: 1].
┣ 📜modal.tsx - Màn hình khẩn cấp (Overlay): Bật lên chớp đỏ toàn màn hình khi AI phát hiện nguy cơ ngã[cite: 1, 2].
┗ 📜_layout.tsx - Root layout: Nơi khởi tạo Provider toàn cục (Bọc MQTT Client khởi chạy cùng App)[cite: 2].

📦src - Mã nguồn cốt lõi của ứng dụng
┣ 📂api - Tầng giao tiếp mạng
┃ ┗ 📜mqtt-client.ts - Class Singleton: Quản lý kết nối, tự động reconnect, subscribe/publish dữ liệu với Broker[cite: 2].
┃
┣ 📂components - Giao diện tái sử dụng
┃ ┣ 📂bento - Hệ thống UI trực quan hóa số liệu y khoa theo Apple Style[cite: 2]
┃ ┃ ┣ 📜bento-grid.tsx - Wrapper: Layout sắp xếp các widget thành lưới bo góc, đổ bóng[cite: 2].
┃ ┃ ┣ 📜xcom-widget.tsx - Biểu đồ động: Vẽ ranh giới Mặt chân đế (BoS) và tọa độ Trọng tâm ngoại suy (XCoM)[cite: 1].
┃ ┃ ┣ 📜emg-widget.tsx - Gauge/Thanh đo: Hiển thị công suất lực co cơ (RMS) và tỷ lệ mỏi cơ (MDF)[cite: 1].
┃ ┃ ┗ 📜status-card.tsx - Thẻ trạng thái màu: Cập nhật real-time trạng thái An toàn/Lảo đảo/Nguy cơ ngã[cite: 1].
┃ ┃
┃ ┗ 📂ui - UI Kit cơ bản (Độc lập với logic)[cite: 2]
┃ ┣ 📜collapsible.tsx - Component thu gọn/mở rộng nội dung văn bản.
┃ ┣ 📜icon-symbol.tsx - Component Render icon chung cho ứng dụng.
┃ ┣ 📜haptic-tab.tsx - Nút bấm tab có tích hợp hiệu ứng rung phản hồi (Haptics).
┃ ┣ 📜parallax-scroll-view.tsx - Giao diện cuộn với hiệu ứng Parallax mượt mà.
┃ ┣ 📜themed-text.tsx - Component Text tự động đổi màu theo Light/Dark mode.
┃ ┗ 📜... (Các file UI mặc định khác của hệ thống).
┃
┣ 📂constants - Hằng số cấu hình toàn cục
┃ ┣ 📜theme.ts - Định nghĩa mã màu (Đỏ cảnh báo, Cam nguy cơ, Xanh an toàn).
┃ ┗ 📜mqtt-topics.ts - Gom nhóm các topic MQTT (VD: `aiot/node_master/telemetry`) để tránh hard-code[cite: 2].
┃
┣ 📂hooks - Tách biệt logic tính toán AI & Cơ sinh học khỏi UI[cite: 2]
┃ ┣ 📜use-mqtt.ts - Lắng nghe payload MQTT trả về, parse JSON và lưu vào Store[cite: 2].
┃ ┣ 📜use-fall-alert.ts - Logic cốt lõi: Liên tục check XCoM > BoS + Cơ mỏi -> Kích hoạt Rung/Chuông và bật Modal[cite: 1].
┃ ┗ 📜use-theme-color.ts- Utility lấy màu sắc theo giao diện Sáng/Tối.
┃
┗ 📂store - Quản lý trạng thái bằng Zustand (Tối ưu hiệu năng re-render)[cite: 2]
┣ 📜use-sensor-store.ts - Lưu trữ data thô real-time từ ESP32 (Gia tốc, vận tốc, RMS, vị trí XCoM)[cite: 1, 2].
┗ 📜use-app-store.ts - Quản lý trạng thái tĩnh (Status kết nối MQTT, ID bệnh nhân, thông số chiều dài chân)[cite: 1, 2].
