<template>
  <section class="main">
    <h1 class="main-title">CAN Reader & Decoder</h1>
    <SerialDecoder />
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'CAN & DBC Online Decoder - Analyze CAN Bus Data Instantly',
  ogTitle: 'CAN & DBC Online Decoder - Decode CAN Bus Signals Online',
  description:
    'Decode and analyze CAN bus signals and DBC files online. Easily interpret raw CAN data, convert hexadecimal values, and extract signal meanings with our powerful decoder.',
  ogDescription:
    "Effortlessly decode CAN bus signals and DBC files online. Get real-time insights into your vehicle's network data with our advanced CAN decoder tool.",
  ogImage: '/images/can-decoder-preview.webp',
  twitterCard: 'summary_large_image',
  keywords:
    'CAN decoder, DBC file, CAN bus analysis, online CAN decoder, vehicle data, automotive diagnostics, CAN bus protocol',
});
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
