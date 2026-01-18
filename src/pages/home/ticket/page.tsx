import { SubHeader } from "@/components/sub-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TicketStatus } from "@/components/ui/ticket-status";
import { TICKET_TYPE_SELECT } from "@/constants/ticket-config";
import { TICKETS_DATA } from "@/data";
import { format } from "date-fns";
import { ChevronLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ReplyTicketForm } from "./reply-ticket-form";

export function TicketPage() {
  const navigate = useNavigate();
  const { ticketId } = useParams<{ ticketId: string }>();

  const ticket = TICKETS_DATA.find((t) => t.ticketId === ticketId);

  if (!ticketId || !ticket) {
    navigate("/tickets");
    toast("Ops. Não encontramos este ticket", {
      description: "Tente pesquisar pelo ticket para encontrá-lo.",
    });
    return null;
  }

  const handleOnBack = () => {
    navigate("/tickets");
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Button size="icon-sm" variant="outline" onClick={handleOnBack}>
          <ChevronLeft />
        </Button>
        <SubHeader title="Detalhes do Ticket" />
      </div>
      <main className="border rounded-xl p-5 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-secondary pb-4">
          <div className="flex items-center flex-wrap gap-3">
            <TicketStatus variant={ticket.status} />
            <h4 className="font-bold text-lg text-foreground tracking-tight">
              Ticket - {ticket.ticketId}
            </h4>
            <Badge
              variant="secondary"
              className="font-medium bg-primary/10 text-primary"
            >
              {TICKET_TYPE_SELECT[ticket.ticketType]}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Avatar className="size-7">
              <AvatarImage src={ticket.userImageUrl} alt={ticket.username} />
              <AvatarFallback>{ticket.userInitials}</AvatarFallback>
            </Avatar>
            <span className="text-muted-foreground text-sm font-medium">
              {ticket.username}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-primary rounded-full" />
            <span className="font-semibold text-[11px] text-muted-foreground uppercase tracking-widest">
              Abertura em {format(ticket.createdAt, "dd/MM/yyyy 'às' HH:mm")}
            </span>
          </div>

          <h2 className="font-bold text-2xl text-foreground tracking-tight">
            {ticket.title}
          </h2>

          <p className="m-2 leading-relaxed whitespace-pre-line">
            {ticket.description}
          </p>
        </div>

        <div className="pt-4 border-t">
          <ReplyTicketForm />
        </div>
      </main>
    </div>
  );
}
