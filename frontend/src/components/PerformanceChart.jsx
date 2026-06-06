import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

export default function PerformanceChart({
  data
}) {
  return (
    <LineChart
      width={700}
      height={300}
      data={data}
    >
      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="question" />

      <YAxis domain={[0, 10]} />

      <Tooltip />

      <Line
        type="monotone"
        dataKey="score"
      />
    </LineChart>
  );
}