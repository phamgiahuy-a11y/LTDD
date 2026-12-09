import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Address } from '@/models/order';
import { DEFAULT_ADDRESS } from '@/services/mock_api/mock_data';

interface AddressState {
  address: Address;
  setAddress: (address: Address) => void;
  resetAddress: () => void;
}

export const useAddressStore = create<AddressState>()(
  persist(
    (set) => ({
      address: DEFAULT_ADDRESS,
      setAddress: (address) => set({ address }),
      resetAddress: () => set({ address: DEFAULT_ADDRESS }),
    }),
    {
      name: 'shopee-demo-address',
    },
  ),
);
