<template>
  <div class="serial-decoder">
    <ClientOnly>
      <div class="serial-connection">
        <div>
          <ToggleSerialConnection />
          <NumberOfPorts />
          <PortConnectionStatus />
          <AvailablePorts />
        </div>
        <OutputBox />
      </div>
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
.serial-connection {
  display: flex;
  gap: 30px;
}

.bg-color-danger {
  background-color: var(--color-danger);
}
</style>
