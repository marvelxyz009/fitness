import { DayMeal, FOOD_PRICE_TABLE } from "@/constants/fitnessPlan";

export interface ShoppingItem {
  ingredient: string;
  totalAmount: number;
  unit: string;
  estimatedPrice: number;
}

function extractIngredients(
  meal: DayMeal
): Array<{ ingredient: string; amount: number; unit: string }> {
  const items = [
    ...meal.breakfast,
    ...meal.lunch,
    ...meal.dinner,
    ...(meal.snack1930 ?? []),
    ...(meal.postWorkout ?? []),
  ];
  return items
    .filter((i) => i.ingredient && i.ingredientAmount > 0)
    .map((i) => ({
      ingredient: i.ingredient,
      amount: i.ingredientAmount,
      unit: i.ingredientUnit,
    }));
}

export function generateWeeklyShoppingList(meals: DayMeal[]): ShoppingItem[] {
  const accumulated: Record<string, { totalAmount: number; unit: string }> = {};

  meals.forEach((meal) => {
    extractIngredients(meal).forEach(({ ingredient, amount, unit }) => {
      if (!accumulated[ingredient]) {
        accumulated[ingredient] = { totalAmount: 0, unit };
      }
      accumulated[ingredient].totalAmount += amount;
    });
  });

  return Object.entries(accumulated)
    .filter(([, v]) => v.totalAmount > 0)
    .map(([ingredient, { totalAmount, unit }]) => {
      const priceRef = FOOD_PRICE_TABLE[ingredient];
      let estimatedPrice = 0;
      if (priceRef) {
        const ratio = totalAmount / priceRef.standardAmount;
        estimatedPrice = Math.ceil(ratio) * priceRef.pricePerUnit;
      }
      return { ingredient, totalAmount, unit, estimatedPrice };
    })
    .sort((a, b) => b.estimatedPrice - a.estimatedPrice);
}

export function getWeeklyShoppingTotal(items: ShoppingItem[]): number {
  return items.reduce((sum, i) => sum + i.estimatedPrice, 0);
}

export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
}

export function formatAmount(amount: number, unit: string): string {
  if (unit === "g" && amount >= 1000) return `${(amount / 1000).toFixed(1)}kg`;
  if (unit === "ml" && amount >= 1000) return `${(amount / 1000).toFixed(1)}L`;
  if (unit === "quả" || unit === "hũ" || unit === "lát") return `${amount} ${unit}`;
  return `${amount}${unit}`;
}
