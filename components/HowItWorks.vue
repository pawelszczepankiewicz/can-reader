<template>
  <div>
    <div class="steps">
      <div v-for="step in steps" class="step">
        <Icon :name="step.icon" size="4em" />
        <h3>{{ step.title }}</h3>
        <p v-html="step.description"></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter();

const steps = [
  {
    id: 1,
    icon: 'fluent:serial-port-24-regular',
    title: 'Step 1',
    description: `Locate your vehicle’s OBD port, usually found under the dashboard or near the steering wheel, and securely connect the <a href="/hardware">hack device</a> to it.`,
  },
  {
    id: 2,
    icon: 'hugeicons:connect',
    title: 'Step 2',
    description: `Open the application interface and click the "Connect to Serial Port" button to establish a communication link with the connected hack device.`,
  },
  {
    id: 3,
    icon: 'material-symbols-light:check-box-outline',
    title: 'Step 3',
    description:
      'Verify that the serial port connection is active by checking the status indicator or confirmation message in the application interface.',
  },
  {
    id: 4,
    icon: 'ph:car-light',
    title: 'Step 4',
    description:
      'Switch your car ignition to the "ON" position (do not start the engine) to power the vehicle’s electronic control systems.',
  },
  {
    id: 5,
    icon: 'material-symbols-light:table-outline',
    title: 'Step 5',
    description:
      'Navigate to the application’s CAN Decoder tab to view the raw CAN (Controller Area Network) data being transmitted, displayed in a structured table format.',
  },
  {
    id: 6,
    icon: 'mdi:transfer',
    title: 'Step 6',
    description:
      'Upload or select the appropriate DBC file within the application to decode the raw CAN data into meaningful signals and values.',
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
  min-width: 300px;
  flex: 1 1 0px;
  padding: 10px;
  border-radius: 10px;
  background-color: var(--bg-color-medium);
  border: 1px solid var(--bg-color-light);
  font-weight: 600;

  @include for-mobile {
    min-width: 200px;
  }

  h3 {
    margin: 10px 0 0 0;
    color: var(--color-primary);
  }

  :deep(a) {
    color: var(--color-primary);

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
