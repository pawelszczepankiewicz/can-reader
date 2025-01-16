<template>
  <div class="sidebar">
    <ul class="sidebar-list">
      <li :class="{ active: $route.path === '/' }">
        <Icon name="mdi:cable-data" size="2em" /><span
          ><nuxt-link to="/">CAN Decoder</nuxt-link></span
        >
      </li>
      <li :class="{ active: $route.path === '/compatybility' }">
        <Icon name="hugeicons:ai-browser" size="2em" /><span
          ><nuxt-link to="/compatybility">Compatybility table</nuxt-link></span
        >
      </li>
      <li :class="{ active: $route.path === '/how' }">
        <Icon name="stash:question" size="2em" /><span
          ><nuxt-link to="/how">How it works</nuxt-link></span
        >
      </li>
      <li :class="{ active: $route.path === '/hardware' }">
        <Icon name="mage:chip" size="2em" /><span
          ><nuxt-link to="/hardware">Hardware</nuxt-link></span
        >
      </li>
      <li :class="{ active: $route.path === '/code' }">
        <Icon name="ant-design:code-outlined" size="2em" /><span
          ><nuxt-link to="/code">Arduino code</nuxt-link></span
        >
      </li>
      <li :class="{ active: $route.path === '/dbc' }">
        <Icon name="tabler:eye-code" size="2em" /><span
          ><nuxt-link to="/dbc">DBC Parser</nuxt-link></span
        >
      </li>
    </ul>

    <DbcParserSelect class="dbc-parser-select" />
  </div>
</template>

<style lang="scss" scoped>
.sidebar {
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
