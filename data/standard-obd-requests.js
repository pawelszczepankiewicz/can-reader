export default [
  {
    pid: '03',
    dataBytesReturned: 1,
    description: 'Calculated engine load',
    min: 0,
    max: 100,
    units: '%',
    dataString: '7DF,0,0,01,04',
    formulaDescription:
      'The response returns a single byte (A) representing the calculated engine load. The formula to convert this to a percentage is: (A * 100) / 255.',
    formulaFunction: (a) => (a * 100) / 255,
  },
];
