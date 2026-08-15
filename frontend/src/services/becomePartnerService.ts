import { apiClient } from "@/config/apiClient";
import type { BecomePartner, BecomePartnerFormData } from "@/interfaces/becomePartner.types";

export function fetchBecomePartner(): Promise<BecomePartner> {
  return apiClient<BecomePartner>("/admin/become-partner");
}

export function updateBecomePartner(data: BecomePartnerFormData): Promise<BecomePartner> {
  return apiClient<BecomePartner>("/admin/become-partner", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}