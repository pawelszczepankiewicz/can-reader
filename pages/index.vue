<template>
  <section v-if="isMobile" class="no-mobile">
    <h1>Works only on Desktop!</h1>
  </section>
  <section v-else>
    <h1>CAN & DBC Online Decoder</h1>
    <CompabilityInfo />
    <HowItWorks />
    <SerialDecoder />
    <DbcParser />
  </section>
</template>

<script setup lang="ts">
const isMobile = useIsMobile();
</script>

<style>
.no-mobile {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  text-align: center;
}
</style>
