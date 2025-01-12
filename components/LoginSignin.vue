<template>
  <div class="login-signin">
    <div class="selector">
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
    </div>
    <div v-if="active === 'login'" class="login box">
      <h2>Log In</h2>
      <div class="username">
        <label for="username">Username</label>
        <input type="text" id="username" name="username" />
      </div>
      <div>
        <label for="password">Password</label>
        <input type="password" id="password" name="password" />
      </div>

      <button>Log In</button>
    </div>
    <div v-if="active === 'signin'" class="signin box">
      <h2>Sign In</h2>
      <div class="username">
        <label for="username">Username</label>
        <input type="text" id="username" name="username" />
      </div>
      <div>
        <label for="password">Password</label>
        <input type="password" id="password" name="password" />
      </div>
      <button>Sign In</button>
    </div>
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
.login-signin {
  max-width: 300px;
}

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

h2 {
  margin: 0 0 10px 0;
  text-align: center;
}

.active {
  background-color: var(--bg-color-medium);
  color: var(--text-color);
}

.box {
  margin-top: 10px;
  padding: 20px;
  border: 1px solid var(--bg-color-light);
  border-radius: 10px;
  background-color: var(--bg-color-medium);

  .username {
    margin-bottom: 10px;
  }

  input {
    box-sizing: border-box;
    width: 100%;
  }
  button {
    margin: 10px auto 0 auto;
  }
}
</style>
