export default function (data) {
  const output = useState('output');

  if (output.value.length > 3) {
    output.value.shift();
  }
  output.value.push(data);
}
