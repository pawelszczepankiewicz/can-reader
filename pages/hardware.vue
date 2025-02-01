<template>
  <section class="main">
    <h1 class="main-title">Hardware</h1>
    <h2>With Arduino Uno and MCP2515 module</h2>
    <img class="arduino-img" src="assets/img/ArduinoUno.svg" alt="Hardware" />
    <h3>Connect Arduino with MCP2515 module:</h3>
    <ul>
      <li>Arduino pin 2 --> INT on MCP2515</li>
      <li>Arduino pin 10 --> CS on MCP2515</li>
      <li>Arduino pin 11 --> SI on MCP2515</li>
      <li>Arduino pin 12 --> SO on MCP2515</li>
      <li>Arduino pin 13 --> SCK on MCP2515</li>
      <li>Arduino pin GND --> GND on MCP2515</li>
      <li>Arduino pin 5V --> VCC on MCP2515</li>
    </ul>
    <h3>Then connect MCP2515 to OBD male plug (check your car pin layout):</h3>
    <p>For high speed CAN:</p>
    <ul>
      <li>MCP2515 H --> pin 6</li>
      <li>MCP2515 LH --> pin 14</li>
    </ul>
    <p>For medium speed CAN:</p>
    <ul>
      <li>MCP2515 H --> pin 3</li>
      <li>MCP2515 LH --> pin 11</li>
    </ul>
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Build Your Own CAN Bus Sniffer - Hardware Guide',
  ogTitle: 'Build Your Own CAN Bus Sniffer - DIY Hardware Guide',
  description:
    'Learn how to create a CAN bus sniffer using affordable hardware. Step-by-step guide on setting up a CAN interface, wiring, and capturing vehicle data for analysis.',
  ogDescription:
    'Discover how to build a custom CAN bus sniffing device. A detailed guide covering hardware components, wiring, and configuring a CAN interface for real-time data analysis.',
  ogImage: '/images/can-decoder-preview.webp',
  twitterCard: 'summary_large_image',
  keywords:
    'CAN bus sniffer, DIY CAN interface, CAN hardware, vehicle diagnostics, automotive hacking, OBD2 CAN analysis, CAN bus monitoring',
});
</script>

<style lang="scss" scoped>
.main {
  max-width: 1200px;
  margin: 0 auto 20px auto;

  &-title {
    margin-top: 0;
  }

  .arduino-img {
    max-width: 100%;
  }
}
</style>
