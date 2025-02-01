<template>
  <div class="can-sender">
    <h2>CAN Sender</h2>

    <CanSendField :canRaw="canData" />
    <p class="color-danger">Use at your own risk!</p>
    <SavedCanMessages @chooseMessage="setMessageFromSaved" />
  </div>
</template>

<script setup>
const canData = ref('');

const setMessageFromSaved = (message) => {
  canData.value = `${message.id},${message.rtr},${message.ide},${message.dlc},${message.dataArray.join(',')}`;
};
</script>

<style lang="scss" scoped>
.can-sender {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

h2 {
  margin: 20px 0 0 0;
}

p {
  margin: 0 0 0 0;
  font-weight: 600;
}

.error {
  margin: 20px 0 0 0;
}
</style>
