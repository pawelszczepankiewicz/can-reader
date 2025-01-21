import { ref, onUnmounted } from 'vue';

const worker = ref<Worker | null>(null);
const currentOutput = ref<string>('');
const isConnected = ref(false);
const error = ref<string | null>(null);
let port: any = null;
let reader: any = null;

export const useSerialWorker = () => {
  const initializeWorker = () => {
    if (process.client && !worker.value) {
      worker.value = new Worker('/serialWorker.js');

      worker.value.onmessage = (e) => {
        console.log('Main thread received:', e.data);
        if (e.data.type === 'data') {
          currentOutput.value = e.data.value;
        }
      };

      worker.value.onerror = (e) => {
        console.error('Worker error:', e);
        error.value = e.message;
        isConnected.value = false;
      };
    }
  };

  const connectToArduino = async () => {
    try {
      if (!worker.value) {
        initializeWorker();
      }

      if (!port) {
        port = await navigator.serial.requestPort();
        await port.open({ baudRate: 250000 });
        isConnected.value = true;
        error.value = null;

        printToOutput('Connected, waiting for data.');

        const decoder = new TextDecoder('utf-8');
        let buffer = '';
        reader = port.readable.getReader();

        console.log('Starting read loop.');

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          const decodedData = decoder.decode(value);

          buffer += decodedData;
          let lines = buffer.split('\r\n');
          buffer = lines.pop();

          for (const line of lines) {
            // console.log('Sending to worker:', line);
            worker.value?.postMessage({
              type: 'data',
              value: line,
            });
          }
        }
      }
    } catch (err: any) {
      console.error('Connection error:', err);
      printToOutput(`Error: ${err.message}`);
      error.value = err.message;
      isConnected.value = false;
    }
  };

  const disconnect = async () => {
    if (reader) {
      await reader.cancel();
      reader = null;
    }
    if (port) {
      await port.close();
      port = null;
    }
    isConnected.value = false;
    printToOutput('Disconnected from device.');
  };

  onUnmounted(() => {
    disconnect();
    if (worker.value) {
      worker.value.terminate();
      worker.value = null;
    }
  });

  return {
    currentOutput,
    isConnected,
    error,
    connectToArduino,
    disconnect,
  };
};
