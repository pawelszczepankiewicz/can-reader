<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="modal">
        <div v-show="isOpen" class="modal-overlay" @click="closeModal">
          <div class="modal-container" @click.stop>
            <div class="modal-header">
              <h2>Serial Connection</h2>
              <button class="close-button" @click="closeModal">
                <Icon name="material-symbols:close" size="1.5em" />
              </button>
            </div>
            <div class="modal-body">
              <div class="serial-connection">
                <div class="connection-controls">
                  <ToggleSerialConnection />
                  <NumberOfPorts />
                  <PortConnectionStatus />
                  <AvailablePorts />
                </div>
                <OutputBox v-if="!isMobile" />
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<script setup>
const isMobile = useIsMobile();
const isSerialModalOpen = useState('isSerialModalOpen', () => false);

const isOpen = computed(() => isSerialModalOpen.value);

const closeModal = () => {
  isSerialModalOpen.value = false;
};

// Close modal on ESC key
onMounted(() => {
  const handleEscape = (e) => {
    if (e.key === 'Escape' && isOpen.value) {
      closeModal();
    }
  };
  window.addEventListener('keydown', handleEscape);
  onUnmounted(() => {
    window.removeEventListener('keydown', handleEscape);
  });
});
</script>

<style lang="scss" scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-container {
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 20px 15px 20px;
  border-bottom: 1px solid var(--bg-color-light);

  h2 {
    margin: 0;
    color: var(--text-color);
    font-size: 1.5rem;
  }
}

.close-button {
  background-color: transparent;
  border: none;
  color: var(--text-color);
  cursor: pointer;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  transition: all 0.2s;

  &:hover {
    background-color: var(--bg-color-light);
    color: var(--color-danger);
  }
}

.modal-body {
  padding: 20px;
}

.serial-connection {
  display: flex;
  gap: 30px;

  @include for-mobile {
    flex-direction: column;
  }
}

.connection-controls {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

// Modal transition animations
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9);
}
</style>
