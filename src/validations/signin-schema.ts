import z from "zod";

export const SigninSchema = z.object({
  email: z.email("E-mail inválido."),
  password: z.string().trim().min(1, "A senha é obrigatória"),
});
