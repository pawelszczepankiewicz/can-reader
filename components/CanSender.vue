<template>
  <div class="can-sender">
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
</template>

<script setup>
import { ref } from 'vue';

const isConnected = useState('isConnected');

const canData = ref('092,0,0,19,44,11,94,0B,B8,15,7C');

const sendCanData = async () => {
  if (!canData.value) {
    alert('Please enter CAN data.');
    return;
  }

  // Validate format (ID, RTR, IDE, DataBytes)
  const canRegex = /^[0-9A-Fa-f]+,\d,\d(,[0-9A-Fa-f]{1,2})+$/;
  if (!canRegex.test(canData.value)) {
    alert('Invalid CAN data format!');
    return;
  }

  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(canData.value + '\n'); // Ensure newline termination
    await navigator.serial.outputStream.getWriter().write(data);
    alert('CAN packet sent!');
  } catch (error) {
    console.error('Error sending CAN data:', error);
    alert('Failed to send CAN packet.');
  }
};
</script>

<style scoped>
.can-sender {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
