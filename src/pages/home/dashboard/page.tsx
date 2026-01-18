import { SubHeader } from "@/components/sub-header";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Plus, PlusCircle, Tickets } from "lucide-react";
import { Link } from "react-router-dom";
import { StatsCard } from "./stats-card";
import { TicketsChart } from "./tickets-chart";

export function DashboardPage() {
  return (
    <div className="space-y-4">
      <SubHeader title="Visão geral">
        <Button asChild>
          <Link to="/tickets/new">
            <Plus /> Novo Ticket
          </Link>
        </Button>
      </SubHeader>

      <div className="mb-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total de tickets"
          value="892"
          icon={<Tickets className="size-6" />}
          trend={{ value: 5, isPositive: false }}
          color="info"
        />

        <StatsCard
          title="Tickets novos"
          value="142"
          icon={<PlusCircle className="size-6" />}
          trend={{ value: 12, isPositive: true }}
        />

        <StatsCard
          title="Tickets em andamento"
          value="3847"
          icon={<Clock className="size-6" />}
          trend={{ value: 23, isPositive: true }}
          color="warning"
        />

        <StatsCard
          title="Tickets resolvidos"
          value="1294"
          icon={<CheckCircle className="size-6" />}
          trend={{ value: 8, isPositive: true }}
          color="success"
        />
      </div>

      <TicketsChart />
    </div>
  );
}
