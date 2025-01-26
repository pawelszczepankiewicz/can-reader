<template>
  <div :class="['sidebar', { collapsed }]">
    <ul class="sidebar-list" :class="{ collapsed }">
      <li
        v-for="item in menuItems"
        :key="item.path"
        @click="$router.push(item.path).catch(() => {})"
        :class="{ active: $route.path === item.path }"
      >
        <Icon class="icon" :name="item.icon" size="2em" />
        <span class="label" :class="{ collapsed }">{{ item.label }}</span>
      </li>
      <li @click="toggleSidebar">
        <Icon
          name="icons8:chevron-left-round"
          size="2em"
          class="icon toggle-icon"
          :class="{ rotated: collapsed }"
        />
        <span class="label" :class="{ collapsed }">Collapse menu</span>
      </li>
    </ul>

    <DbcParserSelect
      v-show="!collapsed"
      class="dbc-parser-select"
      :class="{ collapsed }"
    />
  </div>
</template>

<script setup>
const collapsed = ref(false);

const menuItems = [
  { path: '/', label: 'CAN Decoder', icon: 'mdi:cable-data' },
  { path: '/cansend', label: 'OBD Diagnostics', icon: 'lineicons:upload-1' },
  {
    path: '/compatybility',
    label: 'Compatybility table',
    icon: 'hugeicons:ai-browser',
  },
  { path: '/how', label: 'How it works', icon: 'stash:question' },
  { path: '/hardware', label: 'Hardware', icon: 'mage:chip' },
  { path: '/code', label: 'Arduino code', icon: 'ant-design:code-outlined' },
  { path: '/dbc', label: 'DBC Parser', icon: 'tabler:eye-code' },
];

const toggleSidebar = () => {
  collapsed.value = !collapsed.value;
};
</script>

<style lang="scss" scoped>
.sidebar {
  position: sticky;
  top: 10px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  z-index: 100;
  width: 250px;
  transition: all 0.5s ease-in-out;

  &.collapsed {
    width: 80px;
  }
}

.toggle-icon {
  transition: transform 0.5s ease-in-out;

  &.rotated {
    transform: rotate(180deg);
  }
}

.sidebar-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  margin: 0;
  width: 230px;
  transition: width 0.5s ease-in-out;

  &.collapsed {
    width: 55px;
  }

  li {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border: 1px solid var(--bg-color-light);
    border-radius: 10px;
    background-color: var(--bg-color-medium);
    cursor: pointer;
    transition: all 0.3s ease-in-out;

    .icon {
      min-width: 34px;
    }

    .label {
      max-width: 150px;
      opacity: 1;
      overflow: hidden;
      white-space: nowrap;
      display: inline-block;

      &.collapsed {
        transition: all 0.3s ease-in-out;
        opacity: 0;
        max-width: 0;
      }
    }

    &.active {
      background-color: var(--bg-color-light);
      color: var(--color-primary);
    }

    &:hover {
      background-color: var(--bg-color-light);
      color: var(--color-primary);
    }
  }
}

.dbc-parser-select {
  padding: 10px;
}
</style>
