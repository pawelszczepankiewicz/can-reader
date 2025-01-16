<template>
  <div>
    <p>Instal in Arduino library:</p>
    <div class="code-block">
      <pre class="language-javascript">
          <code ref="codeElement">{{ code }}</code>
        </pre>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  language: {
    type: String,
    default: 'javascript', // Default language
  },
});

const code = `
#include <CAN.h> // Include the CAN library to enable communication on the CAN bus

void setup() {
  Serial.begin(250000);
  while (!Serial);

  Serial.println("CAN Receiver Started!");

  if (!CAN.begin(500E3)) {
    Serial.println("Starting CAN failed!");
    while (1);
  }
}

void loop() {
  int packetSize = CAN.parsePacket();

  if (packetSize) {
    if (CAN.packetExtended()) {
      Serial.print(CAN.packetId(), HEX); // Print the extended ID in hexadecimal format
      Serial.print(",1,"); // Indicate extended ID with '1'
    } else {
      Serial.print(CAN.packetId(), HEX); // Print the standard ID in hexadecimal format
      Serial.print(",0,"); // Indicate standard ID with '0'
    }

    if (CAN.packetRtr()) {
      Serial.print("1,"); // Indicate RTR with '1'
      Serial.print(CAN.packetDlc()); // Print the data length requested
      Serial.println();
    } else {
      Serial.print("0,"); // Indicate not RTR with '0'
      Serial.print(packetSize); // Print the size of the packet

      while (CAN.available()) {
        Serial.print(",");
        Serial.print(CAN.read(), HEX); // Print each byte of data in hexadecimal format
      }
      Serial.println();
    }
  }
}
`;

const codeElement = ref(null);

// Access PrismJS from the Nuxt app
const { $prism } = useNuxtApp();

onMounted(() => {
  highlightCode();
});

watch(
  () => props.code,
  () => {
    highlightCode();
  }
);

function highlightCode() {
  if (codeElement.value) {
    $prism.highlightElement(codeElement.value);
  }
}
</script>

<style scoped>
.code-block {
  border-radius: 5px;
  overflow-x: auto;
  border-radius: 10px;
  border: 1px solid var(--bg-color-light);
}
pre {
  margin: 0;
  background-color: var(--bg-color-medium);
}
</style>
