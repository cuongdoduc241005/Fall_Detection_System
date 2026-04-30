import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFallAlert } from "../src/hooks/use-fall-alert";
import { useMqtt } from "../src/hooks/use-mqtt";

export default function RootLayout() {
  useMqtt(); // Khởi chạy kết nối MQTT
  useFallAlert(); // Khởi chạy logic AI cảnh báo ngã

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen
          name="modal"
          options={{ presentation: "transparentModal" }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
