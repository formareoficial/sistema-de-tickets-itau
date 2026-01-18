import { SubHeader } from "@/components/sub-header";
import { Button } from "@/components/ui/button";
import { TICKETS_DATA } from "@/data";
import type { TicketStatusValue } from "@/enums/ticket-status";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { EmptyTicket } from "./empty-ticket";
import { FilterFields } from "./filter-fields";
import { TicketCard } from "./ticket-card";

export function TicketsPage() {
  const [ticketQuery, setTicketQuery] = useState("");
  const [ticketTypeSelect, setTicketTypeSelect] = useState<
    TicketStatusValue | "all"
  >("all");

  const filteredTickets = () => {
    const query = ticketQuery.toLowerCase();

    return TICKETS_DATA.filter((ticket) => {
      const matchSearch =
        ticket.title.toLowerCase().includes(query) ||
        ticket.ticketId.toLowerCase().includes(query);

      const matchType =
        ticketTypeSelect === "all" ||
        ticket.status === Number(ticketTypeSelect);

      return matchSearch && matchType;
    });
  };

  return (
    <div className="space-y-4">
      <SubHeader title="Tickets">
        <Button asChild>
          <Link to="/tickets/new">
            <Plus className="size-4" /> Novo Ticket
          </Link>
        </Button>
      </SubHeader>

      <main className="flex-1 space-y-6">
        <FilterFields
          setQuery={setTicketQuery}
          query={ticketQuery}
          setTypeSelect={setTicketTypeSelect}
          typeSelect={ticketTypeSelect}
        />

        <div className="flex flex-col gap-4">
          {filteredTickets().length > 0 ? (
            filteredTickets().map((ticket) => (
              <div
                key={ticket.ticketId}
                className="transition-all hover:translate-x-1"
              >
                <TicketCard ticket={ticket} />
              </div>
            ))
          ) : (
            <EmptyTicket />
          )}
        </div>
      </main>
    </div>
  );
}
