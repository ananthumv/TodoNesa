const STATUS_CONFIG = {
  pending: { color: "bg-yellow-500", percent: "33%", label: "Pending" },
  "in-progress": { color: "bg-blue-500", percent: "66%", label: "In-Progress" },
  completed: { color: "bg-green-500", percent: "100%", label: "Completed" },
};

export default function StatusIndicator({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
        <span className={`w-2 h-2 rounded-full ${cfg.color}`} />
        {cfg.label}
      </div>

      <div className="h-2 bg-gray-200 rounded-full mt-2">
        <div
          className={`h-full rounded-full ${cfg.color}`}
          style={{ width: cfg.percent }}
        />
      </div>
    </div>
  );
}
