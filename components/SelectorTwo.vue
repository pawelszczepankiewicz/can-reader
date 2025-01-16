<template>
  <div
    class="selector-login"
    :class="{ active: active === 'login' }"
    @click="setActive('login')"
  >
    Log In
  </div>
  <div
    class="selector-signin"
    :class="{ active: active === 'signin' }"
    @click="setActive('signin')"
  >
    Sign In
  </div>
</template>

<script lang="ts" setup>
const active = ref('login');
const setActive = (state: string) => {
  active.value = state;
  if (state === 'login') {
    // do login
  } else if (state === 'signin') {
    // do signin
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

  &-login {
    width: 100%;
    border-radius: 5px;
    padding: 5px 10px;
    cursor: pointer;
  }
  &-signin {
    width: 100%;
    border-radius: 5px;
    padding: 5px 10px;
    cursor: pointer;
  }
}
</style>
