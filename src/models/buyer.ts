export type BuyerLang = "en" | "te";

export type BuyerBusinessType =
  | "Individual trader"
  | "Seafood wholesaler"
  | "Processing company"
  | "Exporter"
  | "Retail distributor"
  | "Procurement agent";

export interface CropTraceabilityRecord {
  species: string;
  doc: number;
  latestSamplingDate: string;
  avgBodyWeightG: number;
  estCountPerKg: number;
  growthRecordsAvailable: boolean;
  waterQualityShared: boolean;
  waterSummary: {
    ph: number;
    doMgL: number;
    salinityPpt: number;
    tempC: number;
  };
  labReportUploaded: boolean;
  labReportName?: string;
}

export interface HarvestListing {
  id: string;
  farmName: string;
  pondLabel: string;
  farmerName: string;
  district: string;
  state: string;
  verified: boolean;
  verificationTags: string[];
  species: string;
  estQuantityKg: number;
  minOrderKg: number;
  estCountPerKg: number;
  avgWeightG: number;
  doc: number;
  harvestType: "Partial" | "Final";
  expectedHarvestDate: string; // YYYY-MM-DD
  harvestDateLabel: string;
  expectedPricePerKg: number;
  collectionMethod: "Buyer pickup" | "Agreed delivery";
  paymentPreference: string;
  validUntil: string;
  imageUrl: string;
  estTransportCost: number;
  estHandlingCost: number;
  reliabilityScore: number; // e.g. 96%
  traceability: CropTraceabilityRecord;
}

export interface SizePricePoint {
  date: string;
  price: number;
}

export interface SizePriceQuote {
  countPerKg: number;
  label: string;
  approxWeight: string;
  priceRange: string;
  latestPrice: number;
  changePct: string;
  highlighted?: boolean;
  trend: SizePricePoint[];
}

export type OfferStatus =
  | "Pending"
  | "Accepted"
  | "Countered"
  | "Rejected"
  | "Expired";

export interface OfferRevision {
  id: string;
  actor: "Buyer" | "Farmer";
  timestamp: string;
  pricePerKg: number;
  quantityKg: number;
  note: string;
}

export interface BuyerOffer {
  id: string;
  listingId: string;
  farmName: string;
  district: string;
  pondLabel: string;
  species: string;
  countPerKg: number;
  requiredCountRange: string;
  quantityKg: number;
  offeredPricePerKg: number;
  transportPaidBy: "Buyer" | "Farmer" | "Split";
  transportCharges: number;
  sellerDeductions: number;
  buyerHandlingCharges: number;
  paymentTerms: string;
  collectionDate: string;
  quantityTolerance: string;
  qualityRequirements: string;
  rejectionConditions: string;
  deductionBreakdown: string;
  offerExpiry: string;
  additionalTerms: string;
  grossValue: number;
  farmerNetRealization: number;
  buyerLandedCost: number;
  effectiveCostPerKg: number;
  status: OfferStatus;
  createdAt: string;
  revisions: OfferRevision[];
}

export interface PurchaseRequirement {
  id: string;
  species: string;
  requiredQuantityKg: number;
  minCountPerKg: number;
  maxCountPerKg: number;
  minPricePerKg: number;
  maxPricePerKg: number;
  preferredLocations: string[];
  requiredByDate: string;
  purchaseType: "Multiple farms accepted" | "Single farm";
  paymentTerms: string;
  collectionMethod: "Buyer pickup" | "Farmer delivery";
  notes: string;
  status: "Open" | "Matched" | "Fulfilled";
  createdAt: string;
}

export type OrderStage =
  | "Offer accepted"
  | "Purchase order confirmed"
  | "Harvest scheduled"
  | "Shrimp collected"
  | "Quality and weight confirmed"
  | "Payment completed";

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  offerId: string;
  listingId: string;
  farmName: string;
  district: string;
  species: string;
  countPerKg: number;
  agreedQuantityKg: number;
  actualHarvestedKg?: number;
  acceptedQuantityKg?: number;
  rejectedQuantityKg?: number;
  agreedPricePerKg: number;
  collectionDate: string;
  grossValue: number;
  buyerCharges: number;
  finalPayableAmount: number;
  paidAmount: number;
  pendingAmount: number;
  dueDate: string;
  stage: OrderStage;
  statusBadge: "In Transit" | "Scheduled" | "Collection scheduled" | "Completed";
  transporter?: string;
  vehicleNumber?: string;
  invoiceNumber: string;
  qualityNotes: string;
}

export interface PaymentRecord {
  id: string;
  orderNumber: string;
  farmName: string;
  amount: number;
  method: "Bank Transfer" | "UPI" | "NEFT / RTGS" | "Cash";
  referenceId: string;
  paidDate: string;
  status: "Paid" | "Pending";
}

export interface BuyerBusinessProfile {
  businessName: string;
  buyerType: BuyerBusinessType;
  email: string;
  businessAddress: string;
  state: string;
  district: string;
  gstin: string;
  businessRegistration: string;
  fssaiLicense: string;
  mpedaRegistration: string;
  preferredCount: string;
  typicalPurchaseQtyKg: number;
  preferredDistricts: string[];
  paymentPreference: string;
  verifiedDocs: string[];
}

export interface BuyerNotificationItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Offer" | "Harvest" | "Order" | "Payment";
  read: boolean;
  timeLabel: string;
  href: string;
}

export interface MonthlyProcurementStat {
  month: string;
  volumeKg: number;
  avgLandedCostPerKg: number;
}

export interface CountShareStat {
  name: string;
  quantityKg: number;
  color: string;
}

export interface BuyerWorkspaceState {
  profile: BuyerBusinessProfile;
  savedListingIds: string[];
  offers: BuyerOffer[];
  requirements: PurchaseRequirement[];
  orders: PurchaseOrder[];
  payments: PaymentRecord[];
  notifications: BuyerNotificationItem[];
}
