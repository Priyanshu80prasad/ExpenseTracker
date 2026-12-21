import { Button, StyleSheet, Text, View } from "react-native";
import useTheme, { cardShadow } from "../theme";

export default function ExpenseItem({
  id,
  title,
  amount,
  category,
  date,
  onDelete,
  onEdit,
}) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>
          {category} • {date}
        </Text>
        <Text style={styles.amount}>₹ {amount}</Text>
      </View>
      <View style={styles.buttons}>
        <Button
          title="Edit"
          color={colors.primary}
          onPress={() => onEdit(id)}
        />
        <View style={styles.gap} />
        <Button
          title="Delete"
          color={colors.danger}
          onPress={() => onDelete(id)}
        />
      </View>
    </View>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: colors.card,
      padding: 14,
      marginBottom: 10,
      borderRadius: 12,
      ...cardShadow(colors),
    },
    info: { flex: 1 },
    buttons: { flexDirection: "row", alignItems: "center" },
    gap: { width: 8 },
    title: { fontSize: 16, fontWeight: "600", color: colors.text },
    meta: { fontSize: 12, color: colors.subText, marginTop: 2 },
    amount: {
      fontSize: 15,
      color: colors.success,
      fontWeight: "600",
      marginTop: 4,
    },
  });
