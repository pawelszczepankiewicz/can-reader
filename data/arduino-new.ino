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
    Serial.println("Connection to CAN Module succeded!");
  }

  //   CAN.onReceive(receiveCANPacket);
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
    // Accepts long id, int dlc, bool rtr
    if (rtr) {
      CAN.beginPacket(id, dlc, true);
    } else {
      CAN.beginPacket(id, dlc);
    }
  }

  // Write data bytes for non-RTR packets
  if (!rtr && partCount > 4) {
    for (int i = 4; i < partCount; i++) {
      // Accepts const uint8_t *buffer, size_t size or just uint8_t byte
      CAN.write(strtol(parts[i].c_str(), NULL, 16));  // Convert data bytes from hex
    }
  }

  // End packet
  int result = CAN.endPacket();
  if (result == 0) {
    Serial.println("Packet transmission failed");
  }

  // Print sent packet details
  Serial.print("Input: ");
  Serial.print(input);
  Serial.println();
  Serial.print("Sent Packet: ID ");
  Serial.print(id, HEX);
  Serial.print(", RTR ");
  Serial.print(rtr ? "1, IDE " : "0, IDE ");
  Serial.print(extended ? "1, DLC" : "0, DLC ");
  Serial.print(dlc);

  if (!rtr && partCount > 4) {
    for (int i = 4; i < partCount; i++) {
      Serial.print(", ");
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
