<template>
  <div class="can-decoder">
    <h1>CAN Bus Data Table</h1>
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
      <table class="can-table">
        <thead>
          <tr>
            <th style="width: 100px">ID Hex</th>
            <th style="width: 100px">ID Decimal</th>
            <th style="width: 50px">RTR</th>
            <th style="width: 50px">IDE</th>
            <th style="width: 200px">Data Hex</th>
            <th>Parsed</th>
            <th style="width: 200px">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="data in decodedData"
            :key="data.id"
            :class="{ 'is-read': idMakrkedAsRead.includes(data.id) }"
          >
            <td>
              {{ data.id }}
            </td>
            <td>{{ hexToDecimal(data.id) }}</td>
            <td>{{ data.rtr }}</td>
            <td>{{ data.ide }}</td>
            <td>{{ data.dataArray.join(' ') }}</td>
            <td>
              {{ getDecodedMessage(data) }}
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
                <p class="status-exclude" @click="excludeId(id)">
                  <Icon name="material-symbols:close" size="1em" />
                </p>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-if="Object.keys(decodedData).length === 0">No data available</p>
  </div>
</template>

<script setup>
import rawTestCanData from '~/data/sample-raw-can-data.js';

const props = defineProps({
  rawData: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(['disconnect']);

const decodedData = ref({});
const testData = computed(() => rawTestCanData);
const globalDbcData = useState('globalDbcData');
const idMakrkedAsRead = ref([]);
const excludedIds = ref([]);
const errorCount = ref(0);

const excludeId = (id) => {
  if (excludedIds.value.includes(id)) {
    return;
  } else {
    excludedIds.value.push(id);
    idMakrkedAsRead.value = idMakrkedAsRead.value.filter((i) => i !== id);
    runDecodinToRefresh();
  }
};

const removeExcludedId = (id) => {
  excludedIds.value = excludedIds.value.filter((i) => i !== id);
  runDecodinToRefresh();
};

const runDecodinToRefresh = () => {
  // Chage to rawData
  testData.value.forEach((data) => {
    const parsedData = parseCANData(data);
    updateDecodedData(parsedData);
  });
};

const markAsRead = (id, checked) => {
  if (!checked) {
    idMakrkedAsRead.value = idMakrkedAsRead.value.filter((i) => i !== id);
  } else {
    idMakrkedAsRead.value.push(id);
  }
};

const parseCANData = (data) => {
  const parsedData = parseRawCanData(data);

  if (errorCount.value > 100) {
    emit('disconnect');
    errorCount.value = 0;
  }

  if (!parsedData) {
    errorCount.value++;
  }

  return parsedData;
};

const updateDecodedData = (parsedData) => {
  if (parsedData?.id) {
    decodedData.value[parsedData.id] = parsedData;
  }

  decodedData.value = Object.fromEntries(
    Object.entries(decodedData.value).filter(
      ([id]) => !excludedIds.value.includes(id)
    )
  );
};

const getDecodedMessage = (data) => {
  const result = decodeCanData(
    `${data.id},${data.rtr},${data.ide},${data.dataArray.join(',')}`,
    globalDbcData.value
  );

  console.log(result);

  return result;
};

watch(
  globalDbcData,
  () => {
    console.log('DBC data changed, updating decoded messages...');
    runDecodinToRefresh();
  },
  { deep: true } // Ensure it watches nested properties
);

// watch(
//   () => props.rawData,
//   (newRawData) => {
//     if (!newRawData || newRawData.length === 0) {
//       console.log('No data received');
//       return;
//     }

//     newRawData.forEach((data) => {
//       const parsedData = parseCANData(data);
//       updateDecodedData(parsedData);
//     });
//   },
//   { immediate: true, deep: true }
// );

onMounted(() => {
  testData.value.forEach((data) => {
    const parsedData = parseCANData(data);
    updateDecodedData(parsedData);
  });
});
</script>

<style lang="scss" scoped>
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
    margin: 0;
    height: 16px;
    color: var(--color-danger);
    border: 1px solid var(--color-danger);
    border-radius: 5px;
    padding: 0;
    cursor: pointer;
  }
}
</style>
