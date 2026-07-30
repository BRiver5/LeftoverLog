import { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../src/theme";
import { ScreenHeader } from "../src/components/ScreenHeader";
import { Card } from "../src/components/Card";
import { EmptyState } from "../src/components/EmptyState";
import { BottomNav } from "../src/components/BottomNav";
import { listHistory, countByStatus, type Leftover } from "../src/data/leftovers";
import { iconForCategory } from "../src/lib/categories";

export default function HistoryScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState<Leftover[]>([]);
  const [counts, setCounts] = useState({ eaten: 0, tossed: 0 });

  const load = useCallback(() => {
    listHistory().then(setItems);
    countByStatus().then(setCounts);
  }, []);

  useFocusEffect(load);

  const total = counts.eaten + counts.tossed;
  const eatenShare = total > 0 ? Math.round((counts.eaten / total) * 100) : 0;

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ flex: 1, paddingTop: insets.top + theme.spacing.lg, paddingHorizontal: theme.spacing.lg }}>
        <ScreenHeader title="History" />

        {total > 0 && (
          <Card style={{ marginBottom: theme.spacing.lg }}>
            <Text style={{ color: theme.colors.ink, ...theme.typography.title }}>{eatenShare}% eaten</Text>
            <Text style={{ color: theme.colors.inkMuted, ...theme.typography.caption, marginTop: 4 }}>
              {counts.eaten} eaten · {counts.tossed} tossed
            </Text>
            <View
              style={{
                height: 8,
                borderRadius: 4,
                backgroundColor: theme.colors.surfaceAlt,
                marginTop: theme.spacing.sm,
                flexDirection: "row",
                overflow: "hidden",
              }}
            >
              <View style={{ height: 8, width: `${eatenShare}%`, backgroundColor: theme.colors.success }} />
              <View style={{ height: 8, flex: 1, backgroundColor: theme.colors.danger }} />
            </View>
          </Card>
        )}

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <EmptyState title="No history yet" description="Items you eat or toss will show up here." />
          }
          renderItem={({ item }) => {
            const Icon = iconForCategory(item.category);
            const eaten = item.status === "eaten";
            return (
              <Card style={{ marginBottom: theme.spacing.sm, flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: theme.radius.sm,
                    backgroundColor: theme.colors.surfaceAlt,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: theme.spacing.sm,
                  }}
                >
                  <Icon size={16} color={theme.colors.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: theme.colors.ink, ...theme.typography.body }}>{item.title}</Text>
                  <Text style={{ color: theme.colors.inkMuted, ...theme.typography.caption }}>
                    {item.resolved_at ? new Date(item.resolved_at).toLocaleDateString() : ""}
                  </Text>
                </View>
                <Text
                  style={{
                    color: eaten ? theme.colors.success : theme.colors.danger,
                    ...theme.typography.label,
                  }}
                >
                  {eaten ? "Eaten" : "Tossed"}
                </Text>
              </Card>
            );
          }}
        />
      </View>
      <BottomNav />
    </View>
  );
}
