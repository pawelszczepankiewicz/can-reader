<template>
  <footer class="footer">
    <nav v-if="!isMobile" class="footer-nav">
      <p>Copyright Universal Dev &copy; {{ new Date().getFullYear() }}</p>
    </nav>
    <a href="mailto:contact@aurorawebcraft.com" class="email-link">
      <Icon name="mdi:email" size="1.2em" />
      <span>Email author</span>
    </a>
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
  padding: 10px 20px;
  background-color: var(--bg-color-medium);
  color: var(--text-color);
  border-top: 1px solid var(--bg-color-light);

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

.email-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background-color: var(--bg-color);
  border: 1px solid var(--bg-color-light);
  border-radius: 5px;
  color: var(--text-color);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background-color: var(--bg-color-light);
    color: var(--color-primary);
    border-color: var(--color-primary);
  }
}
</style>
