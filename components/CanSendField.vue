<template>
  <div class="can-send-field">
    <div class="input-group">
      <label for="can-id">ID (hex):</label>
      <input
        id="can-id"
        v-model="id"
        type="text"
        placeholder="2DA"
        class="input-small"
      />
    </div>

    <div class="input-group">
      <label for="can-rtr">RTR:</label>
      <select id="can-rtr" v-model="rtr" class="input-small">
        <option value="0">0 (Data)</option>
        <option value="1">1 (Remote)</option>
      </select>
    </div>

    <div class="input-group">
      <label for="can-ide">IDE:</label>
      <select id="can-ide" v-model="ide" class="input-small">
        <option value="0">0 (Standard)</option>
        <option value="1">1 (Extended)</option>
      </select>
    </div>

    <div class="input-group">
      <label for="can-dlc">DLC:</label>
      <input
        id="can-dlc"
        v-model.number="dlc"
        type="number"
        min="0"
        max="8"
        placeholder="5"
        class="input-small"
      />
    </div>

    <div class="input-group data-group">
      <label for="can-data">Data (hex, space-separated):</label>
      <input
        id="can-data"
        v-model="dataBytes"
        type="text"
        placeholder="3E 2A 02 20 00"
        class="input-large"
      />
    </div>

    <div class="packet-preview">
      <label>Packet Preview:</label>
      <code :class="{ valid: isValidPacket, invalid: !isValidPacket }">
        {{ buildCanPacket() }}
      </code>
    </div>

    <div class="button-group">
      <button
        @click="sendSinglePacket"
        :disabled="!isConnected || isSending || !isValidPacket"
      >
        Send Single
      </button>
      <button @click="addToSequence" :disabled="!isValidPacket">
        Add to Sequence
      </button>
    </div>

    <div v-if="packetSequence.length > 0" class="sequence-section">
      <h3>Packet Sequence ({{ packetSequence.length }} packets):</h3>
      <div class="sequence-list">
        <div
          v-for="(packet, index) in packetSequence"
          :key="index"
          class="sequence-item"
        >
          <span class="packet-index">{{ index + 1 }}.</span>
          <span class="packet-data">{{ packet }}</span>
          <button @click="removeFromSequence(index)" class="btn-remove">
            ×
          </button>
        </div>
      </div>
      <div class="sequence-controls">
        <label for="delay-ms">Delay between packets (ms):</label>
        <input
          id="delay-ms"
          v-model.number="delayMs"
          type="number"
          min="0"
          max="5000"
          placeholder="100"
          class="input-small"
        />
        <button
          @click="sendSequence"
          :disabled="!isConnected || isSending"
          class="btn-send-sequence"
        >
          Send Sequence
        </button>
        <button @click="clearSequence" class="btn-clear">Clear All</button>
      </div>
    </div>

    <p v-if="successMessage" class="success">{{ successMessage }}</p>
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </div>
</template>

<script lang="ts" setup>
import { useSerialWorker } from '@/composables/useSerialWorker';

const props = defineProps({
  canRaw: {
    type: String,
    default: '',
  },
});

const isConnected = useState('isConnected');
const { port } = useSerialWorker();
const { showToast } = useToast();

// Individual field values
const id = ref('2D3'); // ID that showed successful send during testing
const rtr = ref('0');
const ide = ref('0');
const dlc = ref(4);
const dataBytes = ref('00 00 00 00');

// Packet sequence for multi-packet sending
const packetSequence = ref<string[]>([]);
const delayMs = ref(100);

// UI state
const errorMessage = ref('');
const successMessage = ref('');
const isSending = ref(false);

// Auto-update DLC when data bytes change
watch(dataBytes, (newVal) => {
  const dataParts = newVal
    .trim()
    .split(/[\s,]+/)
    .filter((b) => b.length > 0);

  // Auto-update DLC to match data byte count
  if (dataParts.length <= 8) {
    dlc.value = dataParts.length;
  }
});

// Watch for external updates
watch(
  () => props.canRaw,
  (newVal) => {
    if (newVal) {
      parseCanString(newVal);
    }
  },
  { immediate: true }
);

// Parse CAN string into separate fields
const parseCanString = (canString: string) => {
  try {
    const parts = canString.split(',');
    if (parts.length >= 4) {
      id.value = parts[0];
      rtr.value = parts[1];
      ide.value = parts[2];
      dlc.value = parseInt(parts[3]);
      if (parts.length > 4) {
        dataBytes.value = parts.slice(4).join(' ');
      }
    }
  } catch (error) {
    console.error('Error parsing CAN string:', error);
  }
};

// Build CAN packet string from fields
const buildCanPacket = (): string => {
  const dataParts = dataBytes.value
    .trim()
    .split(/[\s,]+/)
    .filter((b) => b.length > 0);
  return `${id.value},${rtr.value},${ide.value},${dlc.value},${dataParts.join(',')}`;
};

// Validate current packet (silent mode to avoid console spam)
const isValidPacket = computed(() => {
  const packet = buildCanPacket();
  return validateCanString(packet, true); // silent mode
});

