export default function (data) {
  const output = useState('output');

  // Keep last 50 messages for better debug visibility
  if (output.value.length > 50) {
    output.value.shift();
  }
  output.value.push(data);
}
