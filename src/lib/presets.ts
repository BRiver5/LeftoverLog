// Готовые продукты на быстрый выбор в один тап — вместо того чтобы печатать
// одно и то же название каждый раз. category ссылается на ключи из categories.ts.
export type Preset = { title: string; category: string; days: number };

export const PRESETS: Preset[] = [
  { title: "Pizza", category: "other", days: 4 },
  { title: "Rice", category: "other", days: 5 },
  { title: "Pasta", category: "other", days: 4 },
  { title: "Soup", category: "soup", days: 4 },
  { title: "Salad", category: "salad", days: 2 },
  { title: "Sandwich", category: "sandwich", days: 2 },
  { title: "Milk", category: "dairy", days: 7 },
  { title: "Cheese", category: "dairy", days: 10 },
  { title: "Chicken", category: "meat", days: 3 },
  { title: "Steak", category: "meat", days: 3 },
  { title: "Cake", category: "dessert", days: 5 },
  { title: "Fruit salad", category: "fruit", days: 3 },
  { title: "Stir fry", category: "other", days: 4 },
  { title: "Bread", category: "other", days: 5 },
];
