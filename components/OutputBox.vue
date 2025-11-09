<template>
  <div
    class="output-window"
    :class="{ 'is-collapsed': isCollapsed, 'is-minimized': isMinimized }"
    :style="windowStyle"
    @mousedown="bringToFront"
  >
    <!-- Window Header -->
    <div class="output-header" @mousedown="startDrag" @dblclick="toggleExpand">
      <div class="output-header-left">
        <Icon name="mdi:console" size="1.2em" class="header-icon" />
        <span class="output-title">Serial Output</span>
        <span class="output-count">({{ output.length }})</span>
      </div>
      <div class="output-header-controls">
        <button
          @click="clearOutput"
          class="header-btn"
          title="Clear output"
          @mousedown.stop
        >
          <Icon name="mdi:trash-can-outline" size="1em" />
        </button>
        <button
          @click="toggleExpand"
          class="header-btn"
          title="Expand/Collapse"
          @mousedown.stop
        >
          <Icon
            :name="isCollapsed ? 'mdi:window-restore' : 'mdi:window-minimize'"
            size="1em"
          />
        </button>
      </div>
    </div>

    <!-- Window Content -->
    <div v-show="!isCollapsed" class="output-content">
      <div
        v-if="output.length > 0"
        class="output-messages"
        ref="messagesContainer"
      >
        <p
          v-for="(line, index) in output"
          :key="index"
          class="output-line"
          :class="{
            'is-error': line.includes('ERROR'),
            'is-success': line.includes('SUCCESS'),
            'is-debug': line.includes('DEBUG') || line.includes('INFO'),
            'is-warning': line.includes('WARNING'),
          }"
        >
          {{ line }}
        </p>
      </div>
      <p class="output-no-data" v-else>No data available.</p>
    </div>

    <!-- Resize Handle -->
    <div
      v-show="!isCollapsed"
      class="resize-handle"
      @mousedown="startResize"
    ></div>
  </div>
</template>

<script lang="ts" setup>
const output = useState<string[]>('output', () => []);
const messagesContainer = ref<HTMLDivElement | null>(null);

// Window state
const isCollapsed = ref(true); // Start collapsed
const isMinimized = ref(true); // Start minimized (narrow bar)
const zIndex = ref(1000);

// Position and size - start in top left corner
const position = ref({ x: 20, y: 10 }); // Start from left corner
const size = ref({ width: 300, height: 200 }); // Start with smaller size

// Position is already set to left corner, no calculation needed on mount
onMounted(() => {
  // Window starts in top left corner at x: 20, y: 10
});

// Dragging state
const isDragging = ref(false);
const dragStart = ref({ x: 0, y: 0 });

// Resizing state
const isResizing = ref(false);
const resizeStart = ref({ x: 0, y: 0, width: 0, height: 0 });

// Computed style for window positioning
const windowStyle = computed(() => ({
  left: `${position.value.x}px`,
  top: `${position.value.y}px`,
  width: `${size.value.width}px`,
  height: isCollapsed.value ? 'auto' : `${size.value.height}px`,
  zIndex: zIndex.value,
}));

// Auto-scroll to bottom when new messages arrive
watch(
  () => output.value.length,
  () => {
    nextTick(() => {
      if (messagesContainer.value && !isCollapsed.value) {
        messagesContainer.value.scrollTop =
          messagesContainer.value.scrollHeight;
      }
    });
  }
);

// Toggle expand - expands both content and size
const toggleExpand = () => {
  isCollapsed.value = !isCollapsed.value;

  if (!isCollapsed.value) {
    // Expanding - make it full size
    isMinimized.value = false;
    size.value.width = 600;
    size.value.height = 400;
  } else {
    // Collapsing - make it narrow
    isMinimized.value = true;
    size.value.width = 300;
    size.value.height = 200;
  }
};

// Clear output
const clearOutput = () => {
  output.value = [];
};

// Bring window to front
const bringToFront = () => {
  zIndex.value = Date.now();
};

// Start dragging
const startDrag = (e: MouseEvent) => {
  if (e.button !== 0) return; // Only left mouse button

  isDragging.value = true;
  dragStart.value = {
    x: e.clientX - position.value.x,
    y: e.clientY - position.value.y,
  };

  document.addEventListener('mousemove', onDrag);
  document.addEventListener('mouseup', stopDrag);
  e.preventDefault();
};

