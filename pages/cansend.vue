<template>
  <section class="main">
    <h1 class="main-title">Send standard diagnostic requests</h1>
    <h2 class="color-primary">In progress!</h2>
    <CanObdTable v-if="!isMobile" />
    <div v-else>Works on desktop only</div>
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Query CAN Bus with OBD PIDs - Read Vehicle Data Online',
  ogTitle: 'Query CAN Bus with OBD PIDs - Real-Time Vehicle Diagnostics',
  description:
    'Send OBD PID requests to the CAN bus and retrieve live vehicle data. Read engine parameters, sensor values, and diagnostic trouble codes online.',
  ogDescription:
    'Use standard OBD PIDs to query the CAN bus and get real-time vehicle diagnostics. Retrieve sensor data, check engine codes, and analyze automotive performance easily.',
  ogImage: '/images/can-decoder-preview.webp',
  twitterCard: 'summary_large_image',
  keywords:
    'OBD PID query, CAN bus diagnostics, read vehicle data, engine parameters, sensor values, check engine codes, automotive diagnostics',
});

const isMobile = useIsMobile();
</script>

<style lang="scss" scoped>
.main {
  max-width: 1200px;
  margin: 0 auto 20px auto;

  &-title {
    margin-top: 0;
  }
}
</style>
