type StatCardProps = {
  title: string;
  description: string;
  value: number | null;
  unit?: string;
};

export const StatCard = ({
  title,
  description,
  value,
  unit = "社",
}: StatCardProps) => {
  return (
    <div className="bg-white border border-gray-300 rounded-md shadow-sm overflow-hidden">
      <div className="bg-gray-100 border-b border-gray-300 px-4 py-2">
        <h3 className="text-sm font-bold text-gray-700">{title}</h3>
      </div>
      <div className="flex items-end justify-between px-4 py-4">
        <p className="text-sm text-gray-500 mb-2">{description}</p>
        <p className="text-2xl font-bold text-gray-900">
          {value === null ? "-" : value}
          <span className="text-base font-normal ml-1">{unit}</span>
        </p>
      </div>
    </div>
  );
};
