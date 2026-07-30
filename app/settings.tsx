import { useEffect, useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../src/theme";
import { ScreenHeader } from "../src/components/ScreenHeader";
import { Card } from "../src/components/Card";
import { Toggle } from "../src/components/Toggle";
import { BottomNav } from "../src/components/BottomNav";
import { getSetting, setSetting } from "../src/data/settings";
import { requestNotificationPermission, scheduleDaily, cancelAll } from "../src/services/notifications";
import { getDb } from "../src/db/client";

const REMINDER_ID = "daily-fridge-check";
const REMINDER_HOUR = 18;

export default function SettingsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [remindersOn, setRemindersOn] = useState(false);

  useEffect(() => {
    getSetting("reminders_enabled").then((v) => setRemindersOn(v === "1"));
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <View style={{ flex: 1, paddingTop: insets.top + theme.spacing.lg, paddingHorizontal: theme.spacing.lg }}>
        <ScreenHeader title="Settings" />

        <Card
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: theme.spacing.md,
          }}
        >
          <View style={{ flex: 1, marginRight: theme.spacing.md }}>
            <Text style={{ color: theme.colors.ink, ...theme.typography.body }}>Daily reminder</Text>
            <Text style={{ color: theme.colors.inkMuted, ...theme.typography.caption }}>
              At {REMINDER_HOUR}:00, check what's in the fridge
            </Text>
          </View>
          <Toggle
            value={remindersOn}
            onValueChange={async (value) => {
              if (value) {
                const granted = await requestNotificationPermission();
                if (!granted) return;
                await scheduleDaily({
                  id: REMINDER_ID,
                  hour: REMINDER_HOUR,
                  minute: 0,
                  title: "LeftoverLog",
                  body: "Check the fridge for leftovers that need to be used soon.",
                });
              } else {
                await cancelAll();
              }
              await setSetting("reminders_enabled", value ? "1" : "0");
              setRemindersOn(value);
            }}
          />
        </Card>

        <Card style={{ marginBottom: theme.spacing.md }}>
          <Pressable
            onPress={() =>
              Alert.alert("Reset all data?", "Deletes every leftover and its history. This can't be undone.", [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Reset",
                  style: "destructive",
                  onPress: async () => {
                    const db = await getDb();
                    await db.execAsync("DELETE FROM leftovers;");
                  },
                },
              ])
            }
          >
            <Text style={{ color: theme.colors.danger, ...theme.typography.body }}>Reset all data</Text>
          </Pressable>
        </Card>

        <Text style={{ color: theme.colors.inkFaint, ...theme.typography.caption }}>
          LeftoverLog stores everything only on this device.
        </Text>
      </View>
      <BottomNav />
    </View>
  );
}
