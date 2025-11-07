<template>
  <div>
    <h2>Setup Instructions</h2>
    <ul>
      <li>
        Install the CAN library in Arduino IDE:
        <strong>
          <a
            class="color-primary"
            href="https://docs.arduino.cc/libraries/can/?_gl=1*hvr2a4*_up*MQ..*_ga*MjAxMTQ1MjQ3Ny4xNzM3MDM4NTU3*_ga_NEXN8H46L5*MTczNzAzODU1NC4xLjAuMTczNzAzODU1NC4wLjAuMTU3NDIxOTIwNA.."
            >CAN by Sandeep Mistry v0.3.1</a
          >
        </strong>
      </li>
      <li>Upload the sketch below to your Arduino or compatible device</li>
      <li>The sketch will automatically detect your MCP2515 crystal frequency (8MHz or 16MHz) and CAN bus speed (125kbps or 500kbps)</li>
    </ul>

    <p class="info-note">
      <strong>Features:</strong> This sketch automatically detects your hardware configuration (8MHz or 16MHz crystal, 125kbps or 500kbps bus speed) and supports both reading and writing CAN packets. No manual configuration needed!
    </p>

    <div class="code-block">
      <pre class="language-javascript">
        <code ref="unifiedCodeRef">{{ unifiedCode }}</code>
      </pre>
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

const unifiedCodeRef = ref(null);

const { $prism } = useNuxtApp();

// Highlight all visible code blocks
const highlightAllCode = () => {
  if (unifiedCodeRef.value) {
    $prism.highlightElement(unifiedCodeRef.value);
  }
};

// Initial highlight on mount
onMounted(() => {
  highlightAllCode();
});

