import { useState, type FormEvent } from 'react';
import type { Address } from '@/models/order';

interface Props {
  address: Address;
  onSave: (address: Address) => void;
  onCancel?: () => void;
}

export default function AddressEditor({ address, onSave, onCancel }: Props) {
  const [name, setName] = useState(address.name);
  const [phone, setPhone] = useState(address.phone);
  const [detail, setDetail] = useState(address.detail);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');
    const trimmedDetail = detail.trim();

    if (!trimmedName) {
      setError('Vui lòng nhập tên người nhận.');
      return;
    }
    if (!/^(0|\+84)\d{8,10}$/.test(cleanedPhone)) {
      setError('Số điện thoại không hợp lệ (ví dụ: 0901234567).');
      return;
    }
    if (trimmedDetail.length < 5) {
      setError('Vui lòng nhập địa chỉ chi tiết.');
      return;
    }

    setError(null);
    onSave({ name: trimmedName, phone: cleanedPhone, detail: trimmedDetail });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 pt-2">
      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Họ và tên người nhận"
          className="w-full rounded border border-gray-300 px-2.5 py-1.5 text-sm outline-none focus:border-shopee"
        />
      </div>
      <div>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Số điện thoại"
          className="w-full rounded border border-gray-300 px-2.5 py-1.5 text-sm outline-none focus:border-shopee"
        />
      </div>
      <div>
        <textarea
          rows={2}
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/TP"
          className="w-full rounded border border-gray-300 px-2.5 py-1.5 text-sm outline-none focus:border-shopee"
        />
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="flex justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-600"
          >
            Hủy
          </button>
        )}
        <button
          type="submit"
          className="rounded bg-shopee px-3 py-1.5 text-xs font-semibold text-white"
        >
          Lưu địa chỉ
        </button>
      </div>
    </form>
  );
}
