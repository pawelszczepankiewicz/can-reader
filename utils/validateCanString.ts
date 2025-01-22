export default function (rawCanString) {
  try {
    // Split the input string by commas
    const parts = rawCanString.split(',');

    // Ensure there are at least 4 parts: ID, RTR, IDE, and at least one data byte
    if (parts.length < 4) {
      console.error(
        'Invalid CAN data format: expected at least 4 parts, got',
        parts.length,
        parts
      );
      return false;
    }

    // Destructure the first three parts and treat the rest as data bytes
    const [id, rtr, ide, ...dataBytes] = parts;

    // Validate the ID as a number in hexadecimal or decimal format
    const idNumber = parseInt(id, 16);
    if (isNaN(idNumber)) {
      console.error('Invalid ID format:', id);
      return false;
    }

    // Validate the ID range (11-bit or 29-bit format)
    if (idNumber < 0 || idNumber > 0x1fffffff) {
      console.error('ID out of range for 29-bit format:', idNumber);
      return false;
    }

    // Validate RTR format: '1' for RTR, '0' for non-RTR
    if (rtr !== '0' && rtr !== '1') {
      console.error('Invalid RTR format: expected "0" or "1", got', rtr);
      return false;
    }

    // Validate IDE format: '1' for extended, '0' for standard
    if (ide !== '0' && ide !== '1') {
      console.error('Invalid IDE format: expected "0" or "1", got', ide);
      return false;
    }

    // Validate that all data bytes are valid hexadecimal values
    for (const byte of dataBytes) {
      const value = parseInt(byte, 16);
      if (isNaN(value) || value < 0x00 || value > 0xff) {
        console.error(`Invalid data byte: ${byte}`);
        return false;
      }
    }

    return true;
  } catch (err) {
    console.error('Error parsing CAN data:', err.message);
    return false;
  }
}
