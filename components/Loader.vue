<template>
  <div class="loader-container" v-if="loading">
    <div class="spinner"></div>
  </div>
</template>

<script setup>
defineProps({
  loading: Boolean,
});
</script>

<style scoped>
.loader-container {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: transparent;
  backdrop-filter: blur(2px);
  border-radius: 10px;
  z-index: 2;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 5px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
