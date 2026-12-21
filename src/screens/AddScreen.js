import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { CATEGORIES } from "../constants";
import { formatDisplay, fromISO, toISO } from "../utils/date";
import useTheme from "../theme";

export default function AddScreen({
  expenses,
  addExpense,
  updateExpense,
  navigation,
  route,
}) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const editingId = route.params?.id ?? null;

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    if (editingId === null) return;
    const item = expenses.find((e) => e.id === editingId);
    if (!item) return;
    setTitle(item.title);
    setAmount(String(item.amount));
    setCategory(item.category ?? "Other");
    setDate(fromISO(item.date));
  }, [editingId]);

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date());
    navigation.setParams({ id: undefined });
  };

  const saveExpense = () => {
    if (title.trim() === "" || amount.trim() === "" || isNaN(Number(amount))) {
      Alert.alert("Error", "Title aur valid amount daalo");
      return;
    }
    const data = {
      title: title.trim(),
      amount: Number(amount),
      category,
      date: toISO(date),
    };
    console.log("SAVING:", data);
    if (editingId === null) addExpense(data);
    else updateExpense(editingId, data);

    resetForm();
    navigation.navigate("Home");
  };

  const onDateChange = (event, selected) => {
    setShowPicker(false);
    if (event.type === "set" && selected) setDate(selected);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {editingId === null ? "Naya Expense" : "Expense Edit Karo"}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Expense title (e.g. Chai)"
        placeholderTextColor={colors.subText}
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder="Amount"
        placeholderTextColor={colors.subText}
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <Pressable style={styles.input} onPress={() => setShowPicker(true)}>
        <Text style={{ color: colors.text }}>
          📅 {formatDisplay(toISO(date))}
        </Text>
      </Pressable>
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          maximumDate={new Date()}
          onChange={onDateChange}
        />
      )}

      <View style={styles.chipRow}>
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat}
            onPress={() => setCategory(cat)}
            style={[styles.chip, category === cat && styles.chipActive]}
          >
            <Text
              style={[
                styles.chipText,
                category === cat && styles.chipTextActive,
              ]}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </View>

      <Button
        title={editingId === null ? "Add Expense" : "Update Expense"}
        color={colors.primary}
        onPress={saveExpense}
      />
      {editingId !== null && (
        <View style={styles.cancelWrap}>
          <Button
            title="Cancel"
            color={colors.subText}
            onPress={() => {
              resetForm();
              navigation.navigate("Home");
            }}
          />
        </View>
      )}
    </View>
  );
}

const getStyles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 16 },
    heading: {
      fontSize: 20,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 16,
    },
    input: {
      backgroundColor: colors.card,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      padding: 12,
      marginBottom: 10,
    },
    chipRow: { flexDirection: "row", flexWrap: "wrap", marginBottom: 16 },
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
    cancelWrap: { marginTop: 8 },
  });
