import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

const chartData = [
  { date: "2025-04-01", tickets: 150 },
  { date: "2025-04-02", tickets: 180 },
  { date: "2025-04-03", tickets: 120 },
  { date: "2025-04-04", tickets: 260 },
  { date: "2025-04-05", tickets: 290 },
  { date: "2025-04-06", tickets: 340 },
  { date: "2025-04-07", tickets: 180 },
  { date: "2025-04-08", tickets: 320 },
  { date: "2025-04-09", tickets: 110 },
  { date: "2025-04-10", tickets: 190 },
  { date: "2025-04-11", tickets: 350 },
  { date: "2025-04-12", tickets: 210 },
  { date: "2025-04-13", tickets: 380 },
  { date: "2025-04-14", tickets: 220 },
  { date: "2025-04-15", tickets: 170 },
  { date: "2025-04-16", tickets: 190 },
  { date: "2025-04-17", tickets: 360 },
  { date: "2025-04-18", tickets: 410 },
  { date: "2025-04-19", tickets: 180 },
  { date: "2025-04-20", tickets: 150 },
  { date: "2025-04-21", tickets: 200 },
  { date: "2025-04-22", tickets: 170 },
  { date: "2025-04-23", tickets: 230 },
  { date: "2025-04-24", tickets: 290 },
  { date: "2025-04-25", tickets: 250 },
  { date: "2025-04-26", tickets: 130 },
  { date: "2025-04-27", tickets: 420 },
  { date: "2025-04-28", tickets: 180 },
  { date: "2025-04-29", tickets: 240 },
  { date: "2025-04-30", tickets: 380 },
  { date: "2025-05-01", tickets: 220 },
  { date: "2025-05-02", tickets: 310 },
  { date: "2025-05-03", tickets: 190 },
  { date: "2025-05-04", tickets: 420 },
  { date: "2025-05-05", tickets: 390 },
  { date: "2025-05-06", tickets: 520 },
  { date: "2025-05-07", tickets: 300 },
  { date: "2025-05-08", tickets: 210 },
  { date: "2025-05-09", tickets: 180 },
  { date: "2025-05-10", tickets: 330 },
  { date: "2025-05-11", tickets: 270 },
  { date: "2025-05-12", tickets: 240 },
  { date: "2025-05-13", tickets: 160 },
  { date: "2025-05-14", tickets: 490 },
  { date: "2025-05-15", tickets: 380 },
  { date: "2025-05-16", tickets: 400 },
  { date: "2025-05-17", tickets: 420 },
  { date: "2025-05-18", tickets: 350 },
  { date: "2025-05-19", tickets: 180 },
  { date: "2025-05-20", tickets: 230 },
  { date: "2025-05-21", tickets: 140 },
  { date: "2025-05-22", tickets: 120 },
  { date: "2025-05-23", tickets: 290 },
  { date: "2025-05-24", tickets: 220 },
  { date: "2025-05-25", tickets: 250 },
  { date: "2025-05-26", tickets: 170 },
  { date: "2025-05-27", tickets: 460 },
  { date: "2025-05-28", tickets: 190 },
  { date: "2025-05-29", tickets: 130 },
  { date: "2025-05-30", tickets: 280 },
  { date: "2025-05-31", tickets: 230 },
  { date: "2025-06-01", tickets: 200 },
  { date: "2025-06-02", tickets: 410 },
  { date: "2025-06-03", tickets: 160 },
  { date: "2025-06-04", tickets: 380 },
  { date: "2025-06-05", tickets: 140 },
  { date: "2025-06-06", tickets: 250 },
  { date: "2025-06-07", tickets: 370 },
  { date: "2025-06-08", tickets: 320 },
  { date: "2025-06-09", tickets: 480 },
  { date: "2025-06-10", tickets: 200 },
  { date: "2025-06-11", tickets: 150 },
  { date: "2025-06-12", tickets: 420 },
  { date: "2025-06-13", tickets: 130 },
  { date: "2025-06-14", tickets: 380 },
  { date: "2025-06-15", tickets: 350 },
  { date: "2025-06-16", tickets: 310 },
  { date: "2025-06-17", tickets: 520 },
  { date: "2025-06-18", tickets: 170 },
  { date: "2025-06-19", tickets: 290 },
  { date: "2025-06-20", tickets: 450 },
  { date: "2025-06-21", tickets: 210 },
  { date: "2025-06-22", tickets: 270 },
  { date: "2025-06-23", tickets: 530 },
  { date: "2025-06-24", tickets: 180 },
  { date: "2025-06-25", tickets: 190 },
  { date: "2025-06-26", tickets: 380 },
  { date: "2025-06-27", tickets: 490 },
  { date: "2025-06-28", tickets: 200 },
  { date: "2025-06-29", tickets: 160 },
  { date: "2025-06-30", tickets: 400 },
];

const chartConfig = {
  totalTickets: {
    label: "Total de Tickets",
  },
  tickets: {
    label: "Total de Tickets",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

export function TicketsChart() {
  const totalTickets = chartData
    .reduce((acc, curr) => acc + curr.tickets, 0)
    .toLocaleString();

  return (
    <Card className="py-0 overflow-hidden">
      <CardHeader className="flex flex-col items-stretch border-b p-0! sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:py-01!">
          <CardTitle>Visão geral de tickets</CardTitle>
          <CardDescription>
            Exibindo o total de tickets dos últimos 3 meses.
          </CardDescription>
        </div>
        <div className="bg-muted/50 relative flex flex-col justify-center gap-1 px-6 py-4 sm:border-l sm:px-8 sm:py-6">
          <span className="text-muted-foreground text-xs">
            {chartConfig.tickets.label}
          </span>
          <span className="text-lg leading-none font-bold sm:text-3xl">
            {totalTickets}
          </span>
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-62.5 w-full"
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                return format(new Date(value), "dd MMM", {
                  locale: ptBR,
                });
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  nameKey="totalTickets"
                  labelFormatter={(value) => {
                    return format(new Date(value), "d MMM yyyy", {
                      locale: ptBR,
                    });
                  }}
                />
              }
            />
            <Bar dataKey="tickets" fill="var(--color-tickets)" />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
