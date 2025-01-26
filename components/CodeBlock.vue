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
    <SelectorTwo @change="setCodeType" one="Read" two="Read & Write" />

    <div v-if="codeType === 'read'">
      <h3>Read data:</h3>
      <div class="code-block">
        <pre class="language-javascript">
          <code ref="readCodeRef">{{ code }}</code>
        </pre>
      </div>
    </div>

    <div v-if="codeType === 'write'">
      <h3>Read & Write data:</h3>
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
#include <CAN.h>

#define CAN_SPEED (125E3)
#define BAUD_RATE (250000)

void setup() {
  Serial.begin(BAUD_RATE);
  while (!Serial)
    ;
  Serial.println("CAN Transceiver Started!");
  CAN.setPins(10, 2);
  CAN.setSPIFrequency(10E6);
  CAN.setClockFrequency(8E6);

  if (!CAN.begin(CAN_SPEED)) {
    Serial.println("Connection to CAN Bus failed!");
    delay(1000);
  } else {
    Serial.println("Connection to CAN Bus succeded!");
  }
}

// Function should print CAN packet in format: ID, RTR, IDE, DLC, DATA
void receiveCANPacket() {
  int packetSize = CAN.parsePacket();

  if (packetSize > 0) {
    long id = CAN.packetId();
    bool rtr = CAN.packetRtr();
    bool extended = CAN.packetExtended();
    int dlc = CAN.packetDlc();

    Serial.print(id, HEX);
    Serial.print(",");
    Serial.print(rtr ? "1," : "0,");
    Serial.print(extended ? "1," : "0,");
    Serial.print(dlc);

    if (!rtr) {
      while (CAN.available()) {
        Serial.print(",");
        Serial.print(CAN.read(), HEX);
      }
    }
    Serial.println();
  }
}


void loop() {
  receiveCANPacket();
}
`;

const codeSend = `
#include <CAN.h>

#define CAN_SPEED (125E3)
#define BAUD_RATE (250000)

void setup() {
  Serial.begin(BAUD_RATE);
  while (!Serial)
    ;
  Serial.println("CAN Transceiver Started!");
  CAN.setPins(10, 2);
  CAN.setSPIFrequency(10E6);
  CAN.setClockFrequency(8E6);

  if (!CAN.begin(CAN_SPEED)) {
    Serial.println("Connection to CAN Bus failed!");
    delay(1000);
  } else {
    Serial.println("Connection to CAN Bus succeded!");
  }
}

// Function should print CAN packet in format: ID, RTR, IDE, DLC, DATA
void receiveCANPacket() {
  int packetSize = CAN.parsePacket();

  if (packetSize > 0) {
    long id = CAN.packetId();
    bool rtr = CAN.packetRtr();
    bool extended = CAN.packetExtended();
    int dlc = CAN.packetDlc();

    Serial.print(id, HEX);
    Serial.print(",");
    Serial.print(rtr ? "1," : "0,");
    Serial.print(extended ? "1," : "0,");
    Serial.print(dlc);

    if (!rtr) {
      while (CAN.available()) {
        Serial.print(",");
        Serial.print(CAN.read(), HEX);
      }
    }
    Serial.println();
  }
}

void parseAndSendPacket(String input) {
  // Split the input string by commas
  String parts[10];
  int partCount = 0;
  int lastIndex = 0;

  // Parse input into parts
  for (int i = 0; i < input.length(); i++) {
    if (input.charAt(i) == ',' || i == input.length() - 1) {
      if (i == input.length() - 1) i++;
      parts[partCount++] = input.substring(lastIndex, i);
      lastIndex = i + 1;

      if (partCount >= 10) break;
    }
  }

  // Validate input
  if (partCount < 4) return;

  long id = strtol(parts[0].c_str(), NULL, 16);  // Convert ID from hex
  bool rtr = parts[1] == "1";
  bool extended = parts[2] == "1";
  int dlc = parts[3].toInt();

  // Begin packet with appropriate method
  if (extended) {
    if (rtr) {
      CAN.beginExtendedPacket(id, dlc, true);
    } else {
      CAN.beginExtendedPacket(id, dlc);
    }
  } else {
    if (rtr) {
      CAN.beginPacket(id, dlc, true);
    } else {
      CAN.beginPacket(id, dlc);
    }
  }

  // Write data bytes for non-RTR packets
  if (!rtr && partCount > 4) {
    for (int i = 4; i < partCount; i++) {
      CAN.write(strtol(parts[i].c_str(), NULL, 16));  // Convert data bytes from hex
    }
  }

  // End packet
  CAN.endPacket();

  // Print sent packet details
  Serial.print("Input: ");
  Serial.print(input);
  Serial.println();
  Serial.print("Sent Packet: ");
  Serial.print(id, HEX);
  Serial.print(",");
  Serial.print(rtr ? "1," : "0,");
  Serial.print(extended ? "1," : "0,");
  Serial.print(dlc);

  if (!rtr && partCount > 4) {
    for (int i = 4; i < partCount; i++) {
      Serial.print(",");
      Serial.print(parts[i]);
    }
  }
  Serial.println();
}

void loop() {
  if (Serial.available()) {
    String input = Serial.readStringUntil('\n');
    parseAndSendPacket(input);
  }

  receiveCANPacket();

  // Optional: Small delay to prevent overwhelming the CAN bus
  delay(10);
}
`;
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
