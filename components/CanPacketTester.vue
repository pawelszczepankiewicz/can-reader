<template>
  <div class="packet-tester">
    <h3>CAN Packet Tester</h3>
    <p class="info">Pre-configured test sequences for finding volume control packets</p>

    <div class="presets-section">
      <h4>Ford Volume Control Test Sequences</h4>

      <div class="preset-list">
        <!-- Volume Down Tests -->
        <div class="preset-category">
          <h5>Volume Down Tests</h5>

          <div
            v-for="preset in volumeDownPresets"
            :key="preset.name"
            class="preset-item"
            @click="sendPreset(preset)"
          >
            <div class="preset-header">
              <span class="preset-name">{{ preset.name }}</span>
              <span class="preset-id">ID: 0x{{ preset.packets[0].id }}</span>
            </div>
            <div class="preset-description">{{ preset.description }}</div>
            <div class="preset-packets">
              {{ preset.packets.length }} packet(s)
            </div>
          </div>
        </div>

        <!-- Volume Up Tests -->
        <div class="preset-category">
          <h5>Volume Up Tests</h5>

          <div
            v-for="preset in volumeUpPresets"
            :key="preset.name"
            class="preset-item"
            @click="sendPreset(preset)"
          >
            <div class="preset-header">
              <span class="preset-name">{{ preset.name }}</span>
              <span class="preset-id">ID: 0x{{ preset.packets[0].id }}</span>
            </div>
            <div class="preset-description">{{ preset.description }}</div>
            <div class="preset-packets">
              {{ preset.packets.length }} packet(s)
            </div>
          </div>
        </div>

        <!-- Custom Tests -->
        <div class="preset-category">
          <h5>Other Common IDs</h5>

          <div
            v-for="preset in otherPresets"
            :key="preset.name"
            class="preset-item"
            @click="sendPreset(preset)"
          >
            <div class="preset-header">
              <span class="preset-name">{{ preset.name }}</span>
              <span class="preset-id">ID: 0x{{ preset.packets[0].id }}</span>
            </div>
            <div class="preset-description">{{ preset.description }}</div>
            <div class="preset-packets">
              {{ preset.packets.length }} packet(s)
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isSending" class="sending-indicator">
      <div class="spinner"></div>
      <p>Sending: {{ currentPresetName }}</p>
      <p class="packet-progress">Packet {{ currentPacketIndex + 1 }}/{{ totalPackets }}</p>
    </div>

    <div v-if="lastResult" class="result-section" :class="lastResult.success ? 'success' : 'error'">
      <h4>{{ lastResult.success ? '✅ Success' : '❌ Failed' }}</h4>
      <p><strong>{{ lastResult.presetName }}</strong></p>
      <p>{{ lastResult.message }}</p>
      <div v-if="lastResult.details" class="result-details">
        <p v-for="(detail, idx) in lastResult.details" :key="idx">{{ detail }}</p>
      </div>
    </div>

    <div class="custom-section">
      <h4>Add Custom Test</h4>
      <div class="input-group">
        <label>Name:</label>
        <input v-model="customName" type="text" placeholder="My Test" class="input-medium" />
      </div>
      <div class="input-group">
        <label>ID (hex):</label>
        <input v-model="customId" type="text" placeholder="2D3" class="input-small" />
      </div>
      <div class="input-group">
        <label>Data 1:</label>
        <input
          v-model="customData1"
          type="text"
          placeholder="3E 2A 02 20 00"
          class="input-medium"
        />
      </div>
      <div class="input-group">
        <label>Data 2 (optional):</label>
        <input
          v-model="customData2"
          type="text"
          placeholder="3E 2A 00 20 00"
          class="input-medium"
        />
      </div>
      <button @click="sendCustom" :disabled="!isConnected || isSending" class="btn-test">
        Test Custom
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSerialWorker } from '@/composables/useSerialWorker';

const isConnected = useState('isConnected');
const { port } = useSerialWorker();

interface Packet {
  id: string;
  rtr: string;
  ide: string;
  data: string;
}

interface Preset {
  name: string;
  description: string;
  packets: Packet[];
}

// State
const isSending = ref(false);
const currentPresetName = ref('');
const currentPacketIndex = ref(0);
const totalPackets = ref(0);
const lastResult = ref<{
  success: boolean;
  presetName: string;
  message: string;
  details?: string[];
} | null>(null);

// Custom test inputs
const customName = ref('');
const customId = ref('2D3');
const customData1 = ref('00 00 00 00');
const customData2 = ref('');

