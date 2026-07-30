import { useCallback, useState } from "react";
import { FlatList, Modal, Pressable, Text, TextInput, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, CirclePlus, Trash2, X } from "lucide-react-native";
import { useTheme } from "../src/theme";
import { ScreenHeader } from "../src/components/ScreenHeader";
import { Card } from "../src/components/Card";
import { PrimaryButton } from "../src/components/PrimaryButton";
import { EmptyState } from "../src/components/EmptyState";
import { BottomNav } from "../src/components/BottomNav";
import { addLeftover, listActive, resolveLeftover, type Leftover } from "../src/data/leftovers";
import { freshnessLabel } from "../src/lib/freshness";
import { CATEGORIES, iconForCategory } from "../src/lib/categories";
import { PRESETS } from "../src/lib/presets";

export default function FridgeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState<Leftover[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].key);
  const [shelfLife, setShelfLife] = useState(4);

  const load = useCallback(() => {
    listActive().then(setItems);
  }, []);

  useFocusEffect(load);

  const resetForm = () => {
    setTitle("");
    setCategory(CATEGORIES[0].key);
    setShelfLife(4);
  };

  const closeModal = () => {
    setModalOpen(false);
    resetForm();
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ flex: 1, paddingTop: insets.top + theme.spacing.lg, paddingHorizontal: theme.spacing.lg }}>
        <ScreenHeader title="Fridge" subtitle="Track what's inside, waste less." />

        <Pressable
          onPress={() => setModalOpen(true)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.colors.accent,
            borderRadius: theme.radius.pill,
            paddingVertical: theme.spacing.md,
            marginBottom: theme.spacing.lg,
            gap: theme.spacing.sm,
          }}
        >
          <CirclePlus size={20} color={theme.colors.onAccent} />
          <Text style={{ color: theme.colors.onAccent, ...theme.typography.subtitle }}>Add leftover</Text>
        </Pressable>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={<EmptyState title="Fridge is empty" description="Tap Add leftover above to start." />}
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
                  <Text style={{ color: toneColor, ...theme.typography.caption, marginTop: 2 }}>{fresh.text}</Text>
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
      <BottomNav />

      <Modal visible={modalOpen} animationType="slide" transparent onRequestClose={closeModal}>
        <View style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.35)" }}>
          <View
            style={{
              backgroundColor: theme.colors.background,
              borderTopLeftRadius: theme.radius.lg,
              borderTopRightRadius: theme.radius.lg,
              paddingTop: theme.spacing.lg,
              paddingHorizontal: theme.spacing.lg,
              paddingBottom: insets.bottom + theme.spacing.lg,
              maxHeight: "85%",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: theme.spacing.lg,
              }}
            >
              <Text style={{ color: theme.colors.ink, ...theme.typography.title }}>Add leftover</Text>
              <Pressable onPress={closeModal} hitSlop={12}>
                <X size={22} color={theme.colors.inkMuted} />
              </Pressable>
            </View>

            <Text style={{ color: theme.colors.inkMuted, ...theme.typography.label, marginBottom: theme.spacing.sm }}>
              QUICK PICK
            </Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm, marginBottom: theme.spacing.lg }}>
              {PRESETS.map((preset) => (
                <Pressable
                  key={preset.title}
                  onPress={async () => {
                    await addLeftover({ title: preset.title, category: preset.category, shelfLifeDays: preset.days });
                    load();
                    closeModal();
                  }}
                  style={{
                    paddingVertical: theme.spacing.sm,
                    paddingHorizontal: theme.spacing.md,
                    borderRadius: theme.radius.pill,
                    backgroundColor: theme.colors.surfaceAlt,
                  }}
                >
                  <Text style={{ color: theme.colors.ink, ...theme.typography.caption }}>{preset.title}</Text>
                </Pressable>
              ))}
            </View>

            <Text style={{ color: theme.colors.inkMuted, ...theme.typography.label, marginBottom: theme.spacing.sm }}>
              CUSTOM
            </Text>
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
              <Text style={{ color: theme.colors.inkMuted, ...theme.typography.body }}>
                Good for {shelfLife} days
              </Text>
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
                load();
                closeModal();
              }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}
