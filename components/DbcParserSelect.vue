<template>
  <div class="dbc-select">
    <Loader v-if="isLoading" :loading="isLoading" />
    <label for="dbcFile"
      >Select DBC File
      <span
        ><a href="https://github.com/commaai/opendbc" target="_blank"
          >(source)</a
        ></span
      >:</label
    >
    <select id="dbcFile" v-model="selectedDBCFile" @change="loadDBCFile">
      <option v-for="file in dbcFiles" :key="file" :value="file">
        {{ file }}
      </option>
    </select>
  </div>
</template>

<script setup>
// State variables
const dbcFiles = ref([]); // List of available DBC files
const selectedDBCFile = ref(''); // Currently selected file
const globalDbcData = useState('globalDbcData');
const dbcData = reactive({ messages: {} });
const isLoading = ref(false);

// Fetch list of DBC files on component mount
onMounted(async () => {
  try {
    isLoading.value = true;
    const response = await $fetch('/api/dbc');
    if (response.error) {
      console.error(response.error);
    } else {
      dbcFiles.value = response;
      selectedDBCFile.value = dbcFiles.value[16]; // Default to the first file
      loadDBCFile();
    }
    isLoading.value = false;
  } catch (error) {
    console.error('Failed to fetch DBC files:', error);
    isLoading.value = false;
  }
});

// Fetch and parse the selected DBC file
const loadDBCFile = async () => {
  if (!selectedDBCFile.value) return;

  try {
    isLoading.value = true;
    // Fetch the URL of the DBC file
    const response = await $fetch(`/api/dbc/${selectedDBCFile.value}`);

    if (response.error) {
      console.error(response.error);
    } else {
      const fileUrl = response.url;

      // Fetch the file content from the Firebase Storage URL
      const fileResponse = await fetch(fileUrl);
      const fileContent = await fileResponse.text(); // Get the content as text

      // Now parse the DBC content
      parseDBC(fileContent);
    }

    isLoading.value = false;
  } catch (error) {
    console.error(`Failed to load DBC file ${selectedDBCFile.value}:`, error);
    isLoading.value = false;
  }
};

// Parse the DBC content (same as before)
const parseDBC = (content) => {
  dbcData.messages = {}; // Clear previous messages
  const lines = content.split('\n');
  let currentMessage = null;

  for (const line of lines) {
    const cleanedLine = line.replace(/\s+/g, ' ').trim();

    if (cleanedLine.startsWith('BO_')) {
      const [, id, name, dlc] =
        cleanedLine.match(/BO_\s*(\d+)\s*(\w+):\s*(\d+)/) || [];
      if (id && name && dlc) {
        currentMessage = {
          id: parseInt(id),
          name,
          dlc: parseInt(dlc),
          signals: [],
        };
        dbcData.messages[id] = currentMessage;
      }
    } else if (cleanedLine.startsWith('SG_') && currentMessage) {
      const regex =
        /SG_\s*(\w+)\s*:\s*(\d+)\|(\d+)@0[+-]\s*\(([^,]+),([^)]+)\)\s*\[[^\]]*\]\s*"([^"]*)"/;
      const match = cleanedLine.match(regex);

      if (match) {
        const [, name, startBit, length, factor, offset, unit] = match;

        if (name && startBit && length && factor && offset) {
          currentMessage.signals.push({
            name,
            startBit: parseInt(startBit),
            length: parseInt(length),
            factor: parseFloat(factor),
            offset: parseFloat(offset),
            unit: unit || '',
          });
        }
      }
    }
  }

  globalDbcData.value = dbcData;
};
</script>

<style lang="scss" scoped>
.dbc-select {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;

  a {
    color: var(--color-primary);
  }
}

#dbcFile {
  padding: 10px;
}

.can-input {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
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
</style>