// Volume Down Presets (based on your successful IDs)
const volumeDownPresets = ref<Preset[]>([
  {
    name: 'Vol Down - 0x2D3 Standard',
    description: 'Press (02) + Release (00) pattern on 0x2D3',
    packets: [
      { id: '2D3', rtr: '0', ide: '0', data: '3E 2A 02 20 00' },
      { id: '2D3', rtr: '0', ide: '0', data: '3E 2A 00 20 00' },
    ],
  },
  {
    name: 'Vol Down - 0x2D5 Standard',
    description: 'Press (02) + Release (00) pattern on 0x2D5',
    packets: [
      { id: '2D5', rtr: '0', ide: '0', data: '3E 2A 02 20 00' },
      { id: '2D5', rtr: '0', ide: '0', data: '3E 2A 00 20 00' },
    ],
  },
  {
    name: 'Vol Down - 0x3D3 Standard',
    description: 'Press (02) + Release (00) pattern on 0x3D3',
    packets: [
      { id: '3D3', rtr: '0', ide: '0', data: '3E 2A 02 20 00' },
      { id: '3D3', rtr: '0', ide: '0', data: '3E 2A 00 20 00' },
    ],
  },
  {
    name: 'Vol Down - 0x3D8 Standard',
    description: 'Press (02) + Release (00) pattern on 0x3D8',
    packets: [
      { id: '3D8', rtr: '0', ide: '0', data: '3E 2A 02 20 00' },
      { id: '3D8', rtr: '0', ide: '0', data: '3E 2A 00 20 00' },
    ],
  },
  {
    name: 'Vol Down - 0x2F7 Alt Pattern',
    description: 'Alternative byte pattern on 0x2F7',
    packets: [
      { id: '2F7', rtr: '0', ide: '0', data: '00 2A 02 00 00' },
      { id: '2F7', rtr: '0', ide: '0', data: '00 2A 00 00 00' },
    ],
  },
]);

// Volume Up Presets
const volumeUpPresets = ref<Preset[]>([
  {
    name: 'Vol Up - 0x2D3 Standard',
    description: 'Press (02) + Release (00) pattern on 0x2D3',
    packets: [
      { id: '2D3', rtr: '0', ide: '0', data: '3E 2B 02 20 00' },
      { id: '2D3', rtr: '0', ide: '0', data: '3E 2B 00 20 00' },
    ],
  },
  {
    name: 'Vol Up - 0x2D5 Standard',
    description: 'Press (02) + Release (00) pattern on 0x2D5',
    packets: [
      { id: '2D5', rtr: '0', ide: '0', data: '3E 2B 02 20 00' },
      { id: '2D5', rtr: '0', ide: '0', data: '3E 2B 00 20 00' },
    ],
  },
  {
    name: 'Vol Up - 0x3D3 Standard',
    description: 'Press (02) + Release (00) pattern on 0x3D3',
    packets: [
      { id: '3D3', rtr: '0', ide: '0', data: '3E 2B 02 20 00' },
      { id: '3D3', rtr: '0', ide: '0', data: '3E 2B 00 20 00' },
    ],
  },
  {
    name: 'Vol Up - 0x3D8 Standard',
    description: 'Press (02) + Release (00) pattern on 0x3D8',
    packets: [
      { id: '3D8', rtr: '0', ide: '0', data: '3E 2B 02 20 00' },
      { id: '3D8', rtr: '0', ide: '0', data: '3E 2B 00 20 00' },
    ],
  },
]);

// Other test patterns
const otherPresets = ref<Preset[]>([
  {
    name: 'Test - 0x3B3 Zero Pattern',
    description: 'Common Ford audio ID with zero bytes',
    packets: [{ id: '3B3', rtr: '0', ide: '0', data: '00 00 00 00' }],
  },
  {
    name: 'Test - 0x2F0 Status',
    description: 'Status packet on 0x2F0',
    packets: [{ id: '2F0', rtr: '0', ide: '0', data: 'FF FF FF FF' }],
  },
  {
    name: 'Mute - 0x2D3',
    description: 'Possible mute command',
    packets: [
      { id: '2D3', rtr: '0', ide: '0', data: '3E 2C 02 20 00' },
      { id: '2D3', rtr: '0', ide: '0', data: '3E 2C 00 20 00' },
    ],
  },
]);