const unifiedCode = `
#include <CAN.h>  // Include the CAN library for MCP2515 module

// LOOPBACK MODE: Set to true for testing without a real CAN bus
// In loopback mode, transmitted packets are immediately received
// TEMPORARY: Set to true to test if sending works at all
#define LOOPBACK_MODE false  // Change to true to test sending

// Track CAN bus activity
unsigned long lastActivityReport = 0;
unsigned long packetsReceived = 0;
unsigned long lastPacketCount = 0;

void setup() {
  Serial.begin(250000);
  while (!Serial)
    ;

  Serial.println(F("CAN Transceiver Started!"));

  // IMPORTANT: Try both 8MHz and 16MHz to find which crystal you have
  bool canInitialized = false;

  // Try 8 MHz crystal first
  Serial.println(F("Trying 8 MHz crystal..."));
  CAN.setClockFrequency(8E6);
  if (CAN.begin(125E3)) {
    Serial.println(F("SUCCESS: 8MHz @ 125kbps"));
    canInitialized = true;
  }

  // If that didn't work, try 16 MHz crystal
  if (!canInitialized) {
    Serial.println(F("Trying 16 MHz crystal..."));
    CAN.setClockFrequency(16E6);
    if (CAN.begin(125E3)) {
      Serial.println(F("SUCCESS: 16MHz @ 125kbps"));
      canInitialized = true;
    }
  }

  // Try 500 kbps if 125 didn't work
  if (!canInitialized) {
    Serial.println(F("Trying 500 kbps..."));
    CAN.setClockFrequency(8E6);
    if (CAN.begin(500E3)) {
      Serial.println(F("SUCCESS: 8MHz @ 500kbps"));
      canInitialized = true;
    } else {
      CAN.setClockFrequency(16E6);
      if (CAN.begin(500E3)) {
        Serial.println(F("SUCCESS: 16MHz @ 500kbps"));
        canInitialized = true;
      }
    }
  }

  if (!canInitialized) {
    Serial.println(F("ERROR: CAN init failed!"));
  }

  if (!canInitialized) {
    while (1) delay(1000);
  }

  // Enable loopback mode if configured
  if (LOOPBACK_MODE) {
    CAN.loopback();
    Serial.println(F("WARNING: LOOPBACK MODE"));
  } else {
    Serial.println(F("Normal mode - connected to real CAN bus"));
  }
}

// Function to send CAN packet from Serial input
void sendPacketFromSerial(String input) {
  input.trim();
  if (input.length() == 0) return;

  // Split input by commas
  char str[input.length() + 1];
  input.toCharArray(str, sizeof(str));

  char* token = strtok(str, ",");
  if (token == NULL) return;

  // Parse CAN ID
  long id = strtol(token, NULL, 16);
  if (id < 0x000 || id > 0x1FFFFFFF) {
    Serial.println(F("ERROR: Invalid ID"));
    return;
  }

  // Parse RTR
  token = strtok(NULL, ",");
  if (token == NULL) return;
  bool rtr = atoi(token) > 0;

  // Parse IDE
  token = strtok(NULL, ",");
  if (token == NULL) return;
  bool extended = atoi(token) > 0;

  // Parse DLC
  token = strtok(NULL, ",");
  if (token == NULL) return;
  int dlc = atoi(token);
  if (dlc < 0 || dlc > 8) {
    Serial.println(F("ERROR: Invalid DLC"));
    return;
  }

  // Prepare to send CAN packet
  byte dataBytes[8];  // Buffer for data
  int dataCount = 0;

  // Parse Data Bytes
  while ((token = strtok(NULL, ",")) != NULL && dataCount < 8) {
    dataBytes[dataCount++] = strtol(token, NULL, 16);
  }

  // Verify data count matches DLC
  if (dataCount != dlc) {
    Serial.println(F("ERROR: DLC mismatch"));
    return;
  }

  if (extended) {
    CAN.beginExtendedPacket(id, dlc, rtr);
  } else {
    CAN.beginPacket(id, dlc, rtr);
  }

  // Send data bytes if it's NOT an RTR frame
  if (!rtr) {
    for (int i = 0; i < dataCount; i++) {
      CAN.write(dataBytes[i]);
    }
  }

  // Send packet
  Serial.print(F("Sending ID=0x"));
  Serial.print(id, HEX);
  Serial.print(F(" DLC="));
  Serial.print(dlc);
  Serial.print(F("..."));

  if (!CAN.endPacket()) {
    Serial.println(F(" FAILED!"));
    Serial.println(F("ERROR: No ACK from bus"));
  } else {
    Serial.println(F(" OK!"));
    Serial.print(F("SUCCESS: ID=0x"));
    Serial.println(id, HEX);
  }
}

// Function to receive CAN packets
void receiveCANPacket() {
  int packetSize = CAN.parsePacket();

  if (packetSize) {
    packetsReceived++;  // Increment counter
    // Print CAN ID in hexadecimal format
    Serial.print(CAN.packetId(), HEX);
    Serial.print(",");

    // Print RTR (0 = data frame, 1 = remote frame)
    if (CAN.packetRtr()) {
      Serial.print("1,");
    } else {
      Serial.print("0,");
    }

    // Print IDE (0 = standard ID, 1 = extended ID)
    if (CAN.packetExtended()) {
      Serial.print("1,");
    } else {
      Serial.print("0,");
    }

    // Print DLC (data length code)
    if (CAN.packetRtr()) {
      Serial.print(CAN.packetDlc());  // For RTR, print requested length
      Serial.println();
    } else {
      Serial.print(packetSize);  // For data frames, print actual data size

      // Print data bytes in hexadecimal format
      while (CAN.available()) {
        Serial.print(",");
        Serial.print(CAN.read(), HEX);
      }
      Serial.println();
    }
  }
}

void loop() {
  // Handle incoming CAN packets
  receiveCANPacket();

  // Report CAN bus activity every 10 seconds
  unsigned long now = millis();
  if (now - lastActivityReport > 10000) {
    Serial.print(F("INFO: RX packets="));
    Serial.println(packetsReceived);
    lastActivityReport = now;
  }

  // Handle Serial input for sending CAN packets
  if (Serial.available()) {
    String input = Serial.readStringUntil('\\n');
    sendPacketFromSerial(input);
  }
}
`;
</script>

<style lang="scss" scoped>
.code-block {
  border-radius: 10px;
  overflow-x: auto;
  border: 1px solid var(--bg-color-light);
}

pre {
  margin: 0;
  background-color: var(--bg-color-medium);
}

.info-note {
  padding: 15px;
  background-color: rgba(0, 220, 130, 0.1);
  border-left: 3px solid var(--color-primary);
  border-radius: 5px;
  margin: 15px 0;
  color: var(--text-color);

  strong {
    color: var(--color-primary);
  }
}
</style>
