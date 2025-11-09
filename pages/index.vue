<template>
  <section class="main">
    <h1 class="main-title">Hardware Setup Guide</h1>

    <h2>Required Components</h2>
    <ul>
      <li><strong>Arduino Uno</strong> (or compatible board)</li>
      <li><strong>MCP2515 CAN Bus Module</strong> with TJA1050 transceiver</li>
      <li><strong>OBD-II male connector</strong> (for vehicle connection)</li>
      <li><strong>Jumper wires</strong> for connections</li>
      <li><strong>USB cable</strong> to connect Arduino to computer</li>
    </ul>

    <img
      class="arduino-img"
      src="assets/img/ArduinoUno.svg"
      alt="Arduino Uno with MCP2515"
    />

    <h2>Step 1: Connect Arduino to MCP2515 Module</h2>
    <p>
      Wire the MCP2515 CAN Bus module to your Arduino Uno using the SPI
      interface:
    </p>
    <table class="wiring-table">
      <thead>
        <tr>
          <th>Arduino Uno Pin</th>
          <th>MCP2515 Pin</th>
          <th>Function</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Pin 2</td>
          <td>INT</td>
          <td>Interrupt (optional)</td>
        </tr>
        <tr>
          <td>Pin 10</td>
          <td>CS</td>
          <td>Chip Select</td>
        </tr>
        <tr>
          <td>Pin 11</td>
          <td>SI (MOSI)</td>
          <td>Data Input</td>
        </tr>
        <tr>
          <td>Pin 12</td>
          <td>SO (MISO)</td>
          <td>Data Output</td>
        </tr>
        <tr>
          <td>Pin 13</td>
          <td>SCK</td>
          <td>Clock Signal</td>
        </tr>
        <tr>
          <td>GND</td>
          <td>GND</td>
          <td>Ground</td>
        </tr>
        <tr>
          <td>5V</td>
          <td>VCC</td>
          <td>Power Supply</td>
        </tr>
      </tbody>
    </table>

    <h2>Step 2: Upload Arduino Sketch</h2>
    <ol>
      <li>
        Copy the Arduino sketch from the
        <router-link to="/code"> Arduino code </router-link>tab
      </li>
      <li>
        Install the <strong>CAN</strong> library by
        <a href="https://github.com/sandeepmistry/arduino-CAN"
          >Sandeep Mistry</a
        >
        (via Arduino Library Manager)
      </li>
      <li>Paste the code into Arduino IDE</li>
      <li>Connect your Arduino Uno via USB</li>
      <li>Select <strong>Board: Arduino Uno</strong> and the correct port</li>
      <li>Click <strong>Upload</strong></li>
      <li>Open Serial Monitor and set baud rate to <strong>250000</strong></li>
    </ol>

    <h2>Step 3: Connect MCP2515 to Vehicle CAN Bus</h2>
    <p>
      <strong>Warning:</strong> Always verify your vehicle's OBD-II pinout
      before connecting. Incorrect wiring can damage your vehicle's electronics.
    </p>

    <h3>Standard OBD-II CAN Bus Pinout:</h3>
    <table class="wiring-table">
      <thead>
        <tr>
          <th>CAN Bus Type</th>
          <th>MCP2515 Pin</th>
          <th>OBD-II Pin</th>
          <th>Speed</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td rowspan="2"><strong>High Speed CAN</strong></td>
          <td>CAN-H</td>
          <td>Pin 6</td>
          <td rowspan="2">500 kbps</td>
        </tr>
        <tr>
          <td>CAN-L</td>
          <td>Pin 14</td>
        </tr>
        <tr>
          <td rowspan="2"><strong>Medium Speed CAN</strong></td>
          <td>CAN-H</td>
          <td>Pin 3</td>
          <td rowspan="2">125 kbps</td>
        </tr>
        <tr>
          <td>CAN-L</td>
          <td>Pin 11</td>
        </tr>
      </tbody>
    </table>

    <p class="note">
      <strong>Note:</strong> Most modern vehicles (2008+) use high-speed CAN on
      pins 6 and 14. Some vehicles may use different pins or have multiple CAN
      buses. Consult your vehicle's service manual or check online resources for
      your specific make and model.
    </p>

    <h2>Step 4: Configure MCP2515 Settings</h2>
    <p>
      The Arduino sketch supports both 8 MHz and 16 MHz crystal configurations:
    </p>
    <ul>
      <li>
        <strong>8 MHz crystal:</strong> Use <code>125 kbps</code> or
        <code>500 kbps</code> baud rate
      </li>
      <li>
        <strong>16 MHz crystal:</strong> Use <code>125 kbps</code> or
        <code>500 kbps</code> baud rate
      </li>
    </ul>
    <p>
      The default configuration in <code>Arduino code</code> is optimized for
      <strong>8 MHz @ 125 kbps</strong>.
    </p>

    <h2>Step 5: Test Connection</h2>
    <ol>
      <li>Power on your vehicle (ignition on, engine can be off)</li>
      <li>Connect Arduino to your computer via USB</li>
      <li>Open this web interface</li>
      <li>Click <strong>"Connect Serial"</strong> button</li>
      <li>Select the Arduino's COM port from the list</li>
      <li>You should start seeing CAN messages in the Serial Output window</li>
    </ol>

    <h2>Troubleshooting</h2>
    <div class="troubleshooting">
      <h3>No CAN messages received</h3>
      <ul>
        <li>Check all wiring connections (especially GND)</li>
        <li>Verify crystal frequency setting in the sketch</li>
        <li>Ensure vehicle is powered on (ignition in ACC or ON position)</li>
        <li>Try different baud rate settings (125 kbps or 500 kbps)</li>
        <li>Check CAN-H and CAN-L connections are not reversed</li>
      </ul>

      <h3>"No ACK from bus" errors when sending</h3>
      <ul>
        <li>Normal for isolated devices (head units on desk)</li>
        <li>
          Vehicle needs to be in specific state to accept certain messages
        </li>
        <li>Try sending messages while CAN bus is active with traffic</li>
        <li>Some CAN IDs are read-only and won't accept messages</li>
      </ul>

      <h3>Arduino not detected</h3>
      <ul>
        <li>Install CH340 or FTDI drivers (depending on your Arduino clone)</li>
        <li>Try different USB cable (some are power-only)</li>
        <li>
          Check Device Manager (Windows) or
          <code>ls /dev/tty*</code> (Mac/Linux)
        </li>
      </ul>
    </div>

    <p class="warning">
      <strong>Safety Warning:</strong> This tool is for educational and
      diagnostic purposes only. Do not send arbitrary CAN messages while
      driving. Improper use can interfere with vehicle safety systems. Always
      test in a safe, stationary environment.
    </p>
  </section>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Build Your Own CAN Bus Sniffer - Hardware Guide',
  ogTitle: 'Build Your Own CAN Bus Sniffer - DIY Hardware Guide',
  description:
    'Learn how to create a CAN bus sniffer using affordable hardware. Step-by-step guide on setting up a CAN interface, wiring, and capturing vehicle data for analysis.',
  ogDescription:
    'Discover how to build a custom CAN bus sniffing device. A detailed guide covering hardware components, wiring, and configuring a CAN interface for real-time data analysis.',
  ogImage: '/images/can-decoder-preview.webp',
  twitterCard: 'summary_large_image',
  keywords:
    'CAN bus sniffer, DIY CAN interface, CAN hardware, vehicle diagnostics, automotive hacking, OBD2 CAN analysis, CAN bus monitoring',
});
</script>

