<template>
  <div class="can-decoder">
    <h2>OBD-II PIDs</h2>
    <div class="table-wrapper">
      <table class="can-table">
        <thead>
          <tr>
            <th style="width: 50px">PID Hex</th>
            <th style="width: 50px">PID Dec</th>
            <th style="width: 30px">Data bytes returned</th>
            <th style="width: 30px">Description</th>
            <th style="width: 30px">Min</th>
            <th style="width: 30px">Max</th>
            <th style="width: 30px">Units</th>
            <th>Formula Description</th>
            <th style="width: 150px">Response</th>
            <th style="width: 120px">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="data in standardObdRequests" :key="data.dataString">
            <td>{{ data.pid }}</td>
            <td>{{ hexToDecimal(data.pid) }}</td>
            <td>{{ data.dataBytesReturned }}</td>
            <td>{{ data.description }}</td>
            <td>{{ data.min }}</td>
            <td>{{ data.max }}</td>
            <td>{{ data.units }}</td>
            <td>{{ data.formulaDescription }}</td>
            <td class="response-cell">
              <span v-if="responses[data.pid]" class="response-value">
                {{ responses[data.pid] }}
              </span>
              <span v-else class="no-response">-</span>
            </td>
            <td class="actions">
              <button
                @click="sendOBDRequest(data)"
                :disabled="!isConnected"
                class="send-button"
              >
                {{ isConnected ? 'Send' : 'Connect First' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import standardObdRequests from '~/data/standard-obd-requests.js';
import { useSerialWorker } from '@/composables/useSerialWorker';

const isConnected = useState('isConnected');
const { port, currentOutput } = useSerialWorker();
const { showToast } = useToast();
const responses = ref({});
const pendingRequests = ref({});

// Watch for incoming CAN responses
watch(currentOutput, (newOutput) => {
  if (!newOutput) return;

  // Parse CAN response: format is "ID,RTR,IDE,DLC,DATA..."
  const parts = newOutput.trim().split(',');
  if (parts.length < 5) return;

  const canId = parts[0].toUpperCase();
  const data = parts.slice(4); // Get data bytes

  // OBD responses come from ID 7E8-7EF (ECU responses to 7DF broadcast)
  if (canId.startsWith('7E') && data.length >= 3) {
    // OBD response format: [Length, Mode+0x40, PID, Data...]
    const mode = parseInt(data[1], 16);
    const pid = data[2].toUpperCase();

    // Check if this is a Mode 01 response (0x41)
    if (mode === 0x41 && data.length > 3) {
      const pidData = data.slice(3); // Get actual data bytes
      const pidRequest = standardObdRequests.find(
        (req) => req.pid.toUpperCase() === pid
      );

      if (pidRequest) {
        // Calculate the value using the formula
        let calculatedValue = 'N/A';

        if (pidRequest.formulaFunction) {
          try {
            const bytes = pidData.map((d) => parseInt(d, 16));
            const result = pidRequest.formulaFunction(...bytes);
            calculatedValue = `${result.toFixed(2)} ${pidRequest.units}`;
          } catch (err) {
            calculatedValue = 'Error';
          }
        } else {
          // For bit-encoded or special PIDs, show raw data
          calculatedValue = pidData.join(' ');
        }

        responses.value[pid] = calculatedValue;
      }
    }
  }
});

const sendOBDRequest = async (pidData) => {
  if (!port.value) {
    console.error('Port not connected');
    return;
  }

  try {
    const writer = port.value.writable?.getWriter();
    if (!writer) {
      console.error('Serial port is not open');
      return;
    }

    await writer.write(new TextEncoder().encode(pidData.dataString + '\n'));
    writer.releaseLock();

    // Mark as pending
    pendingRequests.value[pidData.pid] = true;

    // Show success toast
    showToast(`OBD request sent: ${pidData.description}`, 'success');

    // Clear pending after timeout
    setTimeout(() => {
      delete pendingRequests.value[pidData.pid];
    }, 2000);
  } catch (error) {
    console.error('Error sending OBD request:', error);
  }
};
</script>

<style lang="scss" scoped>
.can-decoder {
  margin: 0;
}

.table-wrapper {
  overflow-x: auto;
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
}

.can-table {
  width: 100%;
  border-collapse: collapse;
}

.actions {
  text-align: center;
}

.send-button {
  padding: 6px 12px;
  font-size: 0.9rem;
  min-width: 100px;
  margin: 0 auto;
}

.response-cell {
  text-align: center;
  font-family: monospace;
}

.response-value {
  color: var(--color-primary);
  font-weight: 600;
}

.no-response {
  color: var(--text-color-disabled);
}
</style>
