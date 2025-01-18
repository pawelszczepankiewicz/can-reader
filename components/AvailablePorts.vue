<template>
  <p v-for="(port, index) in ports">
    {{ index + 1 }}. PORT is paired:
    <span
      class="port-status"
      :class="{
        'color-danger': !port.connected,
        'color-primary': port.connected,
      }"
      >{{ port.connected.toString() }}</span
    >
  </p>
</template>

<script setup lang="ts">
const ports = useState('ports');
</script>

<style lang="scss" scoped>
.port-status {
  text-transform: uppercase;
  font-weight: 600;
}
</style>
