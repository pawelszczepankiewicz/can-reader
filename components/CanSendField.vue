<template>
  <label for="can-input">Enter CAN Data:</label>
  <input
    id="can-input"
    v-model="canData"
    type="text"
    placeholder="092,0,0,19,44,11,94,0B,B8,15,7C"
  />
  <button @click="sendCanData" :disabled="!isConnected">Send</button>
  <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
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

const errorMessage = ref('');

const canData = ref('2D8,0,0,3,E8,2A,10');

watch(
  () => props.canRaw,
  () => {
    canData.value = props.canRaw;
  },
  { immediate: true }
);

const sendCanData = async () => {
  if (!validateCanString(canData.value)) {
    errorMessage.value = 'Invalid CAN data format!';
    return;
  }

  if (!port.value) {
    errorMessage.value = 'Port not connected!';
    return;
  }

  let writer; // ✅ Define writer here to be accessible in finally block

  try {
    errorMessage.value = '';
    writer = port.value.writable?.getWriter();
    if (!writer) {
      errorMessage.value = 'Serial port is not open. Please connect first.';
      return;
    }

    await writer.write(new TextEncoder().encode(canData.value + '\n'));
    console.log('Sent data:', canData.value);
  } catch (error) {
    errorMessage.value = error.message;
    console.error('Error sending CAN data:', error);
  } finally {
    writer?.releaseLock(); // ✅ No more "writer is not defined" error
  }
};
</script>