// Send a single CAN packet
const sendSinglePacket = async () => {
  const packet = buildCanPacket();

  if (!validateCanString(packet)) {
    errorMessage.value = 'Invalid CAN data format! Check your inputs.';
    successMessage.value = '';
    return;
  }

  await sendPacket(packet);
};

// Add current packet to sequence
const addToSequence = () => {
  const packet = buildCanPacket();
  if (validateCanString(packet)) {
    packetSequence.value.push(packet);
    successMessage.value = `Added packet to sequence (${packetSequence.value.length} total)`;
    errorMessage.value = '';
  } else {
    errorMessage.value = 'Cannot add invalid packet to sequence';
    successMessage.value = '';
  }
};

// Remove packet from sequence
const removeFromSequence = (index: number) => {
  packetSequence.value.splice(index, 1);
  successMessage.value = `Removed packet ${index + 1} from sequence`;
};

// Clear entire sequence
const clearSequence = () => {
  packetSequence.value = [];
  successMessage.value = 'Sequence cleared';
};

// Send all packets in sequence
const sendSequence = async () => {
  if (packetSequence.value.length === 0) {
    errorMessage.value = 'No packets in sequence';
    return;
  }

  isSending.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    for (let i = 0; i < packetSequence.value.length; i++) {
      const packet = packetSequence.value[i];
      successMessage.value = `Sending packet ${i + 1}/${packetSequence.value.length}...`;

      await sendPacket(packet, true); // Don't show individual success messages

      // Add delay between packets (except after the last one)
      if (i < packetSequence.value.length - 1 && delayMs.value > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs.value));
      }
    }

    successMessage.value = `Successfully sent ${packetSequence.value.length} packets!`;
  } catch (error: any) {
    errorMessage.value = `Error during sequence: ${error.message}`;
  } finally {
    isSending.value = false;
  }
};

// Core function to send a packet to serial port
const sendPacket = async (packet: string, silent: boolean = false) => {
  if (!port.value) {
    errorMessage.value = 'Port not connected!';
    return;
  }

  let writer;

  try {
    if (!silent) {
      errorMessage.value = '';
      successMessage.value = '';
    }

    writer = port.value.writable?.getWriter();
    if (!writer) {
      errorMessage.value = 'Serial port is not open. Please connect first.';
      return;
    }

    await writer.write(new TextEncoder().encode(packet + '\n'));

    if (!silent) {
      showToast(`Packet sent: ${packet}`, 'success');
      successMessage.value = `Sent: ${packet}`;
    }
  } catch (error: any) {
    errorMessage.value = error.message;
    console.error('Error sending CAN data:', error);
    throw error;
  } finally {
    writer?.releaseLock();
  }
};
</script>

<style lang="scss" scoped>
.can-send-field {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 15px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 10px;

  flex-wrap: wrap;
}

.input-group label {
  min-width: 120px;
  font-weight: 600;
}

.data-group {
  flex-direction: column;
  align-items: flex-start;
}

.packet-preview {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  background-color: var(--bg-color);
  border-radius: 5px;
  margin-top: 5px;
}

.packet-preview label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-color-disabled);
}

.packet-preview code {
  font-family: monospace;
  padding: 8px 12px;
  border-radius: 5px;
  font-size: 0.95rem;
  border: 2px solid transparent;
  transition: all 0.2s;
}

.packet-preview code.valid {
  background-color: rgba(0, 220, 130, 0.1);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.packet-preview code.invalid {
  background-color: rgba(244, 63, 94, 0.1);
  border-color: var(--color-danger);
  color: var(--color-danger);
}

.input-small,
select.input-small {
  width: 172px;
  min-width: 172px;
  box-sizing: border-box;
}

.input-large {
  width: calc(100% - 30px);
  font-family: monospace;
  margin-top: 5px;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.sequence-section {
  margin-top: 20px;
  padding: 15px;
  background-color: var(--bg-color);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
}

.sequence-section h3 {
  margin: 0 0 10px 0;
  font-size: 1rem;
  color: var(--color-primary);
}

.sequence-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 15px;
  max-height: 300px;
  overflow-y: auto;
}

.sequence-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 5px;
  font-family: monospace;
}

.packet-index {
  font-weight: 600;
  color: var(--text-color-disabled);
  min-width: 25px;
}

.packet-data {
  flex: 1;
  color: var(--text-color);
}

.btn-remove {
  padding: 2px 8px;
  background-color: var(--color-danger);
  font-size: 1.2rem;
  line-height: 1;
  min-width: auto;
}

.btn-remove:hover:not(:disabled) {
  background-color: #c1314d;
}

.sequence-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--bg-color-light);
}

.sequence-controls label {
  font-size: 0.9rem;
}

.btn-send-sequence {
  background-color: var(--color-primary);
  flex: 1;
}

.btn-send-sequence:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
}

.btn-clear {
  background-color: var(--text-color-disabled);
}

.btn-clear:hover {
  background-color: #6d7a90;
}

.error {
  color: var(--color-danger);
  font-weight: 600;
  margin: 0;
}

.success {
  color: var(--color-primary);
  font-weight: 600;
  margin: 0;
}
</style>
