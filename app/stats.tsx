import { useCallback, useState } from "react";
import { Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../src/theme";
import { ScreenHeader } from "../src/components/ScreenHeader";
import { Card } from "../src/components/Card";
import { DonutChart } from "../src/components/DonutChart";
import { BarChart } from "../src/components/BarChart";
import { BottomNav } from "../src/components/BottomNav";
import { countByStatus, countAddedPerDay, listActive } from "../src/data/leftovers";

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [counts, setCounts] = useState({ eaten: 0, tossed: 0 });
  const [perDay, setPerDay] = useState<{ label: string; value: number }[]>([]);
  const [activeCount, setActiveCount] = useState(0);

  const load = useCallback(() => {
    countByStatus().then(setCounts);
    countAddedPerDay().then(setPerDay);
    listActive().then((items) => setActiveCount(items.length));
  }, []);

  useFocusEffect(load);

  const total = counts.eaten + counts.tossed;
  const eatenShare = total > 0 ? Math.round((counts.eaten / total) * 100) : 0;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ flex: 1, paddingTop: insets.top + theme.spacing.lg, paddingHorizontal: theme.spacing.lg }}>
        <ScreenHeader title="Stats" subtitle="How much you save vs. waste." />

        <View style={{ flexDirection: "row", gap: theme.spacing.sm, marginBottom: theme.spacing.lg }}>
          <Card style={{ flex: 1, alignItems: "center" }}>
            <Text style={{ color: theme.colors.ink, ...theme.typography.title }}>{activeCount}</Text>
            <Text style={{ color: theme.colors.inkMuted, ...theme.typography.caption }}>In fridge</Text>
          </Card>
          <Card style={{ flex: 1, alignItems: "center" }}>
            <Text style={{ color: theme.colors.success, ...theme.typography.title }}>{counts.eaten}</Text>
            <Text style={{ color: theme.colors.inkMuted, ...theme.typography.caption }}>Eaten</Text>
          </Card>
          <Card style={{ flex: 1, alignItems: "center" }}>
            <Text style={{ color: theme.colors.danger, ...theme.typography.title }}>{counts.tossed}</Text>
            <Text style={{ color: theme.colors.inkMuted, ...theme.typography.caption }}>Tossed</Text>
          </Card>
        </View>

        <Card style={{ alignItems: "center", marginBottom: theme.spacing.lg }}>
          <Text style={{ color: theme.colors.ink, ...theme.typography.subtitle, marginBottom: theme.spacing.md }}>
            Eaten vs. tossed
          </Text>
          {total > 0 ? (
            <View style={{ alignItems: "center" }}>
              <DonutChart
                segments={[
                  { value: counts.eaten, color: theme.colors.success },
                  { value: counts.tossed, color: theme.colors.danger },
                ]}
              />
              <Text
                style={{
                  color: theme.colors.inkMuted,
                  ...theme.typography.body,
                  marginTop: theme.spacing.md,
                }}
              >
                {eatenShare}% eaten
              </Text>
            </View>
          ) : (
            <Text style={{ color: theme.colors.inkFaint, ...theme.typography.body }}>
              Resolve a few leftovers to see this chart.
            </Text>
          )}
        </Card>

        <Card>
          <Text style={{ color: theme.colors.ink, ...theme.typography.subtitle, marginBottom: theme.spacing.md }}>
            Added this week
          </Text>
          <BarChart data={perDay} color={theme.colors.accent} />
        </Card>
      </View>
      <BottomNav />
    </View>
  );
}
