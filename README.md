# CAN & DBC Online Decoder

Read, decode and send CAN bus messages from your browser, using an Arduino and a cheap MCP2515 module. The browser talks to the Arduino over the Web Serial API, so there is no desktop software to install.

> **Status:** the project is no longer live. You can still run it locally. Decoding with DBC files needs your own Firebase Storage bucket.

## Features

- **Live CAN table:** watch frames as they arrive, decode them with a DBC file and hide IDs you don't care about.
- **Sending frames:** send your own frames, then save and reuse the ones that work.
- **OBD-II diagnostics:** query standard PIDs and see the results in real units.
- **ID brute force:** send a test frame to every ID in a range and log which ones are acknowledged.
- **DBC parser:** paste a raw frame and decode it without any hardware.
- **Built-in guides:** wiring, Arduino code and browser compatibility.

The repo includes 60 DBC files for various car makes, from [opendbc](https://github.com/commaai/opendbc).

## How it works

```
Car / head unit ──CAN──> MCP2515 ──SPI──> Arduino Uno ──USB──> Browser (Web Serial) ──> DBC decoder
```

The Arduino forwards each frame as a line of comma-separated hex at 250000 baud:

```
ID,RTR,IDE,DLC,DATA...
190,0,0,8,0,59,0,0,3C,8,0,3C
```

The app looks the ID up in the selected DBC file and turns the data bytes into named signals.

## Hardware

- Arduino Uno
- MCP2515 CAN module with a TJA1050 transceiver
- OBD-II male connector, or direct CAN-H / CAN-L wiring
- USB cable

| MCP2515 | Arduino Uno  |
| ------- | ------------ |
| VCC     | 5V           |
| GND     | GND          |
| CS      | 10           |
| SI      | 11           |
| SO      | 12           |
| SCK     | 13           |
| INT     | 2 (optional) |

Install the [arduino-CAN](https://github.com/sandeepmistry/arduino-CAN) library and upload `data/arduino-final.ino`. It is set to an 8 MHz crystal and 125 kbps, so change the constants at the top if your bus differs. High-speed CAN on OBD-II is usually 500 kbps. More details are in [data/README.md](data/README.md).

> **Warning:** sending frames to a real vehicle can trigger unexpected behaviour or damage electronics. Test on a bench setup or a parked car, never while driving.

## Getting started

You need Node.js 20 and a desktop browser with Web Serial, such as Chrome. Firefox and Safari don't support it.

```bash
npm install
npm run dev   # http://localhost:3000
```

This is enough to read and send raw frames. To decode them with DBC files:

1. Create a Firebase project with Storage enabled.
2. Upload the files from `data/dbc/` to a `dbc/` folder in the bucket, and allow public reads.
3. Copy `.env.example` to `.env` and fill in your Firebase config.

Run `node pull-dbc.js` to download newer DBC files from opendbc.

## Tech stack

Nuxt 3, Vue 3, TypeScript, SCSS, Web Serial API, Firebase (Storage, Hosting), Arduino (C++).

## Credits

DBC files come from [opendbc](https://github.com/commaai/opendbc) by comma.ai, under the MIT license. See [data/dbc/LICENSE](data/dbc/LICENSE).
