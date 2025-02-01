<template>
  <section class="main">
    <h1 class="main-title">How it works</h1>
    <HowItWorks />
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'How It Works - CAN & DBC Online Decoder',
  ogTitle: 'How It Works - CAN & DBC Online Decoder',
  description:
    'Learn how to decode CAN bus data and DBC files online. Step-by-step guide to analyzing raw CAN messages, interpreting signal values, and using our powerful online decoder.',
  ogDescription:
    'Step-by-step guide to using our CAN & DBC online decoder. Easily convert raw CAN messages, extract signal meanings, and analyze automotive network data in real-time.',
  ogImage: '/images/can-decoder-preview.webp',
  twitterCard: 'summary_large_image',
  keywords:
    'how CAN decoding works, DBC file guide, CAN bus tutorial, online CAN decoder, automotive diagnostics, CAN bus analysis',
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
