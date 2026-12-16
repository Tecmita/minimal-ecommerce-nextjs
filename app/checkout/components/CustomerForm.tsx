"use client";

import type { CustomerInfo } from "@/app/features/orders/order.type";

interface CustomerFormProps {
  customer: CustomerInfo;
  onChange: (field: keyof CustomerInfo, value: string) => void;
}
