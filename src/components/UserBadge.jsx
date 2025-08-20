export function UserBadge({ username }) {
  const firstLetter = username ? username.charAt(0).toUpperCase() : "?";
  return (
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center font-bold">
        {firstLetter}
      </div>
      <span className="font-semibold text-black text-4xl">{username}</span>
    </div>
  );
}
