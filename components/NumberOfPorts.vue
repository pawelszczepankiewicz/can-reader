<template>
  <h3>
    Number of COM ports recognized by browser:
    <span class="color-primary">{{ ports.length }}</span>
  </h3>
</template>

<script setup lang="ts">
const ports = useState('ports');
</script>
