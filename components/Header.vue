<template>
  <header class="header">
    <!-- <Icon name="arcticons:car-parking" size="4em" /> -->
    <div class="header-title">CAN & DBC Online Decoder</div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  position: fixed;
  inset: 0 0 auto 0;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: rgb(15, 23, 42, 0.2);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  border-bottom: 1px solid var(--bg-color-light);
  margin-bottom: 20px;
  color: var(--color-primary);
  font-weight: 600;
  font-size: 20px;
  text-align: center;
  z-index: 10;

  &-title {
    font-size: 32px;
    font-weight: 600;

    @include for-mobile {
      font-size: 24px;
    }
  }
}
</style>