<style lang="scss" scoped>
@use '@/assets/css/_mixins.scss' as *;

.main {
  max-width: 1200px;
  margin: 0 auto 20px auto;

  &-title {
    margin-top: 0;
  }

  h2 {
    margin-top: 2rem;
    margin-bottom: 1rem;
    color: var(--color-primary);
    border-bottom: 2px solid var(--bg-color-light);
    padding-bottom: 0.5rem;
  }

  h3 {
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
    color: var(--text-color);
  }

  .arduino-img {
    max-width: 100%;
    margin: 2rem 0;
  }

  code {
    background: var(--bg-color-medium);
    padding: 2px 6px;
    border-radius: 3px;
    font-family: monospace;
    color: var(--color-primary);
  }

  .wiring-table {
    width: 100%;
    border-collapse: collapse;
    margin: 1rem 0;
    background: var(--bg-color-medium);
    border-radius: 8px;
    overflow: hidden;

    @include for-mobile {
      font-size: 0.9rem;
    }

    thead {
      background: var(--color-primary);
      color: var(--bg-color);

      th {
        padding: 12px;
        text-align: left;
        font-weight: 600;
      }
    }

    tbody {
      tr {
        border-bottom: 1px solid var(--bg-color-light);

        &:last-child {
          border-bottom: none;
        }

        &:hover {
          background: var(--bg-color-light);
        }
      }

      td {
        padding: 10px 12px;
      }
    }
  }

  .note {
    background: rgba(33, 150, 243, 0.1);
    border-left: 4px solid #2196f3;
    padding: 1rem;
    margin: 1.5rem 0;
    border-radius: 4px;
    line-height: 1.6;
  }

  .warning {
    background: rgba(255, 152, 0, 0.1);
    border-left: 4px solid #ff9800;
    padding: 1rem;
    margin: 2rem 0;
    border-radius: 4px;
    line-height: 1.6;
    font-weight: 500;
  }

  .troubleshooting {
    background: var(--bg-color-medium);
    padding: 1.5rem;
    border-radius: 8px;
    margin: 1rem 0;

    h3 {
      color: var(--color-primary);
      margin-top: 1rem;

      &:first-child {
        margin-top: 0;
      }
    }

    ul {
      margin-bottom: 1.5rem;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  ol,
  ul {
    line-height: 1.8;
    margin: 1rem 0;

    li {
      margin: 0.5rem 0;
    }
  }
}
</style>
