<template>
  <div>
    <h2>Example setup</h2>
    <ul>
      <li>
        Install in Arduino IDE library:
        <strong>
          <a
            class="color-primary"
            href="https://docs.arduino.cc/libraries/can/?_gl=1*hvr2a4*_up*MQ..*_ga*MjAxMTQ1MjQ3Ny4xNzM3MDM4NTU3*_ga_NEXN8H46L5*MTczNzAzODU1NC4xLjAuMTczNzAzODU1NC4wLjAuMTU3NDIxOTIwNA.."
            >CAN by Sandeep Mistry v0.3.1</a
          >
        </strong>
        <br />
      </li>
      <li>Go to folder <span class="italic">libraries/CAN/src/</span></li>
      <li>
        open file MCP2515.h and change the clock frequency to the clock on your
        MCP2515 board
      </li>
    </ul>

    <div class="code-block">
      <pre class="language-javascript">
        <code ref="defaultCodeRef">
#define MCP2515_DEFAULT_CLOCK_FREQUENCY 8e6</code>
      </pre>
    </div>

    <p>Then upload this code to Arduino or other device:</p>
    <SelectorTwo @change="setCodeType" one="Read" two="Write" />

    <div v-if="codeType === 'read'">
      <h3>Read data:</h3>
      <div class="code-block">
        <pre class="language-javascript">
          <code ref="readCodeRef">{{ code }}</code>
        </pre>
      </div>
    </div>

    <div v-if="codeType === 'write'">
      <h3>Send data:</h3>
      <div class="code-block">
        <pre class="language-javascript">
          <code ref="writeCodeRef">{{ codeSend }}</code>
        </pre>
      </div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  language: {
    type: String,
    default: 'javascript',
  },
});

const codeType = ref('read');
const defaultCodeRef = ref(null);
const readCodeRef = ref(null);
const writeCodeRef = ref(null);

const { $prism } = useNuxtApp();

// Handle code type toggle
const setCodeType = (type) => {
  codeType.value = type === 'item-one' ? 'read' : 'write';
  // Allow DOM to update before highlighting
  nextTick(() => {
    highlightAllCode();
  });
};

// Highlight all visible code blocks
const highlightAllCode = () => {
  if (defaultCodeRef.value) {
    $prism.highlightElement(defaultCodeRef.value);
  }

  if (codeType.value === 'read' && readCodeRef.value) {
    $prism.highlightElement(readCodeRef.value);
  }

  if (codeType.value === 'write' && writeCodeRef.value) {
    $prism.highlightElement(writeCodeRef.value);
  }
};

// Initial highlight on mount
onMounted(() => {
  highlightAllCode();
});

// Watch for changes in code props
watch([() => props.code, () => props.codeSend], () => {
  nextTick(() => {
    highlightAllCode();
  });
});

// Watch for changes in code type
watch(
  () => codeType.value,
  () => {
    nextTick(() => {
      highlightAllCode();
    });
  }
);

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
}`;

const codeSend = `
In progress`;

const codeSendTest = `
#include <CAN.h>

void setup() {
  Serial.begin(9600);
  while (!Serial);

  Serial.println("CAN Sender - Waiting for commands");
  Serial.println("Commands:");
  Serial.println("1 - Send standard packet");
  Serial.println("2 - Send extended packet");

  // start the CAN bus at 500 kbps
  if (!CAN.begin(500E3)) {
    Serial.println("Starting CAN failed!");
    while (1);
  }
}

void sendStandardPacket() {
  Serial.print("Sending standard packet ... ");
  
  CAN.beginPacket(0x12);
  CAN.write('h');
  CAN.write('e');
  CAN.write('l');
  CAN.write('l');
  CAN.write('o');
  CAN.endPacket();

  Serial.println("done");
}

void sendExtendedPacket() {
  Serial.print("Sending extended packet ... ");
  
  CAN.beginExtendedPacket(0xabcdef);
  CAN.write('w');
  CAN.write('o');
  CAN.write('r');
  CAN.write('l');
  CAN.write('d');
  CAN.endPacket();

  Serial.println("done");
}

void loop() {
  if (Serial.available() > 0) {
    char command = Serial.read();
    
    switch (command) {
      case '1':
        sendStandardPacket();
        break;
      
      case '2':
        sendExtendedPacket();
        break;
      
      default:
        if (command != '\\n' && command != '\\r') {  // Ignore newline characters
          Serial.println("Invalid command! Use:");
          Serial.println("1 - Send standard packet");
          Serial.println("2 - Send extended packet");
        }
        break;
    }
  }
}`;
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
