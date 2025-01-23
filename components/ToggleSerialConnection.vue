<template>
  <button @click="toggleConnection" :disabled="isSampleDataRunning">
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

const isSampleDataRunning = useState('isSampleDataRunning');
const isConnected = useState('isConnected');

isConnected.value = isSerialConnected;

const toggleConnection = async () => {
  if (isSerialConnected.value) {
    await disconnect();
  } else {
    await connectToArduino();
  }
};

// Clean up before navigating away from this route
onBeforeRouteLeave(async (to, from, next) => {
  await disconnect(); // Ensure disconnection before leaving the route
  next();
});

// Ensure disconnection if the component is unmounted
onUnmounted(async () => await disconnect());
</script>
