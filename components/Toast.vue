<template>
  <Teleport to="body">
    <Transition name="toast">
      <div v-if="isVisible" :class="['toast', toastType]">
        <Icon :name="toastIcon" size="1.2em" />
        <span>{{ message }}</span>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const toastState = useState('toastState', () => ({
  isVisible: false,
  message: '',
  type: 'success',
}));

const isVisible = computed(() => toastState.value.isVisible);
const message = computed(() => toastState.value.message);
const toastType = computed(() => toastState.value.type);

const toastIcon = computed(() => {
  switch (toastState.value.type) {
    case 'success':
      return 'mdi:check-circle';
    case 'error':
      return 'mdi:alert-circle';
    case 'warning':
      return 'mdi:alert';
    case 'info':
      return 'mdi:information';
    default:
      return 'mdi:check-circle';
  }
});
</script>

<style lang="scss" scoped>
.toast {
  position: fixed;
  top: 80px;
  right: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 9999;
  min-width: 250px;
  font-weight: 600;

  &.success {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }

  &.error {
    border-color: var(--color-danger);
    color: var(--color-danger);
  }

  &.warning {
    border-color: #ff9800;
    color: #ff9800;
  }

  &.info {
    border-color: #2196f3;
    color: #2196f3;
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
