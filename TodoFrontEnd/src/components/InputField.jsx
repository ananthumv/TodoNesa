export default function InputField({
  label,
  error,
  as = "input",
  ...props
}) {
  const Component = as === "textarea" ? "textarea" : "input";

  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <Component
        {...props}
        className={`
          w-full
          px-4 py-3
          rounded-xl
          border
          text-gray-900
          placeholder-gray-400
          leading-relaxed
          resize-none
          focus:outline-none
          focus:ring-4 focus:ring-blue-200
          ${error ? "border-red-500" : "border-gray-300"}
        `}
      />

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
