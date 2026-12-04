export type FarmerLang = "en" | "te";

export interface FarmOption {
  id: string;
  name: string;
  location: string;
  pondCount: number;
  activeCrops: number;
}

export interface WaterParameter {
  key: "ph" | "do" | "temp" | "salinity" | "ammonia" | "alkalinity";
  label: string;
  teLabel: string;
  value: number | null;
  unit: string;
  recordedAt: string;
  safeRange: string;
  status: "optimal" | "watch" | "alert" | "missing";
  trend: { label: string; value: number }[];
}

export interface GrowthPoint {
  day: string;
  doc: number;
  weightG: number;
}

export interface ExpenseSlice {
  name: string;
  teName: string;
  amount: number;
  color: string;
}

export interface PondCropRecord {
  id: string;
  farmId: string;
  farmName: string;
  pondName: string;
  cropCode: string;
  species: string;
  stockedDate: string;
  doc: number;
  plannedDays: number;
  avgWeightG: number;
  estCountPerKg: number;
  estBiomassKg: number;
  totalExpenses: number;
  status: "Active crop" | "Harvest ready";
  waterReadings: WaterParameter[];
  growthTrend: GrowthPoint[];
  expensesBreakdown: ExpenseSlice[];
}

export interface BuyerOfferRecord {
  id: string;
  buyerName: string;
  offeredPricePerKg: number;
  quantityKg: number;
  sellerPaidCharges: number;
  estimatedNetValue: number;
  paymentTerms: string;
  badge?: string;
}

export interface FarmActivityItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Water" | "Feed" | "Sampling" | "Marketplace" | "Expense";
  status: "Pending" | "Due today" | "Review offer" | "Done";
}

export type QuickActionType =
  | "water"
  | "feed"
  | "expense"
  | "growth"
  | "activity"
  | "harvest";