// Send preset sequence
const sendPreset = async (preset: Preset) => {
  if (!isConnected.value || isSending.value) return;

  isSending.value = true;
  currentPresetName.value = preset.name;
  totalPackets.value = preset.packets.length;
  const details: string[] = [];

  try {
    for (let i = 0; i < preset.packets.length; i++) {
      currentPacketIndex.value = i;
      const packet = preset.packets[i];

      const success = await sendPacket(packet);
      const status = success ? '✅' : '❌';
      details.push(
        `${status} Packet ${i + 1}: ID=0x${packet.id} Data=${packet.data} - ${success ? 'SUCCESS' : 'FAILED'}`
      );

      // Wait between packets
      if (i < preset.packets.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
    }

    const allSuccess = details.every((d) => d.startsWith('✅'));
    lastResult.value = {
      success: allSuccess,
      presetName: preset.name,
      message: allSuccess
        ? 'All packets sent successfully!'
        : 'Some packets failed. Check details below.',
      details,
    };
  } catch (error: any) {
    lastResult.value = {
      success: false,
      presetName: preset.name,
      message: `Error: ${error.message}`,
    };
  } finally {
    isSending.value = false;
  }
};

// Send custom test
const sendCustom = async () => {
  const packets: Packet[] = [];

  // Add first packet
  if (customData1.value.trim()) {
    packets.push({
      id: customId.value,
      rtr: '0',
      ide: '0',
      data: customData1.value,
    });
  }

  // Add second packet if provided
  if (customData2.value.trim()) {
    packets.push({
      id: customId.value,
      rtr: '0',
      ide: '0',
      data: customData2.value,
    });
  }

  if (packets.length === 0) {
    lastResult.value = {
      success: false,
      presetName: 'Custom Test',
      message: 'Please enter at least one data pattern',
    };
    return;
  }

  const preset: Preset = {
    name: customName.value || 'Custom Test',
    description: 'User-defined test',
    packets,
  };

  await sendPreset(preset);
};

// Send single packet
const sendPacket = async (packet: Packet): Promise<boolean> => {
  if (!port.value) return false;

  const dataParts = packet.data
    .trim()
    .split(/[\s,]+/)
    .filter((b) => b.length > 0);

  const dlc = dataParts.length;
  const canPacket = `${packet.id},${packet.rtr},${packet.ide},${dlc},${dataParts.join(',')}`;

  let writer;
  try {
    writer = port.value.writable?.getWriter();
    if (!writer) return false;

    await writer.write(new TextEncoder().encode(canPacket + '\n'));

    // Wait for response
    await new Promise((resolve) => setTimeout(resolve, 150));

    return true;
  } catch (error: any) {
    console.error('Send error:', error);
    return false;
  } finally {
    writer?.releaseLock();
  }
};
</script>

<style scoped>
.packet-tester {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  margin-top: 20px;
}

h3 {
  margin: 0;
  color: #fff;
}

h4 {
  margin: 10px 0;
  color: #64b5f6;
}

h5 {
  margin: 10px 0 5px 0;
  color: #90caf9;
  font-size: 1rem;
}

.info {
  color: #90caf9;
  margin: 0;
  font-size: 0.95rem;
}

.presets-section {
  padding: 15px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 4px;
}

.preset-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.preset-category {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.preset-item {
  padding: 12px;
  background: rgba(33, 150, 243, 0.1);
  border: 1px solid #2196f3;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.preset-item:hover {
  background: rgba(33, 150, 243, 0.2);
  transform: translateX(4px);
  border-color: #64b5f6;
}

.preset-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.preset-name {
  font-weight: 600;
  color: #fff;
}

.preset-id {
  font-family: monospace;
  color: #4caf50;
  font-size: 0.9rem;
}

.preset-description {
  color: #aaa;
  font-size: 0.9rem;
  margin-bottom: 5px;
}

.preset-packets {
  color: #888;
  font-size: 0.85rem;
  font-style: italic;
}

.sending-indicator {
  padding: 15px;
  background: rgba(255, 152, 0, 0.1);
  border: 2px solid #ff9800;
  border-radius: 4px;
  text-align: center;
}

.spinner {
  width: 40px;
  height: 40px;
  margin: 0 auto 10px auto;
  border: 4px solid rgba(255, 152, 0, 0.3);
  border-top-color: #ff9800;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.packet-progress {
  color: #ff9800;
  font-weight: 600;
  margin: 5px 0 0 0;
}

.result-section {
  padding: 15px;
  border-radius: 4px;
  border: 2px solid;
}

.result-section.success {
  background: rgba(76, 175, 80, 0.1);
  border-color: #4caf50;
}

.result-section.error {
  background: rgba(244, 67, 54, 0.1);
  border-color: #f44336;
}

.result-section h4 {
  margin: 0 0 10px 0;
}

.result-section.success h4 {
  color: #4caf50;
}

.result-section.error h4 {
  color: #f44336;
}

.result-section p {
  margin: 5px 0;
}

.result-details {
  margin-top: 10px;
  padding: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9rem;
}

.custom-section {
  padding: 15px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.input-group label {
  min-width: 120px;
  font-weight: 500;
}

.input-small {
  width: 100px;
  padding: 6px 10px;
  border: 1px solid #444;
  border-radius: 4px;
  background: #1a1a1a;
  color: #fff;
}

.input-medium {
  flex: 1;
  padding: 6px 10px;
  border: 1px solid #444;
  border-radius: 4px;
  background: #1a1a1a;
  color: #fff;
  font-family: monospace;
}

.btn-test {
  padding: 10px 20px;
  background: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-test:hover:not(:disabled) {
  background: #1976d2;
}

.btn-test:disabled {
  background: #555;
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
