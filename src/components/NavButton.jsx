import { useNavigate } from "react-router-dom";

export function NavButton({ label, route, username}) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(route ,{ state: { username }})}
      className="bg-gray-200 hover:bg-gray-300 text-black font-medium py-2 px-4 rounded-lg shadow-sm"
    >
      {label}
    </button>
  );
}
