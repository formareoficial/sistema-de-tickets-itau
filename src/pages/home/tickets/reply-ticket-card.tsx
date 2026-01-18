import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IMAGES } from "@/constants/images";
import { cn } from "@/lib/utils";
import type { ReplyTicket } from "@/types/ticket";
import { format } from "date-fns";

interface ReplyTicketCardProps {
  ticket: ReplyTicket;
}

export function ReplyTicketCard({ ticket }: ReplyTicketCardProps) {
  return (
    <div
      data-company={ticket.isCompanyResponse}
      className="border rounded-lg p-4 space-y-2 bg-secondary/30 data-[company=true]:border-l-4 data-[company=true]:border-l-primary data-[company=true]:bg-primary/5"
    >
      <div className="flex items-center gap-3">
        {ticket.isCompanyResponse ? (
          <div className="flex items-center gap-2">
            <img
              src={IMAGES.ItauLogo}
              alt="Itaú"
              className="size-6 shrink-0 object-contain"
            />
            <span className="font-bold text-sm text-foreground">Itaú</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Avatar className="size-6">
              <AvatarImage src={ticket.userImageUrl} className="object-cover" />
              <AvatarFallback className="text-[10px]">
                {ticket.userInitials}
              </AvatarFallback>
            </Avatar>
            <span className="font-bold text-sm text-foreground">
              {ticket.username}
            </span>
          </div>
        )}
        <span className="font-medium text-[10px] text-muted-foreground ml-auto">
          {format(ticket.createdAt, "HH:mm")}
        </span>
      </div>
      <p
        className={cn(
          "text-sm leading-relaxed text-muted-foreground",
          ticket.isCompanyResponse && "text-foreground font-medium"
        )}
      >
        {ticket.replyMessage}
      </p>
    </div>
  );
}
