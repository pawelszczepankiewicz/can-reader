self.onmessage = async function (e) {
  // console.log('Worker received:', e.data);

  if (e.data.type === 'data') {
    const data = e.data.value;
    // console.log('Worker processing:', data);

    self.postMessage({
      type: 'data',
      value: data.trim(),
    });
  }
};
