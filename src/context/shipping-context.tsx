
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
  isShippingLoading: boolean;
}

const ShippingContext = createContext<ShippingContextType | undefined>(undefined);

export function ShippingProvider({ children }: { children: ReactNode }) {
  const [shippingAddress, setShippingAddressState] = useState<Address | null>(null);
  const [isShippingLoading, setIsShippingLoading] = useState(true);

  useEffect(() => {
    try {
        const savedAddress = localStorage.getItem('shippingAddress');
        if (savedAddress) {
            setShippingAddressState(JSON.parse(savedAddress));
        }
    } catch (e) {
        console.error("Failed to parse shipping address from localStorage", e);
    } finally {
        setIsShippingLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isShippingLoading) {
        if (shippingAddress) {
            localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
        } else {
            localStorage.removeItem('shippingAddress');
        }
    }
  }, [shippingAddress, isShippingLoading]);

  const setShippingAddress = (address: Address) => {
      setShippingAddressState(address);
  };

  return (
    <ShippingContext.Provider value={{ shippingAddress, setShippingAddress, isShippingLoading }}>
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
