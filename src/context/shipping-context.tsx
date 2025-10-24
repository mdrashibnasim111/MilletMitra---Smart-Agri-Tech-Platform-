
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export type Address = {
    id?: string;
    name?: string;
    fullName: string;
    streetAddress: string;
    apartment: string;
    city: string;
    state: string;
    zip: string;
    country: string;
}

interface ShippingContextType {
  shippingAddress: Address | null;
  setShippingAddress: (address: Address) => void;
}

const ShippingContext = createContext<ShippingContextType | undefined>(undefined);

export function ShippingProvider({ children }: { children: ReactNode }) {
  const [shippingAddress, setShippingAddressState] = useState<Address | null>(() => {
    if (typeof window !== 'undefined') {
        const savedAddress = localStorage.getItem('shippingAddress');
        try {
            return savedAddress ? JSON.parse(savedAddress) : null;
        } catch (e) {
            return null;
        }
    }
    return null;
  });

  useEffect(() => {
    if (shippingAddress) {
        localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
    } else {
        localStorage.removeItem('shippingAddress');
    }
  }, [shippingAddress]);

  const setShippingAddress = (address: Address) => {
      setShippingAddressState(address);
  };

  return (
    <ShippingContext.Provider value={{ shippingAddress, setShippingAddress }}>
      {children}
    </ShippingContext.Provider>
  );
}

export function useShipping() {
  const context = useContext(ShippingContext);
  if (context === undefined) {
    throw new Error('useShipping must be used within a ShippingProvider');
  }
  return context;
}
