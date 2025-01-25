#include <CAN.h>  // Include the CAN library for MCP2515 module

void setup() {
  Serial.begin(250000);
  while (!Serial)
    ;

  Serial.println("CAN Transceiver Started!");

  if (!CAN.begin(125E3)) {
    Serial.println("Connectin to CAN Bus failed!");
    delay(1000);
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
  if (id < 0x000 || id > 0x1FFFFFFF) {  // Validate ID range
    Serial.println("ERROR: Invalid CAN ID!");
    return;
  }

  // Parse RTR
  token = strtok(NULL, ",");
  if (token == NULL) return;
  bool rtr = atoi(token) > 0;

  // Parse IDE (Standard/Extended Frame)
  token = strtok(NULL, ",");
  if (token == NULL) return;
  bool extended = atoi(token) > 0;

  // Safety check: Avoid sending critical IDs
  if (id == 0x7E0 || id == 0x7DF) {  // Example: Avoid ECU diagnostic IDs
    Serial.println("ERROR: Restricted CAN ID!");
    return;
  }

  // Start CAN packet
  if (extended) {
    CAN.beginExtendedPacket(id, 8, rtr);
  } else {
    CAN.beginPacket(id, 8, rtr);
  }

  // Log the CAN packet ID and other details before sending
  Serial.print("Sending CAN Packet: ID = ");
  Serial.print(id, HEX);
  Serial.print(", RTR = ");
  Serial.print(rtr);
  Serial.print(", Extended = ");
  Serial.print(extended ? "Yes" : "No");
  Serial.print(", Data: ");

  // Parse Data Bytes
  int dataCount = 0;
  while ((token = strtok(NULL, ",")) != NULL && dataCount < 8) {
    if (strlen(token) > 2) {  // Ensure it's a valid byte (max 2 hex chars)
      Serial.println("ERROR: Invalid data byte format!");
      CAN.endPacket();
      return;
    }

    byte dataByte = strtol(token, NULL, 16);
    CAN.write(dataByte);

    // Log the byte sent to CAN bus
    Serial.print(dataByte, HEX);
    Serial.print(" ");

    dataCount++;
  }

  if (!CAN.endPacket()) {
    Serial.println("Ending packet failed!");
    delay(1000);
  } else {
    Serial.println("CAN Packet Sent:");
    Serial.println(input);
  }
}

// Function to receive CAN packets
void receiveCANPacket() {
  int packetSize = CAN.parsePacket();

  if (packetSize) {
    if (CAN.packetExtended()) {
      Serial.print(CAN.packetId(), HEX);  // Print the extended ID in hexadecimal format
      Serial.print(",1,");                // Indicate extended ID with '1'
    } else {
      Serial.print(CAN.packetId(), HEX);  // Print the standard ID in hexadecimal format
      Serial.print(",0,");                // Indicate standard ID with '0'
    }

    if (CAN.packetRtr()) {
      Serial.print("1,");             // Indicate RTR with '1'
      Serial.print(CAN.packetDlc());  // Print the data length requested
      Serial.println();
    } else {
      Serial.print("0,");        // Indicate not RTR with '0'
      Serial.print(packetSize);  // Print the size of the packet

      while (CAN.available()) {
        Serial.print(",");
        Serial.print(CAN.read(), HEX);  // Print each byte of data in hexadecimal format
      }
      Serial.println();
    }
  }
}

void loop() {
  // Handle incoming CAN packets
  receiveCANPacket();

  // Handle Serial input for sending CAN packets
  if (Serial.available()) {
    String input = Serial.readStringUntil('\n');  // Read full command from Serial

    for (int i = 0; i < 5; i++) {
      sendPacketFromSerial(input);
      delay(50);  // Experiment with different delay values (e.g., 10ms, 50ms, 100ms)
    }
  }
}
