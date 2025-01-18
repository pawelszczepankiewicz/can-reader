<template>
  <button @click="toggleConnection" :disabled="isConnected === null">
    <Icon name="hugeicons:connect" size="1.5em" />{{
      isConnected ? 'Disconnect from Serial Port' : 'Connect to Serial Port'
    }}
  </button>
</template>

<script setup lang="ts">
const isConnected = useState('isConnected');
const currentOutput = useState('currentOutput');

const currentBytes = ref(null);

let port = null;
let reader = null;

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
    printToOutput('Connected to Arduino. Waiting for data...');

    const decoder = new TextDecoder('utf-8');
    let buffer = ''; // Buffer to store partial data
    reader = port.readable.getReader();

    while (true) {
      const { value, done } = await reader.read();
      currentBytes.value = value;
      if (done) break;

      buffer += decoder.decode(value);
      let lines = buffer.split('\r\n');
      buffer = lines.pop();

      for (const line of lines) {
        // TODO need to seend data and just overwrite same ID
        currentOutput.value.push(line.trim());

        if (currentOutput.value.length > 100) {
          currentOutput.value.shift();
        }
      }
    }
  } catch (err) {
    console.error('Error connecting to Arduino:', err);
    printToOutput(`Error: ${err.message}`);
  } finally {
    if (reader) reader.releaseLock();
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
    printToOutput('Disconnected from Arduino.');
  } catch (err) {
    console.error('Error disconnecting from Arduino:', err);
    printToOutput(`Error: ${err.message}`);
  }
};
</script>
