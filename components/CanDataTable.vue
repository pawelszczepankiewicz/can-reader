<template>
  <div class="can-decoder">
    <h1>CAN Bus Data Table</h1>
    <p v-for="data in badData">Bad: {{ data }}</p>
    <table class="can-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>RTR</th>
          <th>IDE</th>
          <th>Data</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(data, id) in decodedData" :key="id">
          <td>{{ id }}</td>
          <td>{{ data.rtr }}</td>
          <td>{{ data.ide }}</td>
          <td>{{ data.dataArray.join(' ') }}</td>
        </tr>
      </tbody>
    </table>
    <p v-if="Object.keys(decodedData).length === 0">No data available</p>
  </div>
</template>

<script setup>
const props = defineProps({
  rawData: {
    type: Array,
    required: true,
  },
});

// Reactive state for decoded data
const decodedData = ref({});
const badData = ref([]);

const parseCANData = (data) => {
  try {
    // Check if the data contains exactly 4 parts when split by a comma
    const parts = data.split(',');
    if (parts.length !== 4) {
      console.error(
        'Invalid CAN data format: expected 4 parts, got',
        parts.length,
        parts
      );
      badData.value.push(data);
      return null;
    }

    // Destructure the parts into individual variables
    const [id, rtr, ide, dataString] = parts;

    // Validate that id, rtr, and ide are numbers or strings in the expected format
    const idNumber = parseInt(id, 16); // Parse as hexadecimal if prefixed with 0x, or as decimal
    if (isNaN(idNumber)) {
      console.error('Invalid ID format');
      badData.value.push(data);
      return null;
    }

    // Validate the ID for both 11-bit and 29-bit formats
    if (idNumber < 0 || idNumber > 0x1fffffff) {
      console.error('ID out of range for 29-bit format');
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

    // Check if the dataString is a valid hexadecimal string (must be a sequence of even-length pairs)
    if (!/^[0-9A-Fa-f]*$/.test(dataString) || dataString.length % 2 !== 0) {
      console.error(
        'Invalid data string format: must be a valid hexadecimal string of even length'
      );
      badData.value.push(data);
      return null;
    }

    // Convert the data string into an array of bytes
    const dataArray =
      dataString.match(/.{2}/g)?.map((byte) => parseInt(byte, 16)) || [];

    const finalData = { id: idNumber, rtr, ide, dataArray };

    if (!finalData) {
      console.error('Invalid final CAN data:', finalData);
    }

    return finalData;
  } catch (err) {
    console.error('Error parsing CAN data:', err);
    return null;
  }
};

const updateDecodedData = (parsedData) => {
  if (parsedData?.id) {
    decodedData.value[parsedData.id] = parsedData;
  }
};

// Watch rawData and update decodedData on change
watch(
  () => props.rawData,
  (newRawData) => {
    if (!newRawData || newRawData.length === 0) {
      console.log('No data received');
      return;
    }

    // Process the new data but avoid modifying rawData
    newRawData.forEach((data) => {
      const parsedData = parseCANData(data);
      updateDecodedData(parsedData);
    });
  },
  { immediate: true, deep: true }
);

// Function to parse raw CAN data

// Function to update decoded data
</script>

<style scoped>
.can-decoder {
  font-family: Arial, sans-serif;
  padding: 20px;
}

.can-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.can-table th,
.can-table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: center;
}

.can-table th {
  background-color: #f4f4f4;
}
</style>
