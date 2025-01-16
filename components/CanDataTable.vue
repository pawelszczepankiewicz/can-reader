<template>
  <div class="can-decoder">
    <h1>CAN Bus Data Table</h1>
    <h3>Excluded IDs:</h3>
    <p class="excluded">
      <p class="excluded-list" v-if="excludedIds.length">
        <span
          v-for="eid in excludedIds"
          class="eid"
          @click="removeExcludedId(eid)"
          >{{ eid }}</span
        >
      </p>
      <p class="excluded-list-text" v-else>None</p>
    </p>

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
            v-for="(data, id) in decodedData"
            :key="id"
            :class="{ 'is-read': idMakrkedAsRead.includes(id) }"
          >
            <td>
              {{ id }}
            </td>
            <td>{{ hexToDecimal(id) }}</td>
            <td>{{ data.rtr }}</td>
            <td>{{ data.ide }}</td>
            <td>{{ data.dataArray.join(' ') }}</td>
            <td>
              {{
                decodeCanData(
                  `${id},${data.rtr},${data.ide},${data.dataArray.join(',')}`,
                  globalDbcData
                )
              }}
            </td>
            <td class="status">
              <div class="status-container">
                <div class="status-read">
                  <input
                    id="checkbox"
                    type="checkbox"
                    :value="id"
                    @change="(event) => markAsRead(id, event.target.checked)"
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
  try {
    if(errorCount.value > 100) {
      emit('disconnect'); 
    }
    // Split the input string by commas
    const parts = data.split(',');

    // Ensure there are at least 4 parts: ID, RTR, IDE, and at least one data byte
    if (parts.length < 4) {
      console.error(
        'Invalid CAN data format: expected at least 4 parts, got',
        parts.length,
        parts
      );
      errorCount.value++;
      return null;
    }

    // Destructure the first three parts and treat the rest as data bytes
    const [id, rtr, ide, ...dataBytes] = parts;

    // Validate the ID as a number in hexadecimal or decimal format
    const idNumber = parseInt(id, 16);
    if (isNaN(idNumber)) {
      console.error('Invalid ID format:', id);
      
      errorCount.value++;
      return null;
    }

    // Validate the ID range (11-bit or 29-bit format)
    if (idNumber < 0 || idNumber > 0x1fffffff) {
      console.error('ID out of range for 29-bit format:', idNumber);
      
      errorCount.value++;
      return null;
    }

    // Validate RTR format: '1' for RTR, '0' for non-RTR
    if (rtr !== '0' && rtr !== '1') {
      console.error('Invalid RTR format: expected "0" or "1", got', rtr);
      
      errorCount.value++;
      return null;
    }

    // Validate IDE format: '1' for extended, '0' for standard
    if (ide !== '0' && ide !== '1') {
      console.error('Invalid IDE format: expected "0" or "1", got', ide);
      
      errorCount.value++;
      return null;
    }

    // Validate that all data bytes are valid hexadecimal values
    const dataArray = dataBytes.map((byte) => {
      const value = parseInt(byte, 16);

      if (isNaN(value) || value < 0x00 || value > 0xff) {
        console.error('Invalid data byte:', byte);
        
        errorCount.value++;
        throw new Error('Invalid data byte format');
      }

      return byte;
    });

    // Return the parsed CAN data
    const finalData = {
      id,
      rtr,
      ide,
      dataArray,
    };

    return finalData;
  } catch (err) {
    console.error('Error parsing CAN data:', err.message);
    return null;
  }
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
