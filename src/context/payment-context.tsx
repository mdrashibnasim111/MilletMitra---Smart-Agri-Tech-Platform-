
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface PaymentContextType {
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  isPaymentLoading: boolean;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export function PaymentProvider({ children }: { children: ReactNode }) {
  const [paymentMethod, setPaymentMethodState] = useState('card');
  const [isPaymentLoading, setIsPaymentLoading] = useState(true);

  useEffect(() => {
    try {
        const savedMethod = localStorage.getItem('paymentMethod');
        if (savedMethod) {
            setPaymentMethodState(JSON.parse(savedMethod));
        }
    } catch (e) {
        console.error("Failed to parse payment method from localStorage", e);
    } finally {
        setIsPaymentLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isPaymentLoading) {
      localStorage.setItem('paymentMethod', JSON.stringify(paymentMethod));
    }
  }, [paymentMethod, isPaymentLoading]);

  const setPaymentMethod = (method: string) => {
      setPaymentMethodState(method);
  };

  return (
    <PaymentContext.Provider value={{ paymentMethod, setPaymentMethod, isPaymentLoading }}>
      {children}
    </PaymentContext.Provider>
  );
}

export function usePayment() {
  const context = useContext(PaymentContext);
  if (context === undefined) {
    throw new Error('usePayment must be used within a PaymentProvider');
  }
  return context;
}
