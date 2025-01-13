<template>
  <div>
    <h1>DBC Parser and CAN Decoder</h1>
    <div>
      <!-- Dropdown to select DBC file -->
      <div class="dbc-wrapper">
        <div>
          <div class="dbc-select">
            <label for="dbcFile">Select DBC File:</label>
            <select
              id="dbcFile"
              v-model="selectedDBCFile"
              @change="loadDBCFile"
            >
              <option v-for="file in dbcFiles" :key="file" :value="file">
                {{ file }}
              </option>
            </select>
          </div>

          <!-- Input for raw CAN data -->
          <div class="can-input">
            <label for="rawData"
              >Enter raw CAN data (e.g., "0x130 00 7F FF 01"):</label
            >
            <input
              id="rawData"
              v-model="rawCANData"
              placeholder="Enter raw CAN data"
            />
            <button @click="handleDecode">
              <Icon name="tabler:zoom-check" size="1.5em" />Decode
            </button>
          </div>
        </div>
        <div class="decoded-data">
          <h2 class="decoded-data-header">Decoded Data:</h2>
          <pre>{{ JSON.stringify(decodedData, null, 2) }}</pre>
        </div>
      </div>

      <!-- Display decoded data -->
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';

// State variables
const dbcFiles = ref([]); // List of available DBC files
const selectedDBCFile = ref(''); // Currently selected file
const dbcData = reactive({ messages: {} });
const decodedData = ref('');
const rawCANData = ref('0x092 19 44 11 94 0B B8 15 7C'); // Example CAN data for testing

// Fetch list of DBC files on component mount
onMounted(async () => {
  try {
    const response = await $fetch('/api/dbc');
    if (response.error) {
      console.error(response.error);
    } else {
      dbcFiles.value = response;
      selectedDBCFile.value = dbcFiles.value[0]; // Default to the first file
      loadDBCFile(); // Load the default file
    }
  } catch (error) {
    console.error('Failed to fetch DBC files:', error);
  }
});

// Fetch and parse the selected DBC file
const loadDBCFile = async () => {
  if (!selectedDBCFile.value) return;

  try {
    const response = await $fetch(`/api/dbc/${selectedDBCFile.value}`);
    if (response.error) {
      console.error(response.error);
    } else {
      parseDBC(response.content);
    }
  } catch (error) {
    console.error(`Failed to load DBC file ${selectedDBCFile.value}:`, error);
  }
};

// Parse the DBC content (same as before)
const parseDBC = (content) => {
  dbcData.messages = {}; // Clear previous messages
  const lines = content.split('\n');
  let currentMessage = null;

  for (const line of lines) {
    const cleanedLine = line.replace(/\s+/g, ' ').trim();

    if (cleanedLine.startsWith('BO_')) {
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

// Decode CAN data (same as before)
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

// Extract bits from payload (same as before)
const extractBits = (payload, startBit, length) => {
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

// Handle decoding on button click
const handleDecode = () => {
  const result = decodeCANData(rawCANData.value);
  decodedData.value = result;
};
</script>

<style lang="scss" scoped>
.dbc-wrapper {
  display: flex;
  gap: 30px;
}

.dbc-select {
  display: flex;
  flex-direction: column;
  min-width: 350px;
  gap: 10px;
}

.can-input {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.decoded-data {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  background: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  padding: 15px;
  border-radius: 10px;
  justify-content: center;
  flex-grow: 1;

  &-header {
    margin: 0;
  }
}
</style>
