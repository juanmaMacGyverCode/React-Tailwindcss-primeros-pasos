export default function Button({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-4 py-2 rounded-md transition"
    >
      {children}
    </button>
  );
}
