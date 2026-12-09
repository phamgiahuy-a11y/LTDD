import { Ticket } from 'lucide-react';

interface Props {
  code: string;
  description?: string;
  onClick?: () => void;
  active?: boolean;
}

export default function VoucherBadge({ code, description, onClick, active = false }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1 rounded-sm border border-dashed px-2 py-1 text-xs font-medium transition-colors ${
        active
          ? 'border-shopee bg-shopee-50 text-shopee'
          : 'border-shopee/50 bg-shopee-50/60 text-shopee hover:bg-shopee-50'
      }`}
    >
      <Ticket size={13} />
      <span>{code}</span>
      {description && <span className="hidden sm:inline text-gray-500">· {description}</span>}
    </button>
  );
}
