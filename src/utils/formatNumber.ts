/**
 * Formats a number in compact notation (e.g., 1.2K, 1.5M, 1.2B)
 * @param num - The number to format
 * @returns Formatted string
 */
export const formatCompactNumber = (num: number): string => {
  if (num < 1000) {
    return num.toString()
  }

  if (num < 1000000) {
    // Thousands (K)
    const thousands = num / 1000
    if (thousands < 10) {
      return `${thousands.toFixed(1)}K`
    }
    return `${Math.round(thousands)}K`
  }

  if (num < 1000000000) {
    // Millions (M)
    const millions = num / 1000000
    if (millions < 10) {
      return `${millions.toFixed(1)}M`
    }
    return `${Math.round(millions)}M`
  }

  // Billions (B)
  const billions = num / 1000000000
  if (billions < 10) {
    return `${billions.toFixed(1)}B`
  }
  return `${Math.round(billions)}B`
}

