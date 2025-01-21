<template>
  <button @click="toggleConnection" :disabled="isSerialConnected === null">
    <Icon name="hugeicons:connect" size="1.5em" />{{
      isSerialConnected
        ? 'Disconnect from Serial Port'
        : 'Connect to Serial Port'
    }}
  </button>
</template>

<script setup lang="ts">
const {
  isConnected: isSerialConnected,
  connectToArduino,
  disconnect,
} = useSerialWorker();

const isConnected = useState('isConnected');

isConnected.value = isSerialConnected;

const toggleConnection = async () => {
  if (isSerialConnected.value) {
    await disconnect();
  } else {
    await connectToArduino();
  }
};
</script>
