<template>
  <div class="info-panel">
    <Icon name="material-symbols:info" size="1.5em" /><slot></slot>
  </div>
</template>

<style lang="scss" scoped>
.info-panel {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: rgb(15, 23, 42, 0.2);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  margin-bottom: 20px;
  font-weight: 600;
  font-size: 20px;
}
</style>
