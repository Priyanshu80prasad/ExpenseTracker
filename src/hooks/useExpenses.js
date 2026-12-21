import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEY, BUDGET_KEY, CATEGORIES } from "../constants";
import { monthKey, normalizeDate, toISO } from "../utils/date";

export default function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [month, setMonth] = useState(monthKey(toISO(new Date())));

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved !== null) {
          const parsed = JSON.parse(saved).map((item) => ({
            ...item,
            date: normalizeDate(item.date),
          }));
          setExpenses(parsed);
        }
        const savedBudget = await AsyncStorage.getItem(BUDGET_KEY);
        if (savedBudget !== null) setBudget(Number(savedBudget));
      } catch (error) {
        console.log("Load error:", error);
      } finally {
        setIsLoaded(true);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses)).catch((e) =>
      console.log("Save error:", e),
    );
  }, [expenses, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(BUDGET_KEY, String(budget)).catch((e) =>
      console.log("Budget save error:", e),
    );
  }, [budget, isLoaded]);

  const addExpense = ({ title, amount, category, date }) => {
    const newExpense = {
      id: Date.now().toString(),
      title,
      amount,
      category,
      date,
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const updateExpense = (id, { title, amount, category, date }) => {
    setExpenses((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, title, amount, category, date } : item,
      ),
    );
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  // Sirf selected mahine ke expenses, nayi date upar
  const monthExpenses = expenses
    .filter((item) => monthKey(item.date) === month)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  const total = monthExpenses.reduce((sum, item) => sum + item.amount, 0);

  const initialTotals = {};
  CATEGORIES.forEach((c) => (initialTotals[c] = 0));

  const totals = monthExpenses.reduce((acc, item) => {
    const cat = item.category ?? "Other";
    acc[cat] = (acc[cat] ?? 0) + item.amount;
    return acc;
  }, initialTotals);

  return {
    expenses,
    monthExpenses,
    month,
    setMonth,
    budget,
    setBudget,
    total,
    totals,
    addExpense,
    updateExpense,
    deleteExpense,
  };
}
