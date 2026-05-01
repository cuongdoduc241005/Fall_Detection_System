import { StyleSheet, View } from "react-native";
import { EMGCard } from "./EMGCard";
import { XComCard } from "./XComCard";

export const BentoGrid = () => {
  return (
    <View style={styles.container}>
      {/* 🔥 Card chính (focus) */}
      <View style={styles.mainCard}>
        <XComCard />
      </View>

      {/* 🔥 Card phụ */}
      <View style={styles.row}>
        <View style={styles.smallCard}>
          <EMGCard />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
  },

  mainCard: {
    flex: 3,
  },

  row: {
    flex: 2,
    flexDirection: "row",
    gap: 16,
  },

  smallCard: {
    flex: 1,
  },
});
