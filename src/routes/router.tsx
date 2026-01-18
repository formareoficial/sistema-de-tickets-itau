import { BaseLayout } from "@/layouts/base-layout";
import { SigninPage } from "@/pages/auth/signin/page";
import { CreateTicketPage } from "@/pages/home/create-ticket/page";
import { DashboardPage } from "@/pages/home/dashboard/page";
import { TicketPage } from "@/pages/home/ticket/page";
import { TicketsPage } from "@/pages/home/tickets/page";
import { BrowserRouter, Route, Routes } from "react-router-dom";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BaseLayout />}>
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/tickets/new" element={<CreateTicketPage />} />
          <Route path="/tickets/:ticketId" element={<TicketPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Route>

        <Route path="/" element={<SigninPage />} />
      </Routes>
    </BrowserRouter>
  );
}
