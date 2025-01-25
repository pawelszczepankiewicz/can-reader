<template>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>RTR</th>
        <th>IDE</th>
        <th>Data</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <!-- Loop over the storedCanMessages object -->
      <tr v-for="(message, key) in savedCanMessages" :key="key">
        <td>{{ message.id }}</td>
        <td>{{ message.rtr }}</td>
        <td>{{ message.ide }}</td>
        <td>{{ message.dataArray.join(' ') }}</td>
        <td>
          <p @click="removeSavedMessage(key)">Remove</p>
          <p @click="emitSavedMessage(message)">Emit saved</p>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
const savedCanMessages = useState('savedCanMessages');

const emit = defineEmits(['chooseMessage']);

const removeSavedMessage = (index) => {
  savedCanMessages.value.splice(index, 1);
};

const emitSavedMessage = (message) => {
  const { id, rtr, ide, dataArray } = message;
  emit('chooseMessage', { id, rtr, ide, dataArray });
};
</script>
