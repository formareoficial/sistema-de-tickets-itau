import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { TicketStatus } from "@/components/ui/ticket-status";
import { IMAGES } from "@/constants/images";
import { TICKET_TYPE_SELECT } from "@/constants/ticket-config";
import type { Ticket } from "@/types/ticket";
import { format } from "date-fns";
import { MessageCircle } from "lucide-react";
import { Activity, useState } from "react";
import { Link } from "react-router-dom";
import { ReplyTicketCard } from "./reply-ticket-card";

interface TicketCardProps {
  ticket: Ticket;
}

export function TicketCard({ ticket }: TicketCardProps) {
  const [openReplies, setOpenReplies] = useState(false);

  const firtsThreeReplies =
    ticket.replies &&
    ticket.replies.filter((c) => !c.isCompanyResponse).slice(0, 3);

  const hasReplyCompany =
    ticket.replies && ticket.replies.some((c) => c.isCompanyResponse);

  const sortByCompanyResponses = ticket.replies?.sort(
    (a, b) => Number(b.isCompanyResponse) - Number(a.isCompanyResponse)
  );

  return (
    <div className="border bg-card rounded-xl p-4 pb-2 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2.5">
          <TicketStatus variant={ticket.status} />
          <h4 className="font-bold text-foreground">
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

      <div className="my-4">
        <span className="font-semibold text-[10px] uppercase tracking-wider text-muted-foreground">
          Postado às {format(ticket.createdAt, "HH:mm")}
        </span>
        <h3 className="text-base font-bold my-1">{ticket.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {ticket.description}
        </p>
      </div>

      <Separator />

      <div className="flex items-center justify-between gap-4 mt-2">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            disabled={!ticket.replies?.length}
            onClick={() => setOpenReplies(!openReplies)}
          >
            <MessageCircle />
            <span className="text-xs">{ticket.replies?.length ?? "0"}</span>
          </Button>

          <Activity mode={firtsThreeReplies ? "visible" : "hidden"}>
            <div className="flex -space-x-2">
              {firtsThreeReplies?.map((c) => (
                <Avatar key={c.id} className="size-6 ring-2 ring-card">
                  <AvatarImage src={c.userImageUrl} className="object-cover" />
                  <AvatarFallback className="text-[10px]">
                    {c.userInitials}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>
          </Activity>

          <Activity mode={hasReplyCompany ? "visible" : "hidden"}>
            <Separator orientation="vertical" className="h-4! mx-1" />
            <div className="bg-primary/10 dark:bg-primary/30 p-1.5 rounded-full">
              <img
                src={IMAGES.ItauLogo}
                alt="Itaú"
                className="size-5 shrink-0 object-cover"
              />
            </div>
          </Activity>
        </div>

        <Button
          asChild
          variant="outline"
          size="sm"
          className="hover:bg-primary! bg-transparent! hover:text-white border-primary text-primary"
        >
          <Link to={`/tickets/${ticket.ticketId}`}>Abrir Ticket</Link>
        </Button>
      </div>

      <Activity mode={ticket.replies && openReplies ? "visible" : "hidden"}>
        <Separator className="my-4" />
        <div className="space-y-3 mb-4">
          {sortByCompanyResponses?.map((replyTicket) => (
            <ReplyTicketCard key={replyTicket.id} ticket={replyTicket} />
          ))}
        </div>
      </Activity>
    </div>
  );
}
