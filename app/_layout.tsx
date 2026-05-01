// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* 1. Màn hình chính của app (Ví dụ: index.tsx) */}
      <Stack.Screen name="index" options={{ headerShown: false }} />

      {/* 2. Khai báo màn hình Modal cảnh báo */}
      <Stack.Screen
        name="modal"
        options={{
          presentation: "transparentModal", // Bật chế độ nền hiển thị xuyên thấu
          animation: "fade", // Hiệu ứng mờ dần cho đỡ giật
          headerShown: false, // Ẩn thanh tiêu đề trên cùng
          contentStyle: { backgroundColor: "transparent" }, // Ép nền ngoài cùng trong suốt tuyệt đối
        }}
      />
    </Stack>
  );
}
