<template>
  <div class="output">
    <p class="output-label">Output ({{ output.length }} messages):</p>
    <div v-if="output.length > 0" class="output-messages" ref="messagesContainer">
      <p
        v-for="(line, index) in output"
        :key="index"
        class="output-line"
        :class="{
          'is-error': line.includes('ERROR'),
          'is-success': line.includes('SUCCESS'),
          'is-debug': line.includes('DEBUG'),
          'is-warning': line.includes('WARNING'),
        }"
      >
        {{ line }}
      </p>
    </div>
    <p class="output-no-data" v-else>No data available.</p>
  </div>
</template>

<script lang="ts" setup>
const output = useState('output');
const messagesContainer = ref<HTMLDivElement | null>(null);

// Auto-scroll to bottom when new messages arrive
watch(
  () => output.value.length,
  () => {
    nextTick(() => {
      if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
      }
    });
  }
);
</script>

<style lang="scss" scoped>
.output {
  background: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  padding: 15px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  max-height: 400px;

  &-label {
    margin: 0 0 10px 0;
    font-size: 20px;
    font-weight: 600;
    flex-shrink: 0;
  }

  &-messages {
    overflow-y: auto;
    overflow-x: hidden;
    flex: 1;
    background: rgba(0, 0, 0, 0.2);
    padding: 10px;
    border-radius: 5px;
    font-family: monospace;
    font-size: 14px;

    /* Custom scrollbar */
    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.2);
      border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;

      &:hover {
        background: rgba(255, 255, 255, 0.3);
      }
    }
  }

  &-line {
    margin: 0 0 5px 0;
    padding: 4px 6px;
    word-wrap: break-word;
    white-space: pre-wrap;
    border-left: 3px solid transparent;

    &:last-child {
      margin-bottom: 0;
    }

    /* Style different message types */
    &.is-error {
      border-left-color: #ff4444;
      background: rgba(255, 68, 68, 0.1);
      color: #ffaaaa;
    }

    &.is-success {
      border-left-color: #4caf50;
      background: rgba(76, 175, 80, 0.1);
      color: #90ee90;
    }

    &.is-debug {
      border-left-color: #2196f3;
      background: rgba(33, 150, 243, 0.05);
      color: #aaa;
      font-size: 13px;
    }

    &.is-warning {
      border-left-color: #ff9800;
      background: rgba(255, 152, 0, 0.1);
      color: #ffcc80;
    }
  }

  &-no-data {
    margin-bottom: 0;
    font-style: italic;
    text-align: center;
    padding: 20px;
    color: #888;
  }
}
</style>
