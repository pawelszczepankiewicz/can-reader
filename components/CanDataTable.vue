<template>
  <div class="can-decoder">
    <h2>CAN Bus Data Table</h2>
    <SampleDataButton />
    <div class="excluded">
      <h3>Excluded IDs:</h3>
      <p class="excluded-list" v-if="excludedIds.length">
        <span
          v-for="eid in excludedIds"
          class="eid"
          @click="removeExcludedId(eid)"
          >{{ eid }}</span
        >
      </p>
      <p class="excluded-list-text" v-else>None</p>
    </div>

    <div class="table-wrapper">
      <table v-if="!(Object.keys(decodedData).length === 0)" class="can-table">
        <thead>
          <tr>
            <th style="width: 50px">ID Hex</th>
            <th style="width: 50px">ID Decimal</th>
            <th style="width: 30px">RTR</th>
            <th style="width: 30px">IDE</th>
            <th style="width: 30px">DLC</th>
            <th class="display-mode" @click="changeDataDisplayMode">
              Data - {{ dataDisplayMode }} [click]
            </th>
            <th style="width: 100px">DBC Parsed</th>
            <th style="width: 250px">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="data in decodedData"
            v-show="!excludedIds.includes(data.id)"
            :key="data.id"
            :class="{ 'is-read': idMakrkedAsRead.includes(data.id) }"
          >
            <td>
              {{ data.id }}
            </td>
            <td>{{ hexToDecimal(data.id) }}</td>
            <td>{{ data.rtr }}</td>
            <td>{{ data.ide }}</td>
            <td>{{ data.dlc }}</td>
            <td>
              <div v-if="dataDisplayMode === 'hex'">
                {{ data.dataArray.join(' ') }}
              </div>
              <div v-if="dataDisplayMode === 'decimal'">
                <span v-for="byte in data.dataArray">
                  {{ hexToDecimal(byte) + ' ' }}
                </span>
              </div>
              <div v-if="dataDisplayMode === 'binary'">
                <span v-for="byte in data.dataArray">
                  {{ hexToBinary(byte) + ' ' }}
                </span>
              </div>
            </td>
            <td>
              <div class="decoded-message" @click="showDecodedMessage(data.id)">
                Decode<Icon name="material-symbols:info" size="1em" />
                <div
                  v-if="showDecodedMessageId === data.id"
                  class="decoded-message-hover"
                >
                  <div v-if="computedDecodedMessages[data.id].id">
                    <p class="decoded-message-hover-title color-primary">
                      ID: {{ computedDecodedMessages[data.id].id }} -
                      {{ computedDecodedMessages[data.id].name }}
                    </p>
                    <p
                      v-for="(signal, key) in computedDecodedMessages[data.id]
                        .signals"
                    >
                      {{ key }}: {{ signal }}
                    </p>
                  </div>
                  <div v-else>No translation found!</div>
                  <span
                    class="decoded-message-hover-close"
                    @click.stop="showDecodedMessage(null)"
                    ><Icon name="material-symbols:close" size="1em"
                  /></span>
                </div>
              </div>
            </td>
            <td class="status">
              <div class="status-container">
                <div class="status-read">
                  <input
                    id="checkbox"
                    type="checkbox"
                    :value="data.id"
                    @change="
                      (event) => markAsRead(data.id, event.target.checked)
                    "
                  />
                  <label for="checkbox">Mark read</label>
                </div>
                <div class="status-exclude">
                  <span class="status-icon" @click="excludeId(data.id)">
                    <Icon name="material-symbols:close" size="1em" />
                  </span>
                  <span>Exclude</span>
                </div>
                <div class="status-save" @click="saveMessage(data)">
                  <span>Save</span>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="Object.keys(decodedData).length === 0">No data available</p>
    <p v-else>
      <button class="clear-button" @click="clearTable">Clear Table</button>
    </p>
  </div>
</template>

<script setup>
const props = defineProps({
  testOutput: {
    type: String,
  },
});

const globalDbcData = useState('globalDbcData');
const savedCanMessages = useState('savedCanMessages');

const { currentOutput } = useSerialWorker();

const decodedData = ref({});
const idMakrkedAsRead = ref([]);
const excludedIds = ref([]);
const showDecodedMessageId = ref(null);
const dataDisplayMode = ref('hex');

const changeDataDisplayMode = () => {
  if (dataDisplayMode.value === 'hex') {
    dataDisplayMode.value = 'decimal';
  } else if (dataDisplayMode.value === 'decimal') {
    dataDisplayMode.value = 'binary';
  } else {
    dataDisplayMode.value = 'hex';
  }
};

