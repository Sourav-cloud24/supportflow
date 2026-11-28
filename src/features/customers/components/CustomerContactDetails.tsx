import { Mail, Phone, Building2, CalendarDays, type LucideIcon } from "lucide-react";

import CopyButton from "@/components/common/CopyButton";
import type { Customer } from "@/types/customer.type";

import { formatTicketDate } from "@/features/tickets/utils/ticket.utils";

interface CustomerContactDetailsProps {
  customer: Customer;
}

interface ContactField {
  label: string;
  value: string;
  icon: LucideIcon;
  copyable?: boolean;
}

export default function CustomerContactDetails({ customer }: CustomerContactDetailsProps) {
  const contactFields: ContactField[] = [
    { label: "Email Address", value: customer.email, icon: Mail, copyable: true },
    { label: "Phone Number", value: customer.phone, icon: Phone, copyable: true },
    { label: "Company", value: customer.company, icon: Building2 },
    { label: "Customer Since", value: formatTicketDate(customer.customerSince), icon: CalendarDays },
  ];

  return (
    <div className="space-y-4">
      {contactFields.map(({ label, value, icon: Icon, copyable }) => (
        <div key={label} className="flex items-start gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/60">
            <Icon className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.8} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-medium text-muted-foreground">
              {label}
            </p>

            <p className="mt-0.5 text-xs font-medium leading-5 [overflow-wrap:anywhere]">
              {value || "Not provided"}
            </p>
          </div>

          {copyable && value && (
            <CopyButton value={value} label={label.toLowerCase()} />
          )}
        </div>
      ))}
    </div>
  );
}