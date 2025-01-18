<template>
  <div class="serial-decoder">
    <div class="serial-connection">
      <div>
        <ToggleSerialConnection />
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
      <CanDataTable />
    </ClientOnly>
  </div>
</template>

<script setup>
import rawTestCanData from '~/data/sample-raw-can-data.js';
const testData = computed(() => rawTestCanData);
const output = useState('output');

// SIMULATE CAN DATA INCOMING
const currentOutput = useState('currentOutput');
if (false) {
  const intervalId = ref(null);
  onMounted(async () => {
    intervalId.value = simulateCanData(
      testData.value,
      (data) => {
        currentOutput.value = data;
      },
      10
    );
  });
  onUnmounted(() => {
    clearInterval(intervalId.value);
  });
  function simulateCanData(dataArray, callback, interval) {
    let index = 0;

    return setInterval(() => {
      callback(dataArray[index]);
      index = (index + 1) % dataArray.length; // Loop back to 0 when reaching the end
    }, interval);
  }
}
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
