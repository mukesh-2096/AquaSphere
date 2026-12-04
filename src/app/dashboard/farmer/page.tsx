import { redirect } from "next/navigation";

export default function LegacyFarmerDashboardRedirect() {
  redirect("/farmer/dashboard");
}
