"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { getApiUrl } from "./urls";

export interface PublicPlan {
  id: string | number;
  name: string;
  monthly: number;
  discount: number;
  annual: number;
  annualDiscount: number;
  desc: string;
  limit: string;
  cta: string;
  highlight: boolean;
  badge?: string;
  features: string[];
}

export const FALLBACK_PLANS: PublicPlan[] = [
  {
    id: 1,
    name: "Standard",
    monthly: 99,
    discount: 0,
    annual: 0,
    annualDiscount: 0,
    desc: "Everything you need to run HR for a growing company.",
    limit: "Per active employee / month",
    cta: "Start 30-Day Free Trial",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Employee directory & profiles",
      "Geo-fenced attendance & shift rules",
      "Leave management & holiday calendars",
      "1-click payroll processing",
      "Statutory compliance (PF, ESI, PT, TDS)",
      "Reimbursements & approvals",
      "HR letters & offer management",
      "OTP passwordless authentication",
    ],
  },
  {
    id: 2,
    name: "Premium",
    monthly: 149,
    discount: 0,
    annual: 0,
    annualDiscount: 0,
    desc: "For scaling teams with multi-cycle payroll and granular RBAC.",
    limit: "Per active employee / month",
    cta: "Start 30-Day Free Trial",
    highlight: false,
    features: [
      "Everything in Standard",
      "Multiple payroll cycles & adjustments",
      "Department-wise policies & hierarchy",
      "Granular role-based access control",
      "Project timesheets & client billing",
      "GST-ready automated invoicing",
      "Dedicated onboarding support",
      "Priority SLA guarantee",
    ],
  },
];

interface ApiPlan {
  id: string | number;
  name: string;
  price: number | string;
  discount?: number | string;
  price_per_employee_annual?: number | string;
  annual_discount_percent?: number | string;
  description?: string;
  feature?: string[];
}

export function usePlans() {
  return useQuery<PublicPlan[]>({
    queryKey: ["public-plans"],
    queryFn: async () => {
      try {
        const response = await axios.get(`${getApiUrl()}/plans`, {
          timeout: 6000,
        });
        const data = response.data;
        const fetchedPlans: ApiPlan[] = Array.isArray(data)
          ? data
          : data?.data || [];
        const formattedPlans: PublicPlan[] = fetchedPlans
          .filter((p) => p.name !== "Free" && Number(p.price) > 0)
          .map((p) => ({
            id: p.id,
            name: p.name,
            monthly: Number(p.price),
            discount: Number(p.discount) || 0,
            annual: Number(p.price_per_employee_annual) || 0,
            annualDiscount: Number(p.annual_discount_percent) || 0,
            desc: p.description || "",
            limit: "Per active employee / month",
            cta: "Start 30-Day Free Trial",
            highlight: p.name === "Standard",
            badge: p.name === "Standard" ? "Most Popular" : undefined,
            features: Array.isArray(p.feature) ? p.feature : [],
          }));
        formattedPlans.sort((a, b) => a.monthly - b.monthly);
        return formattedPlans.length > 0 ? formattedPlans : FALLBACK_PLANS;
      } catch {
        return FALLBACK_PLANS;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
}
