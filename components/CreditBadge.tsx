import Link from "next/link";

interface CreditBadgeProps {
  credits: number;
  showBuyLink?: boolean;
}

/**
 * Persistent credit badge component to improve credit visibility
 * and drive conversions when credits are low.
 */
export default function CreditBadge({ credits, showBuyLink = true }: CreditBadgeProps) {
  const isLow = credits <= 2;
  const isEmpty = credits === 0;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`
          flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
          ${isEmpty 
            ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
            : isLow 
              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              : 'bg-green-500/20 text-green-400 border border-green-500/30'
          }
        `}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>
          {credits} {credits === 1 ? 'credit' : 'credits'}
        </span>
      </div>
      
      {showBuyLink && isLow && (
        <Link
          href="/buy-credits"
          className={`
            text-xs font-semibold px-2 py-1 rounded-full transition
            ${isEmpty 
              ? 'bg-red-500 text-white hover:bg-red-600' 
              : 'bg-yellow-500 text-black hover:bg-yellow-400'
            }
          `}
        >
          {isEmpty ? 'Buy Credits' : 'Low - Buy More'}
        </Link>
      )}
    </div>
  );
}
