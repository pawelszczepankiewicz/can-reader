<template>
  <div class="serial-decoder">
    <ClientOnly>
      <CanSender />
      <hr />
      <CanDataTable :testOutput="testOutput" />
    </ClientOnly>
  </div>
</template>

<script lang="ts" setup>
const testOutput = useState('testOutput');
</script>

<style lang="scss" scoped>
hr {
  margin: 30px 0;
}
</style>
