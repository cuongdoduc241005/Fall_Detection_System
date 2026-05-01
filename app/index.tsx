import { SafeAreaView } from "react-native-safe-area-context";
import { BentoGrid } from "../src/components/bento/BentoGrid";
import { useFallAlert } from "../src/hooks/useFallAlert";
import { useSensorStream } from "../src/hooks/useSensorStream";

export default function MainScreen() {
  // 1. Khởi chạy luồng nghe dữ liệu ngầm
  useSensorStream();
  // 2. Bật còi cảnh báo lắng nghe trạng thái
  useFallAlert();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <BentoGrid />
    </SafeAreaView>
  );
}
