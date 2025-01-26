<template>
  <div class="can-sender">
    <CanSendField :canRaw="canData" />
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

.error {
  margin: 20px 0 0 0;
}
</style>
