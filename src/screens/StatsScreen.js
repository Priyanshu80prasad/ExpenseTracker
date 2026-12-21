import { ScrollView, StyleSheet, Text, View } from "react-native";
import DonutChart, { CATEGORY_COLORS } from "../components/DonutChart";
import useTheme, { cardShadow } from "../theme";

export default function StatsScreen({ totals, total }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Category-wise Kharcha</Text>

      <DonutChart totals={totals} total={total} />

      {Object.keys(totals).map((cat) => {
        const percent = total > 0 ? (totals[cat] / total) * 100 : 0;
        return (
          <View key={cat} style={styles.card}>
            <View style={styles.row}>
              <View style={styles.left}>
                <View
                  style={[
                    styles.dot,
                    { backgroundColor: CATEGORY_COLORS[cat] ?? "#999" },
                  ]}
                />
                <Text style={styles.label}>{cat}</Text>
              </View>
              <Text style={styles.amount}>
                ₹ {totals[cat]} ({percent.toFixed(0)}%)
              </Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: 16 },
    heading: { fontSize: 20, fontWeight: "bold", color: colors.text },
    card: {
      backgroundColor: colors.card,
      padding: 14,
      borderRadius: 12,
      marginBottom: 10,
      ...cardShadow(colors),
    },
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    left: { flexDirection: "row", alignItems: "center" },
    dot: { width: 12, height: 12, borderRadius: 6, marginRight: 10 },
    label: { fontSize: 16, fontWeight: "600", color: colors.text },
    amount: { fontSize: 14, color: colors.subText },
  });
