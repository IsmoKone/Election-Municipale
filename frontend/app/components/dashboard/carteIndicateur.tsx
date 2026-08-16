type Props = {
  label: string;
  value: string;
  trend: string;
  light: string;
};

export default function KpiCard({
  label,
  value,
  trend,
  light,
}: Props) {
  return (
    <div className="bg-white rounded-2xl p-4 border">
      <div className="flex justify-between">
        <div className={`w-10 h-10 rounded-xl ${light}`} />

        <span className="text-xs font-bold">
          {trend}
        </span>
      </div>

      <h3 className="text-2xl font-bold mt-3">
        {value}
      </h3>

      <p className="text-sm text-gray-500">
        {label}
      </p>
    </div>
  );
}