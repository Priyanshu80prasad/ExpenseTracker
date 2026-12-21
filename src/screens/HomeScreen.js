import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ExpenseItem from "../components/ExpenseItem";
import { CATEGORIES } from "../constants";
import {
  formatDisplay,
  monthKey,
  monthLabel,
  shiftMonth,
  toISO,
} from "../utils/date";
import useTheme, { cardShadow } from "../theme";

export default function HomeScreen({
  monthExpenses,
  month,
  setMonth,
  budget,
  setBudget,
  total,
  deleteExpense,
  navigation,
}) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [budgetInput, setBudgetInput] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const currentMonth = monthKey(toISO(new Date()));
  const canGoNext = month < currentMonth;

  const saveBudget = () => {
    if (
      budgetInput.trim() === "" ||
      isNaN(Number(budgetInput)) ||
      Number(budgetInput) <= 0
    ) {
      Alert.alert("Error", "Valid budget daalo");
      return;
    }
    setBudget(Number(budgetInput));
    setBudgetInput("");
  };

  const handleDelete = (id) => {
    const item = monthExpenses.find((e) => e.id === id);
    Alert.alert("Delete expense", `"${item?.title}" ko delete karna hai?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteExpense(id),
      },
    ]);
  };

  const handleEdit = (id) => navigation.navigate("Add", { id });

  const percent = budget > 0 ? Math.min((total / budget) * 100, 100) : 0;
  const remaining = budget - total;
  const isOver = budget > 0 && total > budget;

  const visibleExpenses = monthExpenses.filter((item) => {
    const matchesCategory =
      filter === "All" || (item.category ?? "Other") === filter;
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <View style={styles.monthRow}>
        <Pressable onPress={() => setMonth(shiftMonth(month, -1))} hitSlop={12}>
          <Ionicons name="chevron-back" size={26} color={colors.primary} />
        </Pressable>
        <Text style={styles.monthText}>{monthLabel(month)}</Text>
        <Pressable
          onPress={() => canGoNext && setMonth(shiftMonth(month, 1))}
          hitSlop={12}
        >
          <Ionicons
            name="chevron-forward"
            size={26}
            color={canGoNext ? colors.primary : colors.border}
          />
        </Pressable>
      </View>

      <View style={styles.budgetCard}>
        <Text style={styles.totalLabel}>Is mahine ka kharcha</Text>
        <Text style={styles.total}>₹ {total}</Text>

        {budget === 0 ? (
          <Text style={styles.budgetText}>Monthly budget set karo</Text>
        ) : (
          <>
            <Text style={styles.budgetText}>Monthly budget: ₹ {budget}</Text>
            <View style={styles.barBg}>
              <View
                style={[
                  styles.barFill,
                  { width: `${percent}%` },
                  isOver && styles.barOver,
                ]}
              />
            </View>
            <Text style={[styles.budgetLeft, isOver && styles.leftOver]}>
              {isOver
                ? `₹ ${-remaining} zyada kharch ho gaya!`
                : `₹ ${remaining} bacha hai`}
            </Text>
          </>
        )}
        <View style={styles.budgetInputRow}>
          <TextInput
            style={[styles.input, styles.budgetInput]}
            placeholder="Budget amount"
            placeholderTextColor={colors.subText}
            keyboardType="numeric"
            value={budgetInput}
            onChangeText={setBudgetInput}
          />
          <Button title="Set" color={colors.primary} onPress={saveBudget} />
        </View>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Search expense..."
        placeholderTextColor={colors.subText}
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.chipRow}>
        {["All", ...CATEGORIES].map((cat) => (
          <Pressable
            key={cat}
            onPress={() => setFilter(cat)}
            style={[styles.chip, filter === cat && styles.chipActive]}
          >
            <Text
              style={[styles.chipText, filter === cat && styles.chipTextActive]}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={visibleExpenses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseItem
            id={item.id}
            title={item.title}
            amount={item.amount}
            category={item.category ?? "Other"}
            date={formatDisplay(item.date)}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {monthExpenses.length === 0
              ? "Is mahine koi expense nahi hai"
              : "Koi match nahi mila"}
          </Text>
        }
      />
    </View>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 16 },
    monthRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    monthText: { fontSize: 18, fontWeight: "bold", color: colors.text },
    budgetCard: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 14,
      marginBottom: 14,
      ...cardShadow(colors),
    },
    totalLabel: { fontSize: 12, color: colors.subText },
    total: {
      fontSize: 28,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 10,
    },
    budgetText: { fontSize: 14, color: colors.text, marginBottom: 8 },
    barBg: {
      height: 10,
      backgroundColor: colors.track,
      borderRadius: 5,
      overflow: "hidden",
    },
    barFill: { height: 10, backgroundColor: colors.success },
    barOver: { backgroundColor: colors.danger },
    budgetLeft: { fontSize: 12, color: colors.subText, marginTop: 6 },
    leftOver: { color: colors.danger, fontWeight: "bold" },
    budgetInputRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 12,
    },
    budgetInput: { flex: 1, marginBottom: 0, marginRight: 8 },
    input: {
      backgroundColor: colors.card,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      padding: 10,
      marginBottom: 10,
    },
    chipRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
    chip: {
      paddingVertical: 6,
      paddingHorizontal: 14,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.primary,
      marginRight: 8,
      marginBottom: 8,
      backgroundColor: colors.card,
    },
    chipActive: { backgroundColor: colors.primary },
    chipText: { color: colors.primary },
    chipTextActive: { color: colors.card },
    empty: { textAlign: "center", marginTop: 20, color: colors.subText },
  });
