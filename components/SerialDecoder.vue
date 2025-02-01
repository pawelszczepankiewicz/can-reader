<template>
  <div class="serial-decoder">
    <ClientOnly>
      <div class="serial-connection">
        <div>
          <ToggleSerialConnection />
          <NumberOfPorts />
          <PortConnectionStatus />
          <AvailablePorts />
        </div>
        <OutputBox v-if="!isMobile" />
      </div>
      <hr />
      <CanSender />

      <hr />
      <CanDataTable :testOutput="testOutput" />
    </ClientOnly>
  </div>
</template>

<script lang="ts" setup>
const isMobile = useIsMobile();
const testOutput = useState('testOutput');
</script>

<style lang="scss" scoped>
.serial-connection {
  display: flex;
  gap: 30px;
  margin: 0 0 30px 0;

  @include for-mobile {
    flex-direction: column;
  }
}

.bg-color-danger {
  background-color: var(--color-danger);
}
</style>
