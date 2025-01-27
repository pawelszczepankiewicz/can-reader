<template>
  <div class="no-mobile">
    <h1>{{ message }}</h1>
    <button @click="closeModal">Close</button>
  </div>
</template>

<script setup lang="ts">
const isMobile = useIsMobile();
const isClosed = ref(false);
const showLimitationsModal = useState('showLimitationsModal');

const closeModal = () => {
  showLimitationsModal.value = false;
};

const props = defineProps({
  message: {
    type: String,
    required: true,
  },
});
</script>

<style lang="scss" scoped>
.no-mobile {
  position: fixed;
  inset: 0;
  background-color: var(--bg-color);
  z-index: 10000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 20px;
}
</style>