const saveMessage = (data) => {
  savedCanMessages.value.push(data);
};

const showDecodedMessage = (id) => {
  if (showDecodedMessageId.value === id) {
    showDecodedMessageId.value = null;
  } else {
    showDecodedMessageId.value = id;
  }
};

const excludeId = (id) => {
  if (excludedIds.value.includes(id)) {
    return;
  } else {
    excludedIds.value.push(id);
  }
};

const removeExcludedId = (id) => {
  excludedIds.value = excludedIds.value.filter((i) => i !== id);
};

const markAsRead = (id, checked) => {
  if (!checked) {
    idMakrkedAsRead.value = idMakrkedAsRead.value.filter((i) => i !== id);
  } else {
    idMakrkedAsRead.value.push(id);
  }
};

const updateDecodedData = (parsedData) => {
  if (parsedData?.id) {
    decodedData.value[parsedData.id] = parsedData;
  }
};

const clearTable = () => {
  decodedData.value = {};
  idMakrkedAsRead.value = [];
  excludedIds.value = [];
};

const computedDecodedMessages = computed(() => {
  if (!decodedData.value) return {};

  const result = {};

  for (const id in decodedData.value) {
    const data = decodedData.value[id];
    const decoded = decodeCanData(
      `${data.id},${data.rtr},${data.ide},${data.dataArray.join(',')}`,
      globalDbcData.value
    );
    result[id] = decoded.error ? decoded.error : decoded;
  }

  return result;
});

watch(
  () => currentOutput.value,
  (newRawData) => {
    if (!newRawData || newRawData.length === 0) {
      return;
    }

    const parsedData = parseRawCanData(newRawData);
    updateDecodedData(parsedData);
  },
  { immediate: true, deep: true }
);

watch(
  () => props.testOutput,
  (newRawData) => {
    if (!newRawData || newRawData.length === 0) {
      return;
    }

    const parsedData = parseRawCanData(newRawData);
    updateDecodedData(parsedData);
  },
  { immediate: true, deep: true }
);

watch(globalDbcData, () => {}, { deep: true });
</script>

<style lang="scss" scoped>
.can-decoder {
  margin: 30px 0 0 0;
}

.display-mode {
  &:hover {
    text-decoration: underline;
    color: var(--color-primary);
    cursor: pointer;
  }
}

.is-read {
  color: var(--bg-color-light);
  font-weight: 600;
}

.excluded {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 10px;

  h3 {
    margin: 0;
  }

  &-list {
    margin: 0;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  &-list-text {
    margin: 0;
    display: inline-block;
    font-style: italic;
  }
}

.eid {
  border: 1px solid var(--color-danger);
  border-radius: 5px;
  padding: 2px 4px;
  font-weight: 600;
  cursor: pointer;
}

.status {
  p {
    margin: 0;
  }

  &-container {
    display: flex;
    gap: 5px;
    justify-content: space-around;
    align-items: center;
  }

  &-read {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
  }

  &-exclude {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
  }

  &-icon {
    margin: 0;
    height: 16px;
    color: var(--color-danger);
    border: 1px solid var(--color-danger);
    border-radius: 5px;
    padding: 0;
    cursor: pointer;
  }

  &-save {
    color: var(--color-primary);
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }
}

.decoded-message {
  position: relative;
  cursor: pointer;
  display: flex;
  gap: 5px;
  justify-content: center;
  align-items: center;
  text-decoration: underline;

  &:hover {
    color: var(--color-primary);
  }

  &-hover {
    display: block;
    position: absolute;
    bottom: 25px;
    left: 36%;
    width: 100%;
    min-width: 250px;
    max-width: 350px;
    z-index: 2;

    background-color: var(--bg-color-medium);
    border: 1px solid var(--bg-color-light);
    border-radius: 10px;
    padding: 10px;
    color: var(--text-color);
    text-align: start;

    p {
      margin: 0;
    }

    &-title {
      font-weight: 600;
      font-size: 18px;
    }

    &-close {
      position: absolute;
      top: 12px;
      right: 10px;
      height: 16px;
      cursor: pointer;
      color: var(--color-danger);
      border: 1px solid var(--color-danger);
      border-radius: 5px;
      padding: 0 0 0 0;
    }
  }
}

.clear-button {
  background-color: var(--color-danger);
}
</style>
