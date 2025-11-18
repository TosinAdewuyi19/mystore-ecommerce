// Currency formatter utility
export const formatCurrency = (priceInUSD) => {
  const priceInNaira = priceInUSD * 1650;
  return `₦${priceInNaira.toLocaleString()}`;
};

export const USD_TO_NAIRA_RATE = 1650;
