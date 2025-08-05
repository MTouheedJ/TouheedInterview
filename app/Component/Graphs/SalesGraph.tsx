"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

type SalesGraphProps = {
  salesPerMonth: {
    month: string;
    sales: number;
  }[];
};

const getQuarterFromMonth = (month: string) => {
  const q1 = ["January", "February", "March"];
  const q2 = ["April", "May", "June"];
  const q3 = ["July", "August", "September"];
  const q4 = ["October", "November", "December"];

  if (q1.includes(month)) return "Q1";
  if (q2.includes(month)) return "Q2";
  if (q3.includes(month)) return "Q3";
  return "Q4";
};

const getQuarterlySales = (salesPerMonth: any[]) => {
  const quarters: Record<string, number> = { Q1: 0, Q2: 0, Q3: 0, Q4: 0 };

  salesPerMonth.forEach(({ month, sales }) => {
    const quarter = getQuarterFromMonth(month);
    quarters[quarter] += sales;
  });

  return Object.entries(quarters).map(([quarter, total]) => ({
    quarter,
    sales: total,
  }));
};

const getPercentageChange = (current: number, previous: number) => {
  if (previous === 0) return "+0%";
  const change = ((current - previous) / previous) * 100;
  const symbol = change >= 0 ? "+" : "-";
  return `${symbol}${Math.abs(change)}%`;
};

const SalesGraph = ({ salesPerMonth }: SalesGraphProps) => {
  const quarterlyData = getQuarterlySales(salesPerMonth);
  const lastQ = quarterlyData[3].sales;
  const prevQ = quarterlyData[2].sales;
  const change = getPercentageChange(lastQ, prevQ);
  const totalSales = salesPerMonth.reduce((prev, sale) => prev + sale.sales, 0);

  return (
    <div className="w-full max-w-xs border border-gray-50 p-4 rounded shadow">
      <p>${totalSales}</p>
      <div className="text-sm text-gray-500 mb-2">
        Last Quarter{" "}
        <span
          className={change.startsWith("+") ? "text-green-600" : "text-red-600"}
        >
          {change}
        </span>
      </div>

      <ResponsiveContainer width="100%" height={120}>
        <BarChart data={quarterlyData}>
          <XAxis dataKey="quarter" />
          <YAxis hide />
          <Tooltip />
          <Bar dataKey="sales">
            {quarterlyData.map((_, index) => (
              <Cell key={index} fill="#d1d5db" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesGraph;
