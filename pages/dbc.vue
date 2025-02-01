<template>
  <section class="main">
    <h1 class="main-title">DBC Parser and CAN Decoder</h1>
    <DbcParser />
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Parse Raw CAN Data with DBC Files - Online CAN Decoder',
  ogTitle: 'Parse Raw CAN Data with DBC Files - Convert & Analyze Signals',
  description:
    'Easily parse raw CAN bus data using a DBC file. Convert hexadecimal messages into human-readable signals and analyze vehicle network communication online.',
  ogDescription:
    'Upload a DBC file and parse raw CAN data effortlessly. Decode hexadecimal messages, extract signal values, and interpret vehicle network communication in real-time.',
  ogImage: '/images/can-decoder-preview.webp',
  twitterCard: 'summary_large_image',
  keywords:
    'parse CAN data, DBC file decoder, CAN bus analysis, convert CAN messages, online CAN parser, vehicle diagnostics, automotive data analysis',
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
