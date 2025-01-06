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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

// Reactive state variables
const isConnected = ref(false); // null: not connected, true: connected, false: disconnected
const output = ref([]);
const ports = ref([]);
let port = null;
let reader = null;

// Function to connect or disconnect from Arduino
const toggleConnection = async () => {
  if (isConnected.value) {
    // If connected, disconnect
    await disconnectFromArduino();
  } else {
    // If not connected, connect
    await connectToArduino();
  }
};

// Function to connect to Arduino
const connectToArduino = async () => {
  console.log(ports);

  try {
    // Request a port from the user
    port = await navigator.serial.requestPort();
    await port.open({ baudRate: 9600 });

    isConnected.value = true;
    output.value.push('Connected to Arduino. Waiting for data...');

    // Start reading data
    reader = port.readable.getReader();

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      const rawData = new TextDecoder().decode(value).trim();
      output.value.push(rawData);
    }
  } catch (err) {
    console.error('Error connecting to Arduino:', err);
    output.value.push(`Error: ${err.message}`);
  }
};

const readData = () => {};

// Function to disconnect from Arduino
const disconnectFromArduino = async () => {
  console.log(ports);

  try {
    // Ensure that the reader lock is released before closing the port
    if (reader) {
      reader.releaseLock(); // Release the lock on the reader
      reader = null; // Set reader to null to avoid using it again
    }

    // Check if the port is open before attempting to close it
    if (port && port.readable) {
      await port.close(); // Close the port only if it's open
      port = null; // Set port to null after closing
    }

    isConnected.value = false;
    output.value.push('Disconnected from Arduino.');
  } catch (err) {
    console.error('Error disconnecting from Arduino:', err);
    output.value.push(`Error: ${err.message}`);
  }
};

// Check if port is already open when component is mounted
onMounted(async () => {
  try {
    ports.value = await navigator.serial.getPorts();
    // if (ports.length > 0) {
    //   port = ports[0]; // Assuming you want to connect to the first available port
    //   isConnected.value = true;
    //   output.value.push('Already connected to Arduino.');
    // }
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
