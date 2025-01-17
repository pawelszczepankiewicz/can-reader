<template>
  <div class="selector">
    <div
      class="selector-item-one"
      :class="{ active: active === 'item-one' }"
      @click="setActive('item-one')"
    >
      {{ one }}
    </div>
    <div
      class="selector-item-two"
      :class="{ active: active === 'item-two' }"
      @click="setActive('item-two')"
    >
      {{ two }}
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  one: {
    type: String,
    required: true,
  },
  two: {
    type: String,
    required: true,
  },
});

const active = ref('item-one');

const emit = defineEmits(['change']);

const setActive = (state: string) => {
  active.value = state;
  if (state === 'item-one') {
    emit('change', state);
  } else if (state === 'item-two') {
    emit('change', state);
  }
};
</script>

<style lang="scss" scoped>
.selector {
  display: flex;
  justify-content: space-around;
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  background-color: var(--bg-color-light);
  padding: 5px;
  text-align: center;
  font-weight: 600;

  &-item-one {
    width: 100%;
    border-radius: 5px;
    padding: 5px 10px;
    cursor: pointer;
  }
  &-item-two {
    width: 100%;
    border-radius: 5px;
    padding: 5px 10px;
    cursor: pointer;
  }
}

.active {
  background-color: var(--bg-color-medium);
  color: var(--text-color);
}
</style>
