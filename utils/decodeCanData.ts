interface DecodedSignal {
  [signalName: string]: string; // Signal name as key, value as the decoded value with unit
}

export default function (
  rawData: string,
  dbcData: {
    messages: {
      id: number;
      name: string;
      dlc: number;
      signals: {
        name: string;
        startBit: number;
        length: number;
        factor: number;
        offset: number;
        unit: string;
      }[];
    };
  }
) {
  if (!dbcData.messages) {
    return { error: `No messages on DBC` };
  }

  const [idHex, rtr, ide, ...payloadHex] = rawData.split(',');
  console.log(idHex, rtr, ide, payloadHex);

  const id = parseInt(idHex, 16);
  const payload = payloadHex.map((byte) => parseInt(byte, 16));

  const message = dbcData.messages[id];

  if (!message) {
    return { error: `No message for ID ${id}` };
  }

  const decodedSignals: DecodedSignal = {};

  for (const signal of message.signals) {
    const { name, startBit, length, factor, offset, unit } = signal;
    const bitValue = extractBits(payload, startBit, length);

    const physicalValue = bitValue * factor + offset;
    decodedSignals[name] = `${physicalValue.toFixed(2)} ${unit}`;
  }

  return { id, name: message.name, signals: decodedSignals };
}

const extractBits = (payload: number[], startBit: number, length: number) => {
  const startByte = Math.floor(startBit / 8);
  const startBitIndex = startBit % 8;

  let bitValue = 0;
  let remainingLength = length;
  let byteIndex = startByte;

  while (remainingLength > 0) {
    const byte = payload[byteIndex];
    let byteBits;

    if (byteIndex === startByte) {
      byteBits = byte >> startBitIndex;
    } else {
      byteBits = byte;
    }

    const bitsToTake = Math.min(remainingLength, 8);
    const mask = (1 << bitsToTake) - 1;
    const extracted = byteBits & mask;

    bitValue = (bitValue << bitsToTake) | extracted;

    remainingLength -= bitsToTake;
    byteIndex++;
  }

  return bitValue;
};
