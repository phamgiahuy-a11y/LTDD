interface Props {
  quantity: number;
  onChange: (quantity: number) => void;
  max?: number;
  small?: boolean;
}

export default function QuantityStepper({ quantity, onChange, max = 99, small = false }: Props) {
  const btn = small
    ? 'h-7 w-7 text-sm'
    : 'h-9 w-9 text-base';
  return (
    <div className="inline-flex items-center border border-gray-300 rounded">
      <button
        type="button"
        aria-label="Giảm số lượng"
        className={`${btn} flex items-center justify-center text-gray-600 disabled:text-gray-300`}
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
      >
        −
      </button>
      <span
        className={`${small ? 'h-7 w-9 text-xs' : 'h-9 w-12 text-sm'} flex items-center justify-center border-x border-gray-300`}
      >
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Tăng số lượng"
        className={`${btn} flex items-center justify-center text-gray-600 disabled:text-gray-300`}
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
      >
        +
      </button>
    </div>
  );
}
