<template>
  <div class="can-sender">
    <div class="serial-connection">
      <div class="serial-connection-container">
        <ToggleSerialConnection />
        <PortConnectionStatus />
        <label for="can-input">Enter CAN Data:</label>
        <input
          id="can-input"
          v-model="canData"
          type="text"
          placeholder="092,0,0,19,44,11,94,0B,B8,15,7C"
        />
        <button @click="sendCanData" :disabled="!isConnected">Send</button>
      </div>
      <OutputBox />
    </div>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
    <SavedCanMessages @chooseMessage="setMessageFromSaved" />
    <CanObdTable />
  </div>
</template>

<script setup>
import { useSerialWorker } from '@/composables/useSerialWorker';

const { port } = useSerialWorker();
const isConnected = useState('isConnected');

// const canData = ref('092,0,0,19,44,11,94,0B,B8,15,7C');
const canData = ref('2D8,0,0,3,E8,2A,10');
const errorMessage = ref('');

const canDataValid = computed(() => validateCanString(canData.value));

const setMessageFromSaved = (message) => {
  canData.value = `${message.id},${message.rtr},${message.ide},${message.dataArray.join(',')}`;
};

const sendCanData = async () => {
  if (!canDataValid.value) {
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

<style lang="scss" scoped>
.serial-connection {
  display: flex;
  gap: 30px;

  &-container {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}

.can-sender {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.error {
  margin: 20px 0 0 0;
}
</style>
