<template>
  <section class="main">
    <h1 class="main-title">Compatybility table</h1>
    <CompabilityInfo />
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Browser & OS Compatibility - CAN & DBC Online Decoder',
  ogTitle: 'Browser & OS Compatibility - Supported Platforms',
  description:
    'Check which browsers and operating systems are compatible with the CAN & DBC Online Decoder. See platform requirements for the best experience.',
  ogDescription:
    'Find out which browsers and operating systems support the CAN & DBC Online Decoder. Ensure full functionality by using a compatible platform.',
  ogImage: '/images/compatibility-preview.jpg',
  twitterCard: 'summary_large_image',
  keywords:
    'CAN decoder compatibility, supported browsers, OS support, CAN bus tool requirements, online CAN decoder system compatibility',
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
