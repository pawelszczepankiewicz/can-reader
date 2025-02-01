<template>
  <footer class="footer">
    <nav v-if="!isMobile" class="footer-nav">
      <p>Copyright Universal Dev &copy; {{ new Date().getFullYear() }}</p>
    </nav>
    <DiscordButton />
  </footer>
</template>

<script setup>
const isMobile = useIsMobile();
</script>

<style lang="scss" scoped>
.footer {
  position: fixed;
  inset: auto 0 0 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background-color: var(--bg-color-medium);
  color: var(--text-color);
  -webkit-box-shadow: 0px -5px 20px -10px rgba(66, 68, 90, 1);
  -moz-box-shadow: 0px -5px 20px -10px rgba(66, 68, 90, 1);
  box-shadow: 0px -5px 20px -10px rgba(66, 68, 90, 1);

  @include for-mobile {
    justify-content: center;
  }
}

.footer-nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-nav a {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-color);
  text-decoration: none;
}

.menu-icon {
  font-size: 1.2rem;
}
</style>
