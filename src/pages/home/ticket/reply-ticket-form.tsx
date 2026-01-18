import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { ReplyTicketSchema } from "@/validations/reply-ticket-schema";
import type { ReplyTicketSchemaType } from "@/validations/schemas-types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function ReplyTicketForm() {
  const navigate = useNavigate();

  const form = useForm<ReplyTicketSchemaType>({
    resolver: zodResolver(ReplyTicketSchema),
    defaultValues: {
      replyMessage: "",
    },
  });

  const { formState } = form;

  const onSubmit = async (data: ReplyTicketSchemaType) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(data);
    navigate("/tickets");
    toast.success("Tickect respondido com sucesso!");
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 grid">
        <FormField
          control={form.control}
          name="replyMessage"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Resposta ao Ticket</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Digite a sua responta aqui..."
                  className="resize-none h-24"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="ml-auto"
          disabled={formState.isSubmitting}
        >
          {formState.isSubmitting && <Spinner />}
          {formState.isSubmitting ? "Enviando..." : "Enviar resposta"}
        </Button>
      </form>
    </Form>
  );
}
