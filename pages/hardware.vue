<template>
  <section class="main">
    <h1 class="main-title">Hardware</h1>
    <h2>With Arduino Uno and MCP2515 module</h2>
    <img src="assets/img/ArduinoUno.svg" alt="Hardware" />
    <h3>Connect Arduino with MCP2515 module:</h3>
    <ul>
      <li>Arduino pin 2 to INT on MCP2515</li>
      <li>Arduino pin 10 to CS on MCP2515</li>
      <li>Arduino pin 11 to SI on MCP2515</li>
      <li>Arduino pin 12 to SO on MCP2515</li>
      <li>Arduino pin 13 to SCK on MCP2515</li>
      <li>Arduino pin GND to GND on MCP2515</li>
      <li>Arduino pin 5V to VCC on MCP2515</li>
    </ul>
    <h3>Then connect MCP2515 to OBD female plug:</h3>
    <ul>
      <li>MCP2515 H to pin 6</li>
      <li>MCP2515 LH to pin 14</li>
    </ul>
  </section>
</template>

<style lang="scss" scoped>
.main {
  max-width: 1200px;
  margin: 0 auto 20px auto;

  &-title {
    margin-top: 0;
  }
}
</style>
