import { StyleSheet, View } from "react-native";
import { EMGCard } from "./EMGCard";
import { StatusCard } from "./StatusCard";
import { XComCard } from "./XComCard";

export const BentoGrid = () => {
  return (
    <View style={styles.container}>
      <StatusCard />
      <View style={styles.row}>
        <XComCard />
        <EMGCard />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 16 },
  row: { flexDirection: "row", gap: 16, flex: 1 },
});
