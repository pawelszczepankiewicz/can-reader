<template>
  <div class="serial-decoder">
    <div class="serial-connection">
      <div>
        <ClientOnly>
          <ToggleSerialConnection />
        </ClientOnly>
        <NumberOfPorts />
        <PortConnectionStatus />
        <AvailablePorts />
      </div>

      <div class="output">
        <p class="output-label">Output:</p>
        <pre v-if="output.length > 0">{{ output.join('\n') }}</pre>
        <p class="output-no-data" v-else>No data available.</p>
      </div>
    </div>
    <ClientOnly>
      <button
        :class="{ 'bg-color-danger': isSampleDataRunning }"
        @click="toggleSampleData"
        :disabled="isConnected"
      >
        {{ isSampleDataRunning ? 'Stop Sample Data' : 'Start Sample Data' }}
      </button>
      <CanDataTable :testOutput="testOutput" />
    </ClientOnly>
  </div>
</template>

<script setup>
import rawTestCanData from '~/data/sample-raw-can-data.js';
const output = useState('output');
const isSampleDataRunning = useState('isSampleDataRunning');
const isConnected = useState('isConnected');

const testOutput = ref('');

const testData = computed(() => rawTestCanData);

const toggleSampleData = () => {
  if (isConnected.value) {
    printToOutput('Close Serial Connection to use Sample Data');
    return;
  }

  if (isSampleDataRunning.value) {
    stopSampleData();
    isSampleDataRunning.value = false;
  } else {
    startSampleData();
    isSampleDataRunning.value = true;
  }
};

// SIMULATE CAN DATA INCOMING
const intervalId = ref(null);

const startSampleData = () => {
  intervalId.value = simulateCanData(
    testData.value,
    (data) => {
      testOutput.value = data;
    },
    10
  );
};

function simulateCanData(dataArray, callback, interval) {
  let index = 0;

  return setInterval(() => {
    callback(dataArray[index]);
    index = (index + 1) % dataArray.length; // Loop back to 0 when reaching the end
  }, interval);
}

const stopSampleData = () => {
  clearInterval(intervalId.value);
};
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

.bg-color-danger {
  background-color: var(--color-danger);
}
</style>
