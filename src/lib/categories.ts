import { Soup, Salad, Sandwich, Milk, Drumstick, Cake, Apple, Package, type LucideIcon } from "lucide-react-native";

export const CATEGORIES: { key: string; label: string; icon: LucideIcon }[] = [
  { key: "soup", label: "Soup", icon: Soup },
  { key: "salad", label: "Salad", icon: Salad },
  { key: "sandwich", label: "Sandwich", icon: Sandwich },
  { key: "dairy", label: "Dairy", icon: Milk },
  { key: "meat", label: "Meat", icon: Drumstick },
  { key: "dessert", label: "Dessert", icon: Cake },
  { key: "fruit", label: "Fruit", icon: Apple },
  { key: "other", label: "Other", icon: Package },
];

export function iconForCategory(key: string): LucideIcon {
  return CATEGORIES.find((c) => c.key === key)?.icon ?? Package;
}
