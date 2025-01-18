<template>
  <div class="app">
    <div v-if="isMobile" class="no-mobile">
      <h1>Due to Serial API limitations, this app works only on Desktop.</h1>
    </div>
    <Header />
    <div v-if="!isMobile" class="main-layout">
      <Sidebar />
      <NuxtRouteAnnouncer />
      <div class="nuxt-page">
        <NuxtPage />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const isMobile = useIsMobile();
const globalDbcData = useState('globalDbcData', () => ({ messages: {} })); // Initialize globalDbcData
const isConnected = useState('isConnected', () => false);
const ports = useState('ports', () => []);
const output = useState('output', () => []);
const currentOutput = useState('currentOutput', () => '');
const isSampleDataRunning = useState('isSampleDataRunning', () => false);

onMounted(async () => {
  try {
    ports.value = await navigator.serial.getPorts();
    printToOutput(`Successfully found COM ports: ${ports.value.length}`);
  } catch (err) {
    console.error('Error checking port connection:', err);
    printToOutput(`Error: ${err.message}`);
  }
});
</script>

<style scoped lang="scss">
.app {
  max-width: 1600px;
  margin: 0 auto;
}

.no-mobile {
  position: fixed;
  inset: 0;
  background-color: var(--bg-color);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;
}

.main-layout {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.nuxt-page {
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  padding: 20px;
  width: 100%;
}
</style>
