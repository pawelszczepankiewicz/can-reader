<template>
  <div>
    <div>
      <InfoPanel>Please remember to select DBC file in the sidebar!</InfoPanel>
      <div class="dbc-wrapper">
        <div>
          <div class="can-input">
            <label for="rawData">Enter raw CAN data:</label>
            <input
              id="rawData"
              v-model="rawCANData"
              placeholder="id, rtr, ide, data"
            />
            <p class="sample">Sample:</p>
            <p class="sample-data-header">ID,RTR,IDE,DATA</p>
            <p class="sample-data">092,0,0,19,44,11,94,0B,B8,15,7C</p>
            <button @click="handleDecode">
              <Icon name="tabler:zoom-check" size="1.5em" />Decode
            </button>
          </div>
        </div>
        <div class="decoded-data">
          <h2 class="decoded-data-header">Decoded Data:</h2>
          <pre>{{ JSON.stringify(decodedData, null, 2) }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const decodedData = ref('');
// const rawCANData = ref('092,0,0,19,44,11,94,0B,B8,15,7C');
const rawCANData = ref('59E,0,0,8,9E,10,FF,FF,9E,FF,FF,FF');

const globalDbcData = useState('globalDbcData');

const handleDecode = () => {
  const result = decodeCanData(rawCANData.value, globalDbcData.value);
  decodedData.value = result;
};
</script>

<style lang="scss" scoped>
.dbc-wrapper {
  display: flex;
  gap: 30px;
}

.dbc-select {
  display: flex;
  flex-direction: column;
  min-width: 350px;
  gap: 10px;
}

.can-input {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.decoded-data {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  background: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  padding: 15px;
  border-radius: 10px;
  justify-content: center;
  flex-grow: 1;

  &-header {
    margin: 0;
  }
}

.sample {
  margin: 0;

  &-data {
    margin: 0;
    font-size: 18px;
    font-style: italic;

    &-header {
      margin: 0;
      letter-spacing: 1px;
      color: var(--color-primary);
    }
  }
}
</style>
