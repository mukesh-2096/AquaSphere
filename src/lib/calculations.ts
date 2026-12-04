export interface HarvestSimulationInput {
  quantityKg: number;
  sellingPricePerKg: number;
  totalCropExpenses: number;
  sellerPaidCharges: number;
}

export interface HarvestSimulationResult {
  grossRevenue: number;
  totalExpensesAndCharges: number;
  estimatedNetProfit: number;
  profitMarginPct: number;
  productionCostPerKg: number;
  breakEvenSellingPricePerKg: number;
  expenseSharePct: number;
  profitSharePct: number;
}

export const DEFAULT_SIMULATION_INPUT: HarvestSimulationInput = {
  quantityKg: 1500,
  sellingPricePerKg: 425,
  totalCropExpenses: 445000,
  sellerPaidCharges: 8500,
};

export function calculateHarvestSimulation(
  input: HarvestSimulationInput
): HarvestSimulationResult {
  const qty = Math.max(1, input.quantityKg);
  const grossRevenue = qty * Math.max(0, input.sellingPricePerKg);
  const totalExpensesAndCharges =
    Math.max(0, input.totalCropExpenses) + Math.max(0, input.sellerPaidCharges);
  const estimatedNetProfit = grossRevenue - totalExpensesAndCharges;
  const profitMarginPct =
    grossRevenue > 0 ? (estimatedNetProfit / grossRevenue) * 100 : 0;
  const productionCostPerKg = Math.max(0, input.totalCropExpenses) / qty;
  const breakEvenSellingPricePerKg = totalExpensesAndCharges / qty;

  const totalBarBase = Math.max(grossRevenue, totalExpensesAndCharges, 1);
  const expenseSharePct = Math.min(
    100,
    Math.max(0, (totalExpensesAndCharges / totalBarBase) * 100)
  );
  const profitSharePct =
    estimatedNetProfit > 0
      ? Math.min(100 - expenseSharePct, (estimatedNetProfit / totalBarBase) * 100)
      : 0;

  return {
    grossRevenue,
    totalExpensesAndCharges,
    estimatedNetProfit,
    profitMarginPct,
    productionCostPerKg,
    breakEvenSellingPricePerKg,
    expenseSharePct,
    profitSharePct,
  };
}
