<template>
  <div>
    <h2>How it works</h2>
    <div class="steps">
      <div v-for="step in steps" class="step">
        <Icon :name="step.icon" size="4em" />
        <h3>{{ step.title }}</h3>
        <p>{{ step.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const steps = [
  {
    id: 1,
    icon: 'fluent:serial-port-24-regular',
    title: 'Step 1',
    description: 'Connect hack device to OBD port',
  },
  {
    id: 2,
    icon: 'hugeicons:connect',
    title: 'Step 2',
    description: 'Click connect to serial port button',
  },
  {
    id: 3,
    icon: 'material-symbols-light:check-box-outline',
    title: 'Step 3',
    description: 'Check serial port status',
  },
  {
    id: 4,
    icon: 'ph:car-light',
    title: 'Step 4',
    description: 'Turn on car ignition',
  },
  {
    id: 5,
    icon: 'material-symbols-light:table-outline',
    title: 'Step 5',
    description: 'See raw CAN data in table',
  },
  {
    id: 6,
    icon: 'mdi:transfer',
    title: 'Step 6',
    description: 'Decode CAN data with DBC file',
  },
];
</script>

<style lang="scss" scoped>
.steps {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.step {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  text-align: center;
  min-width: 200px;
  flex: 1 1 0px;
  padding: 10px;
  border-radius: 10px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  font-weight: 600;

  h3 {
    margin: 10px 0 0 0;
    color: var(--color-primary);
  }
}
</style>
