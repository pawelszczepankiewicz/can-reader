export default function validateCanString(rawCanString: string, silent: boolean = false) {
  try {
    const trimmed = rawCanString.trim();

    // Ignore empty lines
    if (trimmed.length === 0) {
      return false;
    }

    // Ignore debug output lines from Arduino
    // Check if it looks like a valid CAN packet (starts with hex digits)
    if (!trimmed.match(/^[0-9A-Fa-f]+,/)) {
      // Not a CAN packet - ignore
      return false;
    }

    const parts = rawCanString.split(',');

    // Ensure minimum required parts
    if (parts.length < 4) {
      if (!silent) console.error('Invalid CAN data: at least 4 parts required. Input:', rawCanString);
      return false;
    }

    const [id, rtr, ide, dlc, ...dataBytes] = parts;

    // Validate ID (trim whitespace)
    const trimmedId = id.trim();
    const idNumber = parseInt(trimmedId, 16);
    if (isNaN(idNumber) || idNumber < 0 || idNumber > 0x1fffffff) {
      if (!silent) console.error(`Invalid ID: "${trimmedId}" - Full packet: ${rawCanString}`);
      return false;
    }

    // Validate RTR and IDE as boolean-like strings
    if (!['0', '1'].includes(rtr)) {
      if (!silent) console.error('Invalid RTR format:', rtr);
      return false;
    }

    if (!['0', '1'].includes(ide)) {
      if (!silent) console.error('Invalid IDE format:', ide);
      return false;
    }

    // Validate DLC
    const dlcNumber = parseInt(dlc, 10);
    if (isNaN(dlcNumber) || dlcNumber < 0 || dlcNumber > 8) {
      if (!silent) console.error('Invalid DLC:', dlc);
      return false;
    }

    // If RTR, no data bytes should be present
    if (rtr === '1' && dataBytes.length > 0) {
      if (!silent) console.error('RTR packet should not have data bytes');
      return false;
    }

    // Validate data bytes for non-RTR packets
    if (rtr === '0') {
      // Check data byte count matches DLC
      if (dataBytes.length !== dlcNumber) {
        if (!silent) console.error(
          `Data byte count (${dataBytes.length}) does not match DLC (${dlcNumber})`
        );
        return false;
      }

      // Validate each data byte
      for (const byte of dataBytes) {
        const value = parseInt(byte, 16);
        if (isNaN(value) || value < 0x00 || value > 0xff) {
          if (!silent) console.error(`Invalid data byte: ${byte}`);
          return false;
        }
      }
    }

    return true;
  } catch (err: any) {
    if (!silent) console.error('Error parsing CAN data:', err.message);
    return false;
  }
}
