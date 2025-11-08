<template>
  <div class="app">
    <Modal
      v-if="isMobile && showLimitationsModal"
      message="Due to Serial API limitations, this app works only on Desktop."
    />
    <SerialConnectionModal />
    <Toast />
    <OutputBox />
    <Header />
    <div class="main-layout">
      <Sidebar />
      <NuxtRouteAnnouncer />
      <div class="nuxt-page">
        <NuxtPage />
      </div>
    </div>
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
const isMobile = useIsMobile();
const globalDbcData = useState('globalDbcData', () => ({ messages: {} }));
const isConnected = useState('isConnected', () => false);
const ports = useState('ports', () => []);
const output = useState('output', () => []);
const isSampleDataRunning = useState('isSampleDataRunning', () => false);
const savedCanMessages = useState('savedCanMessages', () => []);
const showLimitationsModal = useState('showLimitationsModal', () => true);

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
  margin: 70px auto 60px auto;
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
  box-sizing: border-box;
}
</style>
