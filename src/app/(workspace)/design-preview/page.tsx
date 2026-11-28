
import { Inbox } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

import StatusBadge from "@/components/common/StatusBadge";
import PriorityBadge from "@/components/common/PriorityBadge";
import UserAvatar from "@/components/common/UserAvatar";
import EmptyState from "@/components/common/EmptyState";
import LoadingState from "@/components/common/LoadingState";

import { TICKET_STATUS_OPTIONS, TICKET_PRIORITY_OPTIONS } from "@/constants/ticket.constants";

export default function DesignPreviewPage() {
  return (
    <div className="page-container space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Design System</h1>
        <p className="mt-1 text-sm text-muted-foreground">SupportFlow reusable component preview.</p>
      </div>

      <Card className="shadow-none">
        <CardContent className="space-y-4">
          <h2 className="text-base font-semibold">Ticket Status</h2>

          <div className="flex flex-wrap gap-3">
            {TICKET_STATUS_OPTIONS.map(({ value }) => (
              <StatusBadge key={value} status={value} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-none">
        <CardContent className="space-y-4">
          <h2 className="text-base font-semibold">Ticket Priority</h2>

          <div className="flex flex-wrap gap-3">
            {TICKET_PRIORITY_OPTIONS.map(({ value }) => (
              <PriorityBadge key={value} priority={value} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-none">
        <CardContent className="space-y-4">
          <h2 className="text-base font-semibold">User Avatars</h2>

          <div className="flex flex-wrap items-center gap-5">
            <UserAvatar name="Alex Morgan" availability="online" size="xl" />
            <UserAvatar name="Emily Davis" availability="busy" size="lg" />
            <UserAvatar name="James Lee" availability="away" size="md" />
            <UserAvatar name="Sarah Wilson" availability="offline" size="sm" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-none">
          <CardContent>
            <EmptyState icon={Inbox} title="No tickets found" description="Try changing your search query or clearing the applied filters." />
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardContent>
            <LoadingState title="Loading tickets" description="Preparing your support workspace..." />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
