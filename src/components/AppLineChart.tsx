// "use client";
// import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
// import {
//   ChartConfig,
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
// } from "./ui/chart";

// const chartData = [
//   { month: "January", desktop: 186, mobile: 80 },
//   { month: "February", desktop: 305, mobile: 200 },
//   { month: "March", desktop: 237, mobile: 120 },
//   { month: "April", desktop: 73, mobile: 190 },
//   { month: "May", desktop: 209, mobile: 130 },
//   { month: "June", desktop: 214, mobile: 140 },
// ];
// const chartConfig = {
//   desktop: {
//     label: "Desktop",
//     color: "indigo",
//   },
//   mobile: {
//     label: "Mobile",
//     color: "purple",
//   },
// } satisfies ChartConfig;

// const AppLineChart = () => {
//   return (
//     <ChartContainer config={chartConfig} className="mt-6">
//       <LineChart
//         accessibilityLayer
//         data={chartData}
//         margin={{
//           left: 12,
//           right: 12,
//         }}
//       >
//         <CartesianGrid vertical={false} />
//         <XAxis
//           dataKey="month"
//           tickLine={false}
//           axisLine={false}
//           tickMargin={8}
//           tickFormatter={(value) => value.slice(0, 3)}
//         />
//         <YAxis tickLine={false} axisLine={false} tickMargin={8} />
//         <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
//         <Line
//           dataKey="desktop"
//           type="monotone"
//           stroke="var(--color-desktop)"
//           strokeWidth={2}
//           dot={false}
//         />
//         <Line
//           dataKey="mobile"
//           type="monotone"
//           stroke="var(--color-mobile)"
//           strokeWidth={2}
//           dot={false}
//         />
//       </LineChart>
//     </ChartContainer>
//   );
// };

// export default AppLineChart;

"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";

// Define the transaction type to match Convex schema
interface Transaction {
  _id: string;
  userId: string;
  title: string;
  badge: string;
  image: string;
  count: number;
  date: number;
}

type AppLineChartProps = {
  userId: string;
};

const chartConfig = {
  count: {
    label: "Transaction Amount",
    color: "indigo",
  },
} satisfies ChartConfig;

const AppLineChart = ({ userId }: AppLineChartProps) => {
  const transactions = useQuery(api.transactions.getByUserId, { userId }) as
    | Transaction[]
    | null;

  // Transform transaction data for charting
  const chartData = transactions
    ? transactions.map((transaction) => ({
        date: new Date(transaction.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        count: transaction.count / 1000, // Convert to thousands for display
      }))
    : [];

  if (!transactions) {
    return <Skeleton className="w-full h-60 mt-6" />;
  }

  if (transactions.length === 0) {
    return (
      <div className="h-60 flex items-center justify-center mt-6">
        <p className="text-muted-foreground">No transaction data available.</p>
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="mt-6">
      <LineChart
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
          tickFormatter={(value) => value}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value}K`}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Line
          dataKey="count"
          type="monotone"
          stroke="var(--color-count)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  );
};

export default AppLineChart;
