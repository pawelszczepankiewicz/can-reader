<template>
  <div class="header">
    <Icon name="arcticons:hackerskb" size="2.5em" />
  </div>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  height: 50px;
  inset: 10px 20px auto 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  background: rgb(15, 23, 42, 0.2);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  margin-bottom: 20px;
  color: var(--color-primary);
  font-weight: 600;
  font-size: 20px;
  z-index: 1000;
}
</style>
