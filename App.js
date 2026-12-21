import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import useExpenses from "./src/hooks/useExpenses";
import useTheme from "./src/theme";
import HomeScreen from "./src/screens/HomeScreen";
import AddScreen from "./src/screens/AddScreen";
import StatsScreen from "./src/screens/StatsScreen";

const Tab = createBottomTabNavigator();

const ICONS = {
  Home: { active: "home", inactive: "home-outline" },
  Add: { active: "add-circle", inactive: "add-circle-outline" },
  Stats: { active: "stats-chart", inactive: "stats-chart-outline" },
};

function Tabs() {
  const data = useExpenses();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icon = ICONS[route.name];
          return (
            <Ionicons
              name={focused ? icon.active : icon.inactive}
              size={size}
              color={color}
            />
          );
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.subText,
        tabBarLabelStyle: { fontSize: 12 },
        tabBarStyle: {
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom + 6,
          paddingTop: 6,
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
      })}
    >
      <Tab.Screen name="Home">
        {(props) => <HomeScreen {...props} {...data} />}
      </Tab.Screen>
      <Tab.Screen name="Add">
        {(props) => <AddScreen {...props} {...data} />}
      </Tab.Screen>
      <Tab.Screen name="Stats">
        {(props) => <StatsScreen {...props} {...data} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const { isDark } = useTheme();

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
        <StatusBar style={isDark ? "light" : "dark"} />
        <Tabs />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
