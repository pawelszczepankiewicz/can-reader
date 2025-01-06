<template>
  <div>
    <h1>DBC Parser and CAN Decoder</h1>

    <div>
      <label for="rawData"
        >Enter raw CAN data (e.g., "0x130 00 7F FF 01"):</label
      >
      <input
        id="rawData"
        v-model="rawCANData"
        placeholder="Enter raw CAN data"
      />
      <button @click="handleDecode">Decode</button>
    </div>

    <div>
      <h2>Decoded Data:</h2>
      <pre>{{ JSON.stringify(decodedData, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';

// Import the DBC file as a raw string
import dbcContent from '~/data/dbc/ford.dbc?raw';

// Reactive states
const dbcData = reactive({ messages: {} });
const decodedData = reactive([]);
const rawCANData = ref('0x092 19 44 11 94 0B B8 15 7C'); // Example CAN data for testing

// Parse the DBC file on component mount
onMounted(() => {
  parseDBC(dbcContent);
});

// Parse DBC content
const parseDBC = (content) => {
  const lines = content.split('\n');
  let currentMessage = null;

  for (const line of lines) {
    // Trim leading and trailing whitespace and remove extra spaces inside the line
    const cleanedLine = line.replace(/\s+/g, ' ').trim();

    if (cleanedLine.startsWith('BO_')) {
      // Parse message
      const [, id, name, dlc] =
        cleanedLine.match(/BO_\s*(\d+)\s*(\w+):\s*(\d+)/) || [];
      if (id && name && dlc) {
        currentMessage = {
          id: parseInt(id),
          name,
          dlc: parseInt(dlc),
          signals: [],
        };
        dbcData.messages[id] = currentMessage;
      }
    } else if (cleanedLine.startsWith('SG_') && currentMessage) {
      // Parse signal
      const regex =
        /SG_\s*(\w+)\s*:\s*(\d+)\|(\d+)@0[+-]\s*\(([^,]+),([^)]+)\)\s*\[[^\]]*\]\s*"([^"]*)"/;
      const match = cleanedLine.match(regex);

      if (match) {
        const [, name, startBit, length, factor, offset, unit] = match;

        if (name && startBit && length && factor && offset) {
          currentMessage.signals.push({
            name,
            startBit: parseInt(startBit),
            length: parseInt(length),
            factor: parseFloat(factor),
            offset: parseFloat(offset),
            unit: unit || '',
          });
        }
      }
    }
  }
};

// Decode CAN data
const decodeCANData = (rawData) => {
  const [idHex, ...payloadHex] = rawData.split(' ');
  const id = parseInt(idHex, 16);
  const payload = payloadHex.map((byte) => parseInt(byte, 16));

  const message = dbcData.messages[id];

  if (!message) {
    console.error(`No message found for ID ${id}`);
    return { error: `No message for ID ${id}` };
  }

  const decodedSignals = {};

  for (const signal of message.signals) {
    const { name, startBit, length, factor, offset, unit } = signal;
    const bitValue = extractBits(payload, startBit, length);

    const physicalValue = bitValue * factor + offset;
    decodedSignals[name] = `${physicalValue.toFixed(2)} ${unit}`;
  }

  return { id, name: message.name, signals: decodedSignals };
};

// Extract bits from payload
const extractBits = (payload, startBit, length) => {
  const startByte = Math.floor(startBit / 8);
  const startBitIndex = startBit % 8;

  console.log(
    `Starting extraction from bit ${startBit} (byte ${startByte}, bit index ${startBitIndex})`
  );
  console.log(
    `Full payload:`,
    payload.map((b) => b.toString(2).padStart(8, '0'))
  );

  // Get relevant bytes
  const firstByte = payload[startByte];
  const nextByte = payload[startByte + 1];

  console.log(
    `First byte: ${firstByte} (${firstByte.toString(2).padStart(8, '0')})`
  );
  console.log(
    `Next byte: ${nextByte} (${nextByte.toString(2).padStart(8, '0')})`
  );

  // Combine bytes into 16 bits
  const combined = (firstByte << 8) | nextByte;
  console.log(`Combined: ${combined.toString(2).padStart(16, '0')}`);

  // Calculate remaining bits in first byte
  const remainingBits = 8 - startBitIndex;
  console.log(`Remaining bits in first byte: ${remainingBits}`);

  // Calculate how many bits we need from second byte
  const bitsFromSecond = length > remainingBits ? length - remainingBits : 0;
  console.log(`Bits needed from second byte: ${bitsFromSecond}`);

  // Shift right to position bits
  const shifted = combined >> (8 - startBitIndex - bitsFromSecond);
  console.log(`After shift: ${shifted.toString(2).padStart(16, '0')}`);

  // Mask to get only desired bits
  const mask = (1 << length) - 1;
  const result = shifted & mask;

  console.log(`Mask: ${mask.toString(2).padStart(16, '0')}`);
  console.log(
    `Final result: ${result} (${result.toString(2).padStart(8, '0')})`
  );

  return result;
};

// Example decoding
const handleDecode = () => {
  const result = decodeCANData(rawCANData.value);
  decodedData.push(result);
};
</script>

<style scoped>
h1 {
  font-family: Arial, sans-serif;
}

input {
  margin: 10px 0;
  padding: 5px;
  font-size: 14px;
}

button {
  padding: 5px 10px;
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}

pre {
  background: #f8f9fa;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

#rawData {
  width: 250px;
}
</style>
