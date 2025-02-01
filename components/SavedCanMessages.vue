<template>
  <div class="saved-messages">
    <h3>Saved CAN messages</h3>
    <table v-if="savedCanMessages.length">
      <thead>
        <tr>
          <th style="width: 50px">ID</th>
          <th style="width: 50px">RTR</th>
          <th style="width: 50px">IDE</th>
          <th style="width: 50px">DLC</th>
          <th>Data</th>
          <th style="width: 150px">Actions</th>
        </tr>
      </thead>
      <tbody>
        <!-- Loop over the storedCanMessages object -->
        <tr v-for="(message, key) in savedCanMessages" :key="key">
          <td>{{ message.id }}</td>
          <td>{{ message.rtr }}</td>
          <td>{{ message.ide }}</td>
          <td>{{ message.dlc }}</td>
          <td>{{ message.dataArray.join(' ') }}</td>
          <td class="actions">
            <div class="actions-container">
              <div class="actions-remove" @click="removeSavedMessage(key)">
                Remove
              </div>
              <div class="actions-emit" @click="emitSavedMessage(message)">
                Use data
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else>No saved messages</p>
  </div>
</template>

<script setup lang="ts">
const savedCanMessages = useState('savedCanMessages');

const emit = defineEmits(['chooseMessage']);

const removeSavedMessage = (index) => {
  savedCanMessages.value.splice(index, 1);
};

const emitSavedMessage = (message) => {
  const { id, rtr, ide, dlc, dataArray } = message;
  emit('chooseMessage', { id, rtr, ide, dlc, dataArray });
};
</script>

<style lang="scss" scoped>
.saved-messages {
  margin: 0 0 20px 0;
}

.actions {
  &-container {
    display: flex;
    gap: 5px;
    justify-content: space-around;
    align-items: center;
  }

  &-remove {
    color: var(--color-danger);
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }

  &-emit {
    color: var(--color-primary);
    cursor: pointer;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
