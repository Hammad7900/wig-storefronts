import React, { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

const RATES = {
  USD: { symbol: '$', rate: 1.0, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  CAD: { symbol: 'CA$', rate: 1.36, label: 'CAD ($)' },
  AED: { symbol: 'AED', rate: 3.67, label: 'AED (د.إ)' },
};

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('demo_currency') || 'USD';
  });

  useEffect(() => {
    localStorage.setItem('demo_currency', currency);
  }, [currency]);

  const formatPrice = (amountInUsd) => {
    if (amountInUsd === null || amountInUsd === undefined || isNaN(amountInUsd)) {
      return '$0.00';
    }
    const rateInfo = RATES[currency] || RATES.USD;
    const converted = amountInUsd * rateInfo.rate;
    return `${rateInfo.symbol} ${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, currencies: RATES }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
