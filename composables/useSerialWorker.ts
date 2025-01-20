self.onmessage = async function (e) {
  console.log('Worker received:', e.data); // Debug log
  if (e.data.type === 'data') {
    const data = e.data.value;
    console.log('Worker processing:', data); // Debug log
    self.postMessage({
      type: 'data',
      value: data.trim(),
    });
  }
};

// composables/useSerialWorker.ts
export const useSerialWorker = () => {
  const worker = ref<Worker | null>(null);
  const currentOutput = ref<string>('');
  const isConnected = ref(false);
  const error = ref<string | null>(null);
  let port: any = null;
  let reader: any = null;

  const initializeWorker = () => {
    if (process.client) {
      worker.value = new Worker('/serialWorker.js');

      worker.value.onmessage = (e) => {
        console.log('Main thread received:', e.data); // Debug log
        if (e.data.type === 'data') {
          currentOutput.value = e.data.value;
          console.log('Updated currentOutput:', currentOutput.value); // Debug log
        }
      };

      worker.value.onerror = (e) => {
        console.error('Worker error:', e); // Debug log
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

      port = await navigator.serial.requestPort();
      await port.open({ baudRate: 250000 });
      isConnected.value = true;
      error.value = null;

      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      reader = port.readable.getReader();

      console.log('Starting read loop'); // Debug log

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const decodedData = decoder.decode(value);
        console.log('Received raw data:', decodedData); // Debug log

        buffer += decodedData;
        let lines = buffer.split('\r\n');
        buffer = lines.pop();

        for (const line of lines) {
          console.log('Sending to worker:', line); // Debug log
          worker.value?.postMessage({
            type: 'data',
            value: line,
          });
        }
      }
    } catch (err: any) {
      console.error('Connection error:', err); // Debug log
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
