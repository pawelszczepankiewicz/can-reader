<template>
  <a
    :href="inviteLink"
    target="_blank"
    rel="noopener noreferrer"
    class="discord-button"
  >
    <Icon name="ic:baseline-discord" size="2em" class="icon" />
    Join our Discord
  </a>
</template>

<script setup>
const inviteLink = 'https://discord.gg/r6b2Hcvg';
</script>

<style scoped>
.discord-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  background-color: #5865f2;
  color: white;
  padding: 5px 15px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  text-align: center;
  transition: background 0.3s;
}

.discord-button:hover {
  background-color: #4752c4;
}

.icon {
  font-size: 1.5rem;
}
</style>