const onDrag = (e: MouseEvent) => {
  if (!isDragging.value) return;

  position.value = {
    x: e.clientX - dragStart.value.x,
    y: e.clientY - dragStart.value.y,
  };
};

const stopDrag = () => {
  isDragging.value = false;
  document.removeEventListener('mousemove', onDrag);
  document.removeEventListener('mouseup', stopDrag);
};

// Start resizing
const startResize = (e: MouseEvent) => {
  if (e.button !== 0) return;

  isResizing.value = true;
  resizeStart.value = {
    x: e.clientX,
    y: e.clientY,
    width: size.value.width,
    height: size.value.height,
  };

  document.addEventListener('mousemove', onResize);
  document.addEventListener('mouseup', stopResize);
  e.preventDefault();
};

const onResize = (e: MouseEvent) => {
  if (!isResizing.value) return;

  const deltaX = e.clientX - resizeStart.value.x;
  const deltaY = e.clientY - resizeStart.value.y;

  size.value = {
    width: Math.max(300, resizeStart.value.width + deltaX),
    height: Math.max(200, resizeStart.value.height + deltaY),
  };
};

const stopResize = () => {
  isResizing.value = false;
  document.removeEventListener('mousemove', onResize);
  document.removeEventListener('mouseup', stopResize);
};

// Cleanup on unmount
onUnmounted(() => {
  document.removeEventListener('mousemove', onDrag);
  document.removeEventListener('mouseup', stopDrag);
  document.removeEventListener('mousemove', onResize);
  document.removeEventListener('mouseup', stopResize);
});
</script>

<style lang="scss" scoped>
@use '@/assets/css/_mixins.scss' as *;

.output-window {
  position: fixed;
  background: var(--bg-color);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: box-shadow 0.2s;

  // Hide on mobile (less than 768px)
  @include for-mobile {
    display: none;
  }

  &:hover {
    box-shadow: 0 12px 48px rgba(0, 0, 0, 0.6);
  }

  &.is-minimized {
    height: auto !important;
  }

  &.is-collapsed {
    height: auto !important;
  }
}

.output-header {
  background: var(--color-primary);
  padding: 10px 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: move;
  user-select: none;
  border-bottom: 1px solid var(--bg-color-light);

  &:active {
    cursor: grabbing;
  }

  &-left {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &-controls {
    display: flex;
    gap: 5px;
  }
}

.header-icon {
  color: var(--bg-color);
}

.output-title {
  font-weight: 600;
  font-size: 14px;
  color: var(--bg-color);
}

.output-count {
  font-size: 12px;
  color: var(--bg-color);
  opacity: 0.8;
}

.header-btn {
  background: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 5px;
  padding: 4px 8px;
  cursor: pointer;
  color: var(--text-color);
  font-size: 14px;
  transition: all 0.2s;
  min-width: 28px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    margin: 0;
  }

  &:hover {
    background: var(--bg-color-light);
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
}

.output-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 150px;
}

.output-messages {
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  background: rgba(0, 0, 0, 0.3);
  padding: 10px;
  font-family: monospace;
  font-size: 13px;
  margin: 10px;
  border-radius: 6px;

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

.output-line {
  margin: 0 0 4px 0;
  padding: 3px 6px;
  word-wrap: break-word;
  white-space: pre-wrap;
  border-left: 3px solid transparent;
  border-radius: 2px;
  line-height: 1.4;

  &:last-child {
    margin-bottom: 0;
  }

  /* Style different message types */
  &.is-error {
    border-left-color: #ff4444;
    background: rgba(255, 68, 68, 0.15);
    color: #ffaaaa;
  }

  &.is-success {
    border-left-color: #4caf50;
    background: rgba(76, 175, 80, 0.15);
    color: #90ee90;
  }

  &.is-debug {
    border-left-color: #2196f3;
    background: rgba(33, 150, 243, 0.08);
    color: #aaa;
    font-size: 12px;
  }

  &.is-warning {
    border-left-color: #ff9800;
    background: rgba(255, 152, 0, 0.15);
    color: #ffcc80;
  }
}

.output-no-data {
  margin: 0;
  font-style: italic;
  text-align: center;
  padding: 40px 20px;
  color: #888;
}

.resize-handle {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 16px;
  height: 16px;
  cursor: nwse-resize;
  background: linear-gradient(
    135deg,
    transparent 0%,
    transparent 50%,
    var(--color-primary) 50%
  );
  opacity: 0.3;
  border-bottom-right-radius: 9px;

  &:hover {
    opacity: 0.6;
  }
}
</style>
