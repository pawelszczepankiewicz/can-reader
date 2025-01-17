<template>
  <div class="serial-decoder">
    <div class="serial-connection">
      <div>
        <button @click="toggleConnection" :disabled="isConnected === null">
          <Icon name="hugeicons:connect" size="1.5em" />{{
            isConnected
              ? 'Disconnect from Serial Port'
              : 'Connect to Serial Port'
          }}
        </button>

        <h3>
          Number of COM ports recognized by browser:
          <span class="color-primary">{{ ports.length }}</span>
        </h3>
        <h4>
          Port connection status:
          <span
            class="port-status"
            :class="{
              'color-danger': !isConnected,
              'color-primary': isConnected,
            }"
          >
            {{ isConnected }}</span
          >
        </h4>
        <p v-for="(port, index) in ports">
          {{ index + 1 }}. PORT connection status:.
          <span
            class="port-status"
            :class="{
              'color-danger': !port.connected,
              'color-primary': port.connected,
            }"
            >{{ port.connected.toString() }}</span
          >
        </p>
      </div>

      <div class="output">
        <p class="output-label">Output:</p>
        <pre v-if="output.length > 0">{{ output.join('\n') }}</pre>
        <p class="output-no-data" v-else>No data available.</p>
      </div>
    </div>
    <ClientOnly>
      <CanDataTable
        @disconnect="disconnectFromArduino"
        :rawData="currentOutput"
      />
    </ClientOnly>
  </div>
</template>

<script setup>
// Reactive state variables
const isConnected = ref(false);
const output = ref([]);
const currentOutput = ref([]);
const ports = ref([]);
const currentBytes = ref(null);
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
    printToOutput('Connected to Arduino. Waiting for data...');

    const decoder = new TextDecoder('utf-8');
    let buffer = ''; // Buffer to store partial data
    reader = port.readable.getReader();

    while (true) {
      const { value, done } = await reader.read();
      currentBytes.value = value;
      if (done) break;

      // Decode the chunk and add it to the buffer
      buffer += decoder.decode(value);

      // Process lines from the buffer
      let lines = buffer.split('\r\n');
      buffer = lines.pop(); // Keep the incomplete line in the buffer

      for (const line of lines) {
        currentprintToOutput(line.trim()); // Add complete lines to output

        // Keep array size to 100 items
        if (currentOutput.value.length > 100) {
          currentOutput.value.shift(); // Remove the oldest item if array exceeds size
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

const printToOutput = (data) => {
  if (output.value.length > 3) {
    output.value.shift();
  }
  output.value.push(data);
};

onMounted(async () => {
  try {
    ports.value = await navigator.serial.getPorts();
  } catch (err) {
    console.error('Error checking port connection:', err);
    printToOutput(`Error: ${err.message}`);
  }
});
</script>

<style lang="scss" scoped>
.output {
  background: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  padding: 15px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;

  &-label {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }

  &-no-data {
    margin-bottom: 0;
    font-style: italic;
  }
}

.serial-connection {
  display: flex;
  gap: 30px;
}

.port-status {
  text-transform: uppercase;
  font-weight: 600;
}
</style>
