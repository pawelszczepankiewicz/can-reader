<template>
  <div class="sidebar">
    <ul class="sidebar-list">
      <li
        @click="$router.push('/').catch(() => {})"
        :class="{ active: $route.path === '/' }"
      >
        <Icon name="mdi:cable-data" size="2em" /><span>CAN Decoder</span>
      </li>
      <li
        @click="$router.push('/cansend').catch(() => {})"
        :class="{ active: $route.path === '/cansend' }"
      >
        <Icon name="lineicons:upload-1" size="2em" /><span>CAN Sender</span>
      </li>
      <li
        @click="$router.push('/compatybility').catch(() => {})"
        :class="{ active: $route.path === '/compatybility' }"
      >
        <Icon name="hugeicons:ai-browser" size="2em" /><span
          >Compatybility table</span
        >
      </li>
      <li
        @click="$router.push('/how').catch(() => {})"
        :class="{ active: $route.path === '/how' }"
      >
        <Icon name="stash:question" size="2em" /><span>How it works</span>
      </li>
      <li
        @click="$router.push('/hardware').catch(() => {})"
        :class="{ active: $route.path === '/hardware' }"
      >
        <Icon name="mage:chip" size="2em" /><span>Hardware</span>
      </li>
      <li
        @click="$router.push('/code').catch(() => {})"
        :class="{ active: $route.path === '/code' }"
      >
        <Icon name="ant-design:code-outlined" size="2em" /><span
          >Arduino code</span
        >
      </li>
      <li
        @click="$router.push('/dbc').catch(() => {})"
        :class="{ active: $route.path === '/dbc' }"
      >
        <Icon name="tabler:eye-code" size="2em" /><span>DBC Parser</span>
      </li>
    </ul>

    <DbcParserSelect class="dbc-parser-select" />
  </div>
</template>

<style lang="scss" scoped>
.sidebar {
  position: sticky;
  top: 10px;
  min-width: 250px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  z-index: 100;

  &-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 10px;
    margin: 0;

    li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px;
      border: 1px solid var(--bg-color-light);
      border-radius: 10px;
      background-color: var(--bg-color-medium);
      cursor: pointer;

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
}

.dbc-parser-select {
  padding: 10px;
}
</style>
