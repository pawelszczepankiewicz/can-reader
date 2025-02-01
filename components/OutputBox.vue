<template>
  <div class="output">
    <p class="output-label">Output:</p>
    <p v-if="output.length > 0">
      <p v-for="line in output">{{ line }}</p>
    </p>
    <p class="output-no-data" v-else>No data available.</p>
  </div>
</template>

<script lang="ts" setup>
const output = useState('output');
</script>

<style lang="scss" scoped>
.output {
  background: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  padding: 15px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-grow: 1;

  &-label {
    margin: 0;
    font-size: 20px;
    font-weight: 600;
  }

  &-no-data {
    margin-bottom: 0;
    font-style: italic;
  }
}
</style>
