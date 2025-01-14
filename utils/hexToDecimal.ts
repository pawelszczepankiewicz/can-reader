export default function (hex: string) {
  // Remove '0x' if it's present
  const sanitizedHex = hex.startsWith('0x') ? hex.slice(2) : hex;

  // Parse the hex string as a decimal number
  const decimalValue = parseInt(sanitizedHex, 16);

  if (isNaN(decimalValue)) {
    throw new Error('Invalid hex value');
  }

  return decimalValue;
}
