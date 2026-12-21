import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, G } from "react-native-svg";
import useTheme from "../theme";

const SIZE = 180;
const STROKE = 24;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const CATEGORY_COLORS = {
  Food: "#ff7043",
  Travel: "#42a5f5",
  Other: "#ab47bc",
};

export default function DonutChart({ totals, total }) {
  const { colors } = useTheme();

  let offset = 0;

  return (
    <View style={styles.wrap}>
      <Svg width={SIZE} height={SIZE}>
        <G rotation="-90" origin={`${SIZE / 2}, ${SIZE / 2}`}>
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={colors.track}
            strokeWidth={STROKE}
            fill="none"
          />
          {total > 0 &&
            Object.keys(totals).map((cat) => {
              const length = (totals[cat] / total) * CIRCUMFERENCE;
              const circle = (
                <Circle
                  key={cat}
                  cx={SIZE / 2}
                  cy={SIZE / 2}
                  r={RADIUS}
                  stroke={CATEGORY_COLORS[cat] ?? "#999"}
                  strokeWidth={STROKE}
                  fill="none"
                  strokeDasharray={`${length} ${CIRCUMFERENCE - length}`}
                  strokeDashoffset={-offset}
                />
              );
              offset += length;
              return circle;
            })}
        </G>
      </Svg>
      <View style={styles.center}>
        <Text style={[styles.centerLabel, { color: colors.subText }]}>
          Total
        </Text>
        <Text style={[styles.centerAmount, { color: colors.text }]}>
          ₹ {total}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center", marginVertical: 16 },
  center: { position: "absolute", alignItems: "center" },
  centerLabel: { fontSize: 12 },
  centerAmount: { fontSize: 20, fontWeight: "bold" },
});
