/**
 * Calculate IMEI check digit using Luhn algorithm
 * @param imei14 - 14-digit IMEI string
 * @returns The check digit (0-9)
 */
export function calculateCheckDigit(imei14: string): number {
  if (imei14.length !== 14 || !/^\d{14}$/.test(imei14)) {
    throw new Error("IMEI must be exactly 14 digits");
  }

  let sum = 0;
  
  for (let i = 0; i < 14; i++) {
    let digit = parseInt(imei14[i], 10);
    
    // Double every second digit (0-indexed, so odd positions)
    if (i % 2 === 1) {
      digit *= 2;
      // If doubling results in a number > 9, subtract 9
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
  }

  // Check digit is (10 - (sum mod 10)) mod 10
  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit;
}

/**
 * Generate full 15-digit IMEI from 14-digit input
 * @param imei14 - 14-digit IMEI string
 * @returns Full 15-digit IMEI string
 */
export function generateFullIMEI(imei14: string): string {
  const checkDigit = calculateCheckDigit(imei14);
  return imei14 + checkDigit.toString();
}

/**
 * Validate if input is a valid 14-digit number string
 * @param input - Input string to validate
 * @returns true if valid 14-digit string
 */
export function isValidInput(input: string): boolean {
  return /^\d{14}$/.test(input);
}

/**
 * Validate a 15-digit IMEI using Luhn algorithm
 * @param imei15 - 15-digit IMEI string
 * @returns true if IMEI is valid
 */
export function validateIMEI(imei15: string): boolean {
  if (imei15.length !== 15 || !/^\d{15}$/.test(imei15)) {
    return false;
  }

  const expectedCheckDigit = calculateCheckDigit(imei15.slice(0, 14));
  const actualCheckDigit = parseInt(imei15[14], 10);
  
  return expectedCheckDigit === actualCheckDigit;
}

/**
 * Parse IMEI into its components
 * @param imei - 15-digit IMEI string
 * @returns IMEI components
 */
export function parseIMEI(imei: string): {
  tac: string;
  serialNumber: string;
  checkDigit: string;
  reportingBodyId: string;
} {
  return {
    reportingBodyId: imei.slice(0, 2),
    tac: imei.slice(0, 8),
    serialNumber: imei.slice(8, 14),
    checkDigit: imei.slice(14, 15),
  };
}

/**
 * Get reporting body information based on RBI code
 */
export function getReportingBody(rbi: string): string {
  const reportingBodies: Record<string, string> = {
    "01": "PTCRB (USA)",
    "10": "DECT Forum",
    "30": "IFAST",
    "33": "DGPT France",
    "35": "BAPT Germany / UK MTEL",
    "44": "BABT UK",
    "45": "NTA Denmark",
    "49": "CMC Japan",
    "50": "GCF (Global)",
    "51": "KTCG Korea",
    "52": "BQB",
    "53": "CETECOM ICT (EU)",
    "54": "INTA India",
    "86": "TAF China",
    "91": "MSAI India",
    "98": "BABT Pakistan",
    "99": "IMEI Allocation (Global)",
  };
  
  return reportingBodies[rbi] || "Unknown";
}
