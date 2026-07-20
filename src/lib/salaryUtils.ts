export function formatSalary(valueLpa: number, currency: 'INR' | 'USD'): string {
  if (currency === 'INR') {
    // Return formatted as lakhs per annum
    return `₹${valueLpa.toFixed(1)} LPA`;
  } else {
    // 1 LPA in India corresponds roughly to $10,000 in professional tech/finance relative scales
    const usdValue = valueLpa * 10000;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(usdValue) + ' /yr';
  }
}

export function convertLpaToNum(valueLpa: number, currency: 'INR' | 'USD'): number {
  if (currency === 'INR') {
    return valueLpa;
  } else {
    return valueLpa * 10000;
  }
}
