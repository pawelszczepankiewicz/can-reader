<template>
  <h4>
    Port connection status:
    <span
      class="port-status"
      :class="{
        'color-danger': !isConnected,
        'color-primary': isConnected,
      }"
    >
      {{ isConnected }}</span
    >
  </h4>
</template>

<script setup lang="ts">
const isConnected = useState('isConnected');
</script>

<style lang="scss" scoped>
h4 {
  margin: 0;
  font-size: 20px;
}

.port-status {
  text-transform: uppercase;
  font-weight: 600;
}
</style>
