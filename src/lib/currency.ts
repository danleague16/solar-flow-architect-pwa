/**
 * Nigerian Naira currency formatting utilities
 */

export const formatNaira = (amount: number, options?: {
  showSymbol?: boolean;
  decimalPlaces?: number;
  compact?: boolean;
}): string => {
  const {
    showSymbol = true,
    decimalPlaces = 2,
    compact = false
  } = options || {};

  // Handle large numbers with compact notation
  if (compact && amount >= 1000000) {
    const millions = amount / 1000000;
    return `${showSymbol ? '₦' : ''}${millions.toFixed(1)}M`;
  }
  
  if (compact && amount >= 1000) {
    const thousands = amount / 1000;
    return `${showSymbol ? '₦' : ''}${thousands.toFixed(1)}K`;
  }

  // Format with proper Nigerian number formatting
  const formatted = new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(amount);

  return showSymbol ? `₦${formatted}` : formatted;
};

export const parseNaira = (nairaString: string): number => {
  // Remove currency symbol and parse
  return parseFloat(nairaString.replace(/[₦,\s]/g, '')) || 0;
};

// Common electricity rates in Nigeria (per kWh)
export const NIGERIA_ELECTRICITY_RATES = {
  RESIDENTIAL: 68, // ₦68 per kWh average
  COMMERCIAL: 75, // ₦75 per kWh average
  INDUSTRIAL: 85, // ₦85 per kWh average
};

// Convert USD to Naira (approximate exchange rate)
export const usdToNaira = (usdAmount: number, exchangeRate: number = 1600): number => {
  return usdAmount * exchangeRate;
};