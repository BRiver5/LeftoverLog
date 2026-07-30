import { useCallback, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, Trash2 } from "lucide-react-native";
import { useTheme } from "../src/theme";
import { ScreenHeader } from "../src/components/ScreenHeader";
import { Card } from "../src/components/Card";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { EmptyState } from "../src/components/EmptyState";
import { BottomNav } from "../src/components/BottomNav";
import { addLeftover, listActive, resolveLeftover, type Leftover } from "../src/data/leftovers";
import { freshnessLabel } from "../src/lib/freshness";
import { CATEGORIES, iconForCategory } from "../src/lib/categories";

export default function FridgeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState<Leftover[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].key);
  const [shelfLife, setShelfLife] = useState(4);

  const load = useCallback(() => {
    listActive().then(setItems);
  }, []);

  useFocusEffect(load);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ flex: 1, paddingTop: insets.top + theme.spacing.lg, paddingHorizontal: theme.spacing.lg }}>
        <ScreenHeader title="Fridge" subtitle="Track what's inside, waste less." />

        <View style={{ flexDirection: "row", marginBottom: theme.spacing.sm }}>
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            const selected = category === c.key;
            return (
              <Pressable
                key={c.key}
                onPress={() => setCategory(c.key)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: theme.radius.sm,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: theme.spacing.xs,
                  backgroundColor: selected ? theme.colors.accent : theme.colors.surfaceAlt,
                }}
              >
                <Icon size={18} color={selected ? theme.colors.onAccent : theme.colors.inkMuted} />
              </Pressable>
            );
          })}
        </View>

        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="What's leftover?"
          placeholderTextColor={theme.colors.inkFaint}
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.sm,
            color: theme.colors.ink,
            marginBottom: theme.spacing.md,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: theme.spacing.lg,
          }}
        >
          <Text style={{ color: theme.colors.inkMuted, ...theme.typography.body }}>Good for {shelfLife} days</Text>
          <View style={{ flexDirection: "row", gap: theme.spacing.sm }}>
            <Pressable
              onPress={() => setShelfLife((d) => Math.max(1, d - 1))}
              style={{
                width: 32,
                height: 32,
                borderRadius: theme.radius.sm,
                borderWidth: 1,
                borderColor: theme.colors.border,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: theme.colors.ink }}>–</Text>
            </Pressable>
            <Pressable
              onPress={() => setShelfLife((d) => d + 1)}
              style={{
                width: 32,
                height: 32,
                borderRadius: theme.radius.sm,
                borderWidth: 1,
                borderColor: theme.colors.border,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: theme.colors.ink }}>+</Text>
            </Pressable>
          </View>
        </View>

        <PrimaryButton
          label="Add to fridge"
          onPress={async () => {
            if (!title.trim()) return;
            await addLeftover({ title: title.trim(), category, shelfLifeDays: shelfLife });
            setTitle("");
            setShelfLife(4);
            load();
          }}
        />

        <View style={{ marginTop: theme.spacing.lg, flex: 1 }}>
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <EmptyState title="Fridge is empty" description="Add your first leftover above." />
            }
            renderItem={({ item }) => {
              const Icon = iconForCategory(item.category);
              const fresh = freshnessLabel(item.use_by_at);
              const toneColor =
                fresh.tone === "overdue"
                  ? theme.colors.danger
                  : fresh.tone === "today" || fresh.tone === "soon"
                    ? theme.colors.accent
                    : theme.colors.inkMuted;
              return (
                <Card style={{ marginBottom: theme.spacing.sm, flexDirection: "row", alignItems: "center" }}>
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: theme.radius.sm,
                      backgroundColor: theme.colors.surfaceAlt,
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: theme.spacing.md,
                    }}
                  >
                    <Icon size={18} color={theme.colors.ink} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: theme.colors.ink, ...theme.typography.subtitle }}>{item.title}</Text>
                    <Text style={{ color: toneColor, ...theme.typography.caption, marginTop: 2 }}>
                      {fresh.text}
                    </Text>
                  </View>
                  <Pressable
                    onPress={() => resolveLeftover(item.id, "eaten").then(load)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: theme.radius.pill,
                      backgroundColor: theme.colors.accent,
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: theme.spacing.sm,
                    }}
                  >
                    <Check size={18} color={theme.colors.onAccent} />
                  </Pressable>
                  <Pressable
                    onPress={() => resolveLeftover(item.id, "tossed").then(load)}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: theme.radius.pill,
                      borderWidth: 1,
                      borderColor: theme.colors.border,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Trash2 size={18} color={theme.colors.inkMuted} />
                  </Pressable>
                </Card>
              );
            }}
          />
        </View>
      </View>
      <BottomNav />
    </View>
  );
}
