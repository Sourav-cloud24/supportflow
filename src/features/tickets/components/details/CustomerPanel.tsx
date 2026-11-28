"use client";

import { UserRound, Contact, ChartNoAxesColumn, History, Activity } from "lucide-react";

import EmptyState from "@/components/common/EmptyState";

import CustomerProfileHeader from "@/features/customers/components/CustomerProfileHeader";
import CustomerContactDetails from "@/features/customers/components/CustomerContactDetails";
import CustomerTicketStatistics from "@/features/customers/components/CustomerTicketStatistics";
import CustomerTicketHistory from "@/features/customers/components/CustomerTicketHistory";
import CustomerRecentActivity from "@/features/customers/components/CustomerRecentActivity";
import CustomerPanelSection from "@/features/customers/components/CustomerPanelSection";

import { useAppSelector } from "@/store/hooks";
import { selectCustomerProfile } from "@/store/selectors/customerSelectors";
import { useTicketActions } from "../../hooks/useTicketActions";

export default function CustomerPanel() {
  const { customer, statistics, previousTickets, recentActivity } = useAppSelector(selectCustomerProfile);
  const { handleSelectTicket } = useTicketActions();

  return (
    <section aria-label="Customer details" className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-card">
      {/* Panel Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-4">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold tracking-tight">
            Customer Details
          </h2>

          <p className="mt-1 text-[11px] text-muted-foreground">
            Profile and support history
          </p>
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/40">
          <UserRound className="h-4 w-4 text-muted-foreground" strokeWidth={1.8} />
        </div>
      </div>

      {/* Customer Information */}
      {customer ? (
        <div key={customer.customerId} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <CustomerProfileHeader customer={customer} />

          <CustomerPanelSection title="Contact Information" icon={Contact}>
            <CustomerContactDetails customer={customer} />
          </CustomerPanelSection>

          <CustomerPanelSection title="Support Statistics" icon={ChartNoAxesColumn}>
            <CustomerTicketStatistics statistics={statistics} />
          </CustomerPanelSection>

          <CustomerPanelSection title="Previous Tickets" icon={History} count={previousTickets.length}>
            <CustomerTicketHistory
              tickets={previousTickets}
              onSelectTicket={handleSelectTicket}
            />
          </CustomerPanelSection>

          <CustomerPanelSection title="Recent Customer Activity" icon={Activity} count={recentActivity.length}>
            <CustomerRecentActivity
              activities={recentActivity}
              onSelectTicket={handleSelectTicket}
            />
          </CustomerPanelSection>

          <div className="h-4" />
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto">
          <EmptyState
            icon={UserRound}
            title="No customer selected"
            description="Select a support ticket to view customer information and previous support history."
          />
        </div>
      )}

      {/* Panel Footer */}
      {customer && (
        <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-t border-border px-4 text-[10px] text-muted-foreground">
          <span>Customer Profile</span>
          <span className="truncate font-medium">{customer.customerId}</span>
        </div>
      )}
    </section>
  );
}