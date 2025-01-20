<template>
  <div>
    <button @click="connectToArduino" :disabled="isConnected">Connect</button>
    <button @click="disconnect" :disabled="!isConnected">Disconnect</button>

    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="isConnected">Current Output: {{ currentOutput }}</div>
  </div>
</template>

<script setup>
const { currentOutput, isConnected, error, connectToArduino, disconnect } =
  useSerialWorker();
</script>
