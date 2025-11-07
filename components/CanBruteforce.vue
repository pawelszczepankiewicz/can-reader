<template>
  <div class="can-bruteforce">
    <h3>CAN ID Brute Force</h3>
    <p class="warning">
      ⚠️ This will send test packets to find working IDs. Use with caution!
    </p>

    <div class="config-section">
      <div class="input-group">
        <label>Start ID (hex):</label>
        <input
          v-model="startId"
          type="text"
          placeholder="200"
          class="input-small"
        />
      </div>

      <div class="input-group">
        <label>End ID (hex):</label>
        <input
          v-model="endId"
          type="text"
          placeholder="3FF"
          class="input-small"
        />
      </div>

      <div class="input-group">
        <label>Delay between packets (ms):</label>
        <input
          v-model.number="delayMs"
          type="number"
          min="50"
          max="5000"
          class="input-small"
        />
      </div>

      <div class="input-group">
        <label>Test Data (hex, space-separated):</label>
        <input
          v-model="testData"
          type="text"
          placeholder="00 00 00 00"
          class="input-large"
        />
      </div>
    </div>

    <div class="button-group">
      <button
        @click="startBruteforce"
        :disabled="!isConnected || isRunning"
        class="btn-start"
      >
        {{
          isRunning
            ? 'Running...'
            : isConnected
              ? 'Start Brute Force'
              : 'Connect Serial First'
        }}
      </button>
      <button @click="stopBruteforce" :disabled="!isRunning" class="btn-stop">
        Stop
      </button>
    </div>

    <p v-if="!isConnected" class="connection-warning">
      ⚠️ Please connect to serial port first using the "Serial Connection"
      button in the sidebar.
    </p>

    <div v-if="isRunning" class="progress-section">
      <div class="progress-bar">
        <div
          class="progress-fill"
          :style="{ width: progressPercent + '%' }"
        ></div>
      </div>
      <p class="progress-text">
        Testing ID: 0x{{ currentId.toString(16).toUpperCase() }} ({{
          testedCount
        }}/{{ totalCount }})
      </p>
      <p class="progress-text">
        Success: {{ successCount }} | Failed: {{ failedCount }}
      </p>
    </div>

    <div v-if="successfulIds.length > 0" class="results-section">
      <h4>✅ Successful IDs ({{ successfulIds.length }}):</h4>
      <div class="id-list">
        <div
          v-for="result in successfulIds"
          :key="result.id"
          class="id-item success"
          @click="copyToSender(result)"
        >
          <span class="id-hex"
            >0x{{ result.id.toString(16).toUpperCase() }}</span
          >
          <span class="id-decimal">({{ result.id }})</span>
          <span class="id-action">Copy</span>
        </div>
      </div>
    </div>

    <div v-if="failedIds.length > 0 && showFailed" class="results-section">
      <h4>❌ Failed IDs ({{ failedIds.length }}):</h4>
      <button @click="showFailed = false" class="btn-toggle">
        Hide Failed
      </button>
      <div class="id-list">
        <div
          v-for="result in failedIds.slice(0, 50)"
          :key="result.id"
          class="id-item failed"
        >
          <span class="id-hex"
            >0x{{ result.id.toString(16).toUpperCase() }}</span
          >
        </div>
      </div>
      <p v-if="failedIds.length > 50" class="note">
        Showing first 50 of {{ failedIds.length }}
      </p>
    </div>

    <p v-if="statusMessage" class="status-message">{{ statusMessage }}</p>
  </div>
</template>

<script setup lang="ts">
import { useSerialWorker } from '@/composables/useSerialWorker';

const isConnected = useState('isConnected');
const { port } = useSerialWorker();
const { showToast } = useToast();

// Configuration - persist across page navigation
const startId = useState('bruteforce_startId', () => '200');
const endId = useState('bruteforce_endId', () => '3FF');
const delayMs = useState('bruteforce_delayMs', () => 100);
const testData = useState('bruteforce_testData', () => '00 00 00 00');

// State
const isRunning = ref(false);
const currentId = ref(0);
const testedCount = ref(0);
const totalCount = ref(0);
const successCount = ref(0);
const failedCount = ref(0);
const statusMessage = ref('');
const showFailed = ref(false);

// Results - persist across page navigation
const successfulIds = useState<Array<{ id: number }>>(
  'bruteforce_successfulIds',
  () => []
);
const failedIds = useState<Array<{ id: number }>>(
  'bruteforce_failedIds',
  () => []
);

// Progress
const progressPercent = computed(() => {
  if (totalCount.value === 0) return 0;
  return Math.round((testedCount.value / totalCount.value) * 100);
});

// Start brute force
const startBruteforce = async () => {
  // Parse start and end IDs
  const start = parseInt(startId.value, 16);
  const end = parseInt(endId.value, 16);

  if (isNaN(start) || isNaN(end) || start > end) {
    statusMessage.value = 'Invalid ID range!';
    return;
  }

  if (!port.value) {
    statusMessage.value = 'Port not connected!';
    return;
  }

  // Reset state
  isRunning.value = true;
  testedCount.value = 0;
  successCount.value = 0;
  failedCount.value = 0;
  successfulIds.value = [];
  failedIds.value = [];
  totalCount.value = end - start + 1;
  statusMessage.value = 'Starting brute force...';

  // Test each ID
  for (let id = start; id <= end; id++) {
    if (!isRunning.value) {
      statusMessage.value = 'Stopped by user';
      break;
    }

    currentId.value = id;
    testedCount.value++;

    // Send test packet
    const success = await sendTestPacket(id);

    if (success) {
      successCount.value++;
      successfulIds.value.push({ id });
    } else {
      failedCount.value++;
      failedIds.value.push({ id });
    }

    // Delay between packets
    if (id < end) {
      await new Promise((resolve) => setTimeout(resolve, delayMs.value));
    }
  }

  isRunning.value = false;
  const message = `Complete! Found ${successCount.value} working IDs out of ${totalCount.value} tested.`;
  statusMessage.value = message;
  showToast(message, 'success');
};

