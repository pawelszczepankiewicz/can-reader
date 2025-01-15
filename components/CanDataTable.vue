<template>
  <div class="can-decoder">
    <h1>CAN Bus Data Table</h1>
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
          <tr v-for="(data, id) in decodedData" :key="id">
            <td :class="{ 'is-not-read': !idMakrkedAsRead.includes(id) }">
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
            <td class="mark-read">
              <input
                id="checkbox"
                type="checkbox"
                :value="id"
                @change="markAsRead(id)"
              />
              <label for="checkbox">Mark read</label>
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

// Reactive state for decoded data
const decodedData = ref({});
const badData = ref([]);
const testData = computed(() => rawTestCanData);
const globalDbcData = useState('globalDbcData');
const idMakrkedAsRead = ref([]);

const markAsRead = (id) => {
  console.log(idMakrkedAsRead.value);
  console.log(idMakrkedAsRead.value.includes(id));

  if (idMakrkedAsRead.value.includes(id)) {
    console.log('Already marked as read');

    idMakrkedAsRead.value = idMakrkedAsRead.value.filter((i) => i !== id);
  } else {
    console.log('Not marked as read');

    idMakrkedAsRead.value.push(id);
  }
  console.log('all ', idMakrkedAsRead.value);
};

const parseCANData = (data) => {
  try {
    // Split the input string by commas
    const parts = data.split(',');

    // Ensure there are at least 4 parts: ID, RTR, IDE, and at least one data byte
    if (parts.length < 4) {
      console.error(
        'Invalid CAN data format: expected at least 4 parts, got',
        parts.length,
        parts
      );
      badData.value.push(data);
      return null;
    }

    // Destructure the first three parts and treat the rest as data bytes
    const [id, rtr, ide, ...dataBytes] = parts;

    // Validate the ID as a number in hexadecimal or decimal format
    const idNumber = parseInt(id, 16);
    if (isNaN(idNumber)) {
      console.error('Invalid ID format:', id);
      badData.value.push(data);
      return null;
    }

    // Validate the ID range (11-bit or 29-bit format)
    if (idNumber < 0 || idNumber > 0x1fffffff) {
      console.error('ID out of range for 29-bit format:', idNumber);
      badData.value.push(data);
      return null;
    }

    // Validate RTR format: '1' for RTR, '0' for non-RTR
    if (rtr !== '0' && rtr !== '1') {
      console.error('Invalid RTR format: expected "0" or "1", got', rtr);
      badData.value.push(data);
      return null;
    }

    // Validate IDE format: '1' for extended, '0' for standard
    if (ide !== '0' && ide !== '1') {
      console.error('Invalid IDE format: expected "0" or "1", got', ide);
      badData.value.push(data);
      return null;
    }

    // Validate that all data bytes are valid hexadecimal values
    const dataArray = dataBytes.map((byte) => {
      const value = parseInt(byte, 16);

      if (isNaN(value) || value < 0x00 || value > 0xff) {
        console.error('Invalid data byte:', byte);

        badData.value.push(data);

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
    badData.value.push(data);
    return null;
  }
};

watch(
  () => badData.value,
  () => {
    console.log('badData.value changed:', badData.value);
  }
);

const updateDecodedData = (parsedData) => {
  if (parsedData?.id) {
    decodedData.value[parsedData.id] = parsedData;
  }
};

// watch(
//   () => props.rawData,
//   (newRawData) => {
//     if (!newRawData || newRawData.length === 0) {
//       console.log('No data received');
//       return;
//     }
//     console.log('watch run');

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

<style scoped>
.is-not-read {
  color: var(--color-primary);
  font-weight: 600;
}
.mark-read {
  display: flex;
  gap: 5px;
  justify-content: center;
  align-items: center;
}
</style>
