<template>
  <div class="serial-decoder">
    <h1>CAN Bus Decoder</h1>
    <p v-for="(port, index) in ports">{{ index + 1 }}. {{ port.connected }}</p>
    <!-- Connect/Disconnect Button -->
    <button @click="toggleConnection" :disabled="isConnected === null">
      {{ isConnected ? 'Disconnect from Arduino' : 'Connect to Arduino' }}
    </button>

    <!-- Output Logs -->
    <div class="output">
      <h2>Output:</h2>
      <pre>{{ output.join('\n') }}</pre>
    </div>
    <div class="output-current">
      <h2>Current Output:</h2>
    </div>

    <!-- Pass currentOutput as rawData to CanDataTable -->
    <CanDataTable :rawData="currentOutput" />
  </div>
</template>

<script setup>
// Reactive state variables
const isConnected = ref(false);
const output = ref([]);
const currentOutput = ref([]); // Ensure this is an array to hold multiple data items
const ports = ref([]);
let port = null;
let reader = null;

// Function to connect or disconnect from Arduino
const toggleConnection = async () => {
  if (isConnected.value) {
    await disconnectFromArduino();
  } else {
    await connectToArduino();
  }
};

const connectToArduino = async () => {
  try {
    port = await navigator.serial.requestPort();
    await port.open({ baudRate: 250000 });
    isConnected.value = true;
    output.value.push('Connected to Arduino. Waiting for data...');

    reader = port.readable.getReader();
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const rawData = new TextDecoder('utf-8').decode(value).trim();

      currentOutput.value.push(rawData);

      // // Keep array size to 100 items
      // if (currentOutput.value.length > 100) {
      //   currentOutput.value.shift(); // Remove the oldest item if array exceeds size
      // }
    }
  } catch (err) {
    console.error('Error connecting to Arduino:', err);
    output.value.push(`Error: ${err.message}`);
  }
};

const disconnectFromArduino = async () => {
  try {
    if (reader) {
      reader.releaseLock();
      reader = null;
    }

    if (port && port.readable) {
      await port.close();
      port = null;
    }

    isConnected.value = false;
    output.value.push('Disconnected from Arduino.');
  } catch (err) {
    console.error('Error disconnecting from Arduino:', err);
    output.value.push(`Error: ${err.message}`);
  }
};

onMounted(async () => {
  try {
    ports.value = await navigator.serial.getPorts();
  } catch (err) {
    console.error('Error checking port connection:', err);
    output.value.push(`Error: ${err.message}`);
  }
});
</script>

<style scoped>
.serial-decoder {
  font-family: Arial, sans-serif;
  padding: 20px;
}

button {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  font-size: 16px;
  margin-bottom: 20px;
  border-radius: 5px;
}

button:disabled {
  background-color: gray;
  cursor: not-allowed;
}

.output {
  background: #f8f9fa;
  border: 1px solid #ccc;
  padding: 15px;
  border-radius: 5px;
  max-height: 300px;
  overflow-y: auto;
}
</style>
