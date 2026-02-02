import Link from "next/link";

interface CreditBadgeProps {
  credits: number | undefined;
  loading?: boolean;
}

export default function CreditBadge({ credits, loading = false }: CreditBadgeProps) {
  if (loading) {
    return (
      <div className="flex items-center space-x-1 px-3 py-1 rounded-full bg-gray-200 animate-pulse">
        <span className="text-gray-400 text-sm">...</span>
      </div>
    );
  }

  if (credits === undefined) {
    return null;
  }

  // Color coding: red = 0, yellow = 1-2, green = 3+
  const getBadgeColors = (count: number) => {
    if (count === 0) {
      return {
        bg: "bg-red-100",
        text: "text-red-700",
        border: "border-red-300",
        icon: "🔴",
      };
    }
    if (count <= 2) {
      return {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        border: "border-yellow-300",
        icon: "🟡",
      };
    }
    return {
      bg: "bg-green-100",
      text: "text-green-700",
      border: "border-green-300",
      icon: "🟢",
    };
  };

  const colors = getBadgeColors(credits);

  return (
    <Link href="/buy-credits" className="group">
      <div
        className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border ${colors.bg} ${colors.border} transition-all hover:scale-105 hover:shadow-md`}
      >
        <span className="text-xs">{colors.icon}</span>
        <span className={`text-sm font-semibold ${colors.text}`}>
          {credits} {credits === 1 ? "credit" : "credits"}
        </span>
        {credits === 0 && (
          <span className="text-xs font-medium text-red-600 group-hover:underline">
            Buy more →
          </span>
        )}
        {credits > 0 && credits <= 2 && (
          <span className="text-xs text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity">
            Low!
          </span>
        )}
      </div>
    </Link>
  );
}
