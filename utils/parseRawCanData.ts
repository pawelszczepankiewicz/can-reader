export default function (data) {
  // Trim the entire data string to remove any leading/trailing whitespace
  const trimmedData = data.trim();

  // Detect Arduino status/debug messages and display them to the user
  // These typically start with text or contain words like "Started", "failed", "ERROR", etc.
  // Also catch lines with special characters like brackets, equals signs, or text patterns
  const isStatusMessage =
    trimmedData.startsWith('DEBUG:') ||
    trimmedData.startsWith('INFO:') ||
    trimmedData.startsWith('CAN') ||
    trimmedData.startsWith('Connection') ||
    trimmedData.startsWith('ERROR') ||
    trimmedData.startsWith('Sent CAN packet') ||
    trimmedData.startsWith('Normal mode') ||
    trimmedData.startsWith('TIP:') ||
    trimmedData.startsWith('Possible') ||
    trimmedData.includes('Started') ||
    trimmedData.includes('failed') ||
    trimmedData.includes('FAILED') ||
    trimmedData.includes('SUCCESS') ||
    trimmedData.includes('succeded') ||
    trimmedData.includes('succeeded') ||
    trimmedData.includes('Send packet') ||
    trimmedData.includes('Ending packet') ||
    trimmedData.includes('Restricted') ||
    trimmedData.includes('Invalid') ||
    trimmedData.includes('Check wiring') ||
    trimmedData.includes('loopback') ||
    trimmedData.includes('LOOPBACK') ||
    trimmedData.includes('[') ||  // Array brackets from debug output
    trimmedData.includes('=') ||  // Assignment/comparison in debug output
    trimmedData.includes('Parsed') ||
    trimmedData.includes('Writing') ||
    trimmedData.includes('Calling') ||
    trimmedData.includes(' - ') ||  // Lines with dashes (like error explanations)
    trimmedData.includes('kbps');

  if (isStatusMessage) {
    // Show status messages to the user
    printToOutput(trimmedData);
    return null;
  }

  // Validate CAN data format (with console logging enabled)
  if (!validateCanString(trimmedData, false)) {
    return null;
  }

  const [id, rtr, ide, dlc, ...dataArray] = trimmedData.split(',').map(part => part.trim());
  return { id, rtr, ide, dlc, dataArray };
}
