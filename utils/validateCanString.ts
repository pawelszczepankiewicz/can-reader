export default function validateCanString(rawCanString: string) {
  try {
    const parts = rawCanString.split(',');

    // Ensure minimum required parts
    if (parts.length < 4) {
      console.error('Invalid CAN data: at least 4 parts required', parts);
      return false;
    }

    const [id, rtr, ide, dlc, ...dataBytes] = parts;

    // Validate ID
    const idNumber = parseInt(id, 16);
    if (isNaN(idNumber) || idNumber < 0 || idNumber > 0x1fffffff) {
      console.error('Invalid ID:', id);
      return false;
    }

    // Validate RTR and IDE as boolean-like strings
    if (!['0', '1'].includes(rtr)) {
      console.error('Invalid RTR format:', rtr);
      return false;
    }

    if (!['0', '1'].includes(ide)) {
      console.error('Invalid IDE format:', ide);
      return false;
    }

    // Validate DLC
    const dlcNumber = parseInt(dlc, 10);
    if (isNaN(dlcNumber) || dlcNumber < 0 || dlcNumber > 8) {
      console.error('Invalid DLC:', dlc);
      return false;
    }

    // If RTR, no data bytes should be present
    if (rtr === '1' && dataBytes.length > 0) {
      console.error('RTR packet should not have data bytes');
      return false;
    }

    // Validate data bytes for non-RTR packets
    if (rtr === '0') {
      // Check data byte count matches DLC
      if (dataBytes.length !== dlcNumber) {
        console.error(
          `Data byte count (${dataBytes.length}) does not match DLC (${dlcNumber})`
        );
        return false;
      }

      // Validate each data byte
      for (const byte of dataBytes) {
        const value = parseInt(byte, 16);
        if (isNaN(value) || value < 0x00 || value > 0xff) {
          console.error(`Invalid data byte: ${byte}`);
          return false;
        }
      }
    }

    return true;
  } catch (err) {
    console.error('Error parsing CAN data:', err.message);
    return false;
  }
}
