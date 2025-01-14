<template>
  <div>
    <div v-if="isMobile" class="no-mobile">
      <h1>Works only on Desktop!</h1>
    </div>
    <Header />
    <div class="main-layout">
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
</script>

<style scoped lang="scss">
.no-mobile {
  position: fixed;
  inset: 0;
  background-color: var(--bg-color);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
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
