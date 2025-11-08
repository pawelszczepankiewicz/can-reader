# Arduino Sketches for CAN Bus Communication

## Available Sketches

### 1. `arduino-final.ino` ⭐ **RECOMMENDED**
**Production-ready sketch for daily use**

- ✅ Optimized configuration: 8 MHz @ 125 kbps
- ✅ Receives and sends CAN messages
- ✅ Clean output format (CSV for web interface)
- ✅ Statistics reporting every 10 seconds
- ✅ Compatible with web interface

**Use this sketch for:**
- Regular operation
- Sending commands from web interface
- Monitoring CAN traffic

---

### 2. `arduino-both-ways.ino`
**Original bidirectional communication sketch**

- Receives and sends CAN messages
- Auto-detects crystal frequency (8MHz/16MHz)
- Auto-detects baud rate (125/500 kbps)
- Good for testing unknown configurations

**Use this sketch for:**
- Initial setup with unknown hardware
- Testing different configurations
- Backup option

---

## Hardware Configuration (Verified Working)

### MCP2515 Module
- **Crystal:** 8 MHz
- **Baud Rate:** 125 kbps
- **Connection:** Directly to head unit CAN bus

### Wiring
```
MCP2515 → Arduino UNO
VCC     → 5V
GND     → GND
CS      → Pin 10
SO      → Pin 12 (MISO)
SI      → Pin 11 (MOSI)
SCK     → Pin 13
INT     → Pin 2 (optional)

CAN-H   → Head unit CAN-H
CAN-L   → Head unit CAN-L
```

---

## Working CAN IDs (Head Unit Confirmed)

### Steering Wheel Controls (ID: 0x81 / 129 decimal)
- **Volume Up:** `08 00 00 00 00 00 00 00`
- **Volume Down:** `01 00 00 00 00 00 00 00`
- **Next Track:** `04 00 00 00 00 00 00 00`
- **Previous Track:** `02 00 00 00 00 00 00 00`
- **Play/Pause:** `10 00 00 00 00 00 00 00`
- **Media Button:** `00 08 00 00 00 00 00 00`

### Other Working IDs
- **0x50C** - Various patterns ACKed
- **0x1E6** - Pattern `01 00 00 00 00 00 00 00`
- **0x1E9** - Pattern `10 00 00 00 00 00 00 00`

---

## Notes

### ACK Behavior
- Head unit ACKs are **timing/state dependent**
- More reliable during continuous CAN traffic
- Individual messages may not always get ACKed
- This is normal behavior for isolated head units

### Serial Communication
- **Baud Rate:** 250000
- **Format:** CSV (ID,RTR,IDE,DLC,data_bytes)
- Only ONE connection at a time (web OR Arduino IDE)

---

## Quick Start

1. **Upload** `arduino-final.ino` to Arduino UNO
2. **Connect** MCP2515 module as shown above
3. **Power** head unit and Arduino
4. **Open** web interface and click "Connect"
5. **Use** preset buttons to send commands!
