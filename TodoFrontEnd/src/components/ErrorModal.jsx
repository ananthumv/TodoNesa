export default function ErrorModal({ message, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 max-w-sm w-full">
        <h2 className="text-lg font-bold text-red-600 mb-2">Error</h2>
        <p className="mb-4">{message}</p>
        <button
          onClick={onClose}
          className="w-full bg-red-600 text-white py-2 rounded-xl"
        >
          Close
        </button>
      </div>
    </div>
  );
}
