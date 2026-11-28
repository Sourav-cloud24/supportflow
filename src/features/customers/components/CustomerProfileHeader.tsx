import { Building2, UserRound } from "lucide-react";

import UserAvatar from "@/components/common/UserAvatar";
import CopyButton from "@/components/common/CopyButton";

import type { Customer } from "@/types/customer.type";

interface CustomerProfileHeaderProps {
  customer: Customer;
}

export default function CustomerProfileHeader({ customer }: CustomerProfileHeaderProps) {
  return (
    <div className="space-y-3 px-4 py-6 text-center">
      {/* Customer Avatar */}
      <div className="flex justify-center">
        <div className="rounded-full border border-primary/15 bg-primary/5 p-1.5">
          <UserAvatar name={customer.name} avatar={customer.avatar} size="xl" />
        </div>
      </div>

      {/* Customer Identity */}
      <div className="space-y-1">
        <h3 className="break-words text-base font-semibold tracking-tight">
          {customer.name}
        </h3>

        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span className="break-words">{customer.company || "Individual Customer"}</span>
        </div>
      </div>

      {/* Customer ID */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-muted/40 py-0.5 pl-2.5 pr-0.5">
          <UserRound className="h-3 w-3 text-muted-foreground" />

          <span className="text-[10px] font-medium text-muted-foreground">
            {customer.customerId}
          </span>

          <CopyButton value={customer.customerId} label="Customer ID" className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}