// Stop brute force
const stopBruteforce = () => {
  isRunning.value = false;
  statusMessage.value = 'Stopped';
};

// Track last received message from Arduino
const lastArduinoMessage = ref('');
const { currentOutput } = useSerialWorker();

// Watch for Arduino responses
watch(currentOutput, (newOutput) => {
  if (newOutput) {
    lastArduinoMessage.value = newOutput;
  }
});

// Send test packet to a specific ID
const sendTestPacket = async (id: number): Promise<boolean> => {
  if (!port.value) return false;

  // Build packet
  const dataParts = testData.value
    .trim()
    .split(/[\s,]+/)
    .filter((b) => b.length > 0);

  const dlc = dataParts.length;
  const packet = `${id.toString(16).toUpperCase()},0,0,${dlc},${dataParts.join(',')}`;

  let writer;
  try {
    // Clear last message
    lastArduinoMessage.value = '';

    writer = port.value.writable?.getWriter();
    if (!writer) return false;

    await writer.write(new TextEncoder().encode(packet + '\n'));
    writer.releaseLock();

    // Wait for Arduino response (max 200ms)
    const startTime = Date.now();
    while (Date.now() - startTime < 200) {
      if (lastArduinoMessage.value.includes('SUCCESS')) {
        return true;
      }
      if (lastArduinoMessage.value.includes('ERROR')) {
        return false;
      }
      await new Promise((resolve) => setTimeout(resolve, 10));
    }

    // Timeout - assume failure
    return false;
  } catch (error: any) {
    return false;
  }
};

// Copy successful ID to clipboard
const copyToSender = async (result: { id: number }) => {
  const dataParts = testData.value
    .trim()
    .split(/[\s,]+/)
    .filter((b) => b.length > 0);
  const dlc = dataParts.length;

  const canPacket = `${result.id.toString(16).toUpperCase()},0,0,${dlc},${dataParts.join(',')}`;

  try {
    await navigator.clipboard.writeText(canPacket);
    showToast(`Copied to clipboard: ${canPacket}`, 'success');
  } catch (error) {
    showToast('Failed to copy to clipboard', 'error');
  }
};
</script>

<style lang="scss" scoped>
.can-bruteforce {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

h3 {
  margin: 0;
  color: var(--text-color);
}

.warning {
  color: #ff9800;
  font-weight: 600;
  margin: 0;
  padding: 10px;
  background-color: rgba(255, 152, 0, 0.1);
  border-left: 3px solid #ff9800;
  border-radius: 5px;
}

.config-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.input-group label {
  min-width: 200px;
  font-weight: 600;
}

.input-small {
  width: 120px;
}

.input-large {
  flex: 1;
  font-family: monospace;
}

.button-group {
  display: flex;
  gap: 10px;
}

.btn-start {
  background-color: var(--color-primary);
  color: var(--text-color-dark);
  flex: 1;
}

.btn-start:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
}

.btn-stop {
  background-color: var(--color-danger);
  color: var(--text-color);
}

.btn-stop:hover:not(:disabled) {
  background-color: #c1314d;
}

.progress-section {
  padding: 15px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--color-primary);
  border-radius: 10px;
}

.progress-bar {
  width: 100%;
  height: 25px;
  background-color: var(--bg-color);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 10px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(
    90deg,
    var(--color-primary),
    var(--color-primary-dark)
  );
  transition: width 0.3s;
  border-radius: 10px;
}

.progress-text {
  margin: 5px 0;
  font-family: monospace;
  color: var(--text-color);
}

.results-section {
  padding: 15px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
}

.results-section h4 {
  margin: 0 0 10px 0;
  color: var(--text-color);
}

.btn-toggle {
  padding: 5px 10px;
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.id-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-height: 300px;
  overflow-y: auto;
}

.id-item {
  padding: 8px 12px;
  border-radius: 5px;
  font-family: monospace;
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
}

.id-item.success {
  background-color: rgba(0, 220, 130, 0.2);
  border: 1px solid var(--color-primary);
}

.id-item.success:hover {
  background-color: rgba(0, 220, 130, 0.3);
  transform: scale(1.01);
}

.id-item.failed {
  background-color: rgba(244, 63, 94, 0.1);
  border: 1px solid var(--color-danger);
  cursor: default;
}

.id-hex {
  font-weight: 600;
  color: var(--color-primary);
}

.id-item.failed .id-hex {
  color: var(--color-danger);
}

.id-decimal {
  color: var(--text-color-disabled);
  font-size: 0.9rem;
}

.id-action {
  margin-left: auto;
  font-size: 0.8rem;
  color: var(--color-primary);
}

.status-message {
  padding: 10px;
  background-color: rgba(0, 220, 130, 0.1);
  border-left: 3px solid var(--color-primary);
  border-radius: 5px;
  margin: 0;
  color: var(--color-primary);
}

.note {
  color: var(--text-color-disabled);
  font-style: italic;
  margin-top: 10px;
}

.connection-warning {
  color: #ff9800;
  font-weight: 600;
  margin: 0;
  padding: 10px;
  background-color: rgba(255, 152, 0, 0.1);
  border-left: 3px solid #ff9800;
  border-radius: 5px;
}
</style>
