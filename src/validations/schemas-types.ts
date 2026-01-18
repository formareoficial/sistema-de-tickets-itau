import type z from "zod";
import type { CreateTicketSchema } from "./create-ticket-schema";
import type { ReplyTicketSchema } from "./reply-ticket-schema";
import type { SigninSchema } from "./signin-schema";

export type CreateTicketSchemaType = z.infer<typeof CreateTicketSchema>;
export type ReplyTicketSchemaType = z.infer<typeof ReplyTicketSchema>;
export type SigninSchemaType = z.infer<typeof SigninSchema>;
