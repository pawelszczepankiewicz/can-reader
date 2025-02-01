<template>
  <section class="main">
    <h1 class="main-title">Code blocks</h1>
    <CodeBlock />
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'CAN Bus Sniffer Code - Send & Receive CAN Data',
  ogTitle: 'CAN Bus Sniffer Code - Open-Source Firmware',
  description:
    'Get the code for a CAN bus sniffer to receive and send data. Open-source firmware for interfacing with CAN networks using affordable hardware.',
  ogDescription:
    'Download and customize firmware for your CAN bus sniffer. Learn how to receive and send CAN messages with open-source code for vehicle diagnostics and analysis.',
  ogImage: '/images/can-decoder-preview.webp',
  twitterCard: 'summary_large_image',
  keywords:
    'CAN sniffer code, CAN bus firmware, send CAN data, receive CAN messages, open-source CAN tool, vehicle diagnostics, automotive CAN hacking',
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
