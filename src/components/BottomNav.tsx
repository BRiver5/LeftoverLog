import { Link, usePathname } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChartColumn, Refrigerator, ScrollText, Settings } from "lucide-react-native";
import { useTheme } from "../theme";

const TABS = [
  { href: "/", label: "Fridge", Icon: Refrigerator },
  { href: "/stats", label: "Stats", Icon: ChartColumn },
  { href: "/history", label: "History", Icon: ScrollText },
  { href: "/settings", label: "Settings", Icon: Settings },
] as const;

export function BottomNav() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();

  return (
    <View
      style={{
        flexDirection: "row",
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
        paddingTop: theme.spacing.sm,
        paddingBottom: insets.bottom + theme.spacing.sm,
      }}
    >
      {TABS.map(({ href, label, Icon }) => {
        const active = pathname === href;
        const color = active ? theme.colors.accent : theme.colors.inkFaint;
        return (
          <Link key={href} href={href} asChild>
            <Pressable style={{ flex: 1, alignItems: "center" }}>
              <Icon size={22} color={color} strokeWidth={active ? 2.4 : 2} />
              <Text
                style={{
                  fontSize: 11,
                  marginTop: 2,
                  color,
                  fontWeight: active ? "600" : "400",
                }}
              >
                {label}
              </Text>
            </Pressable>
          </Link>
        );
      })}
    </View>
  );
}
