[
  {
    description: 'Monitor status since DTCs cleared',
    dataString: '7DF,0,0,01,01',
    formula:
      'A request for this PID returns 4 bytes of data. The first byte contains two pieces of information: the MIL (Malfunction Indicator Lamp) status and the number of DTCs (Diagnostic Trouble Codes). The remaining bytes are bit-encoded to indicate which readiness monitors are supported and their current status.',
  },
  {
    description: 'Freeze DTC',
    dataString: '7DF,0,0,02,02',
    formula:
      'This PID returns a snapshot of the DTC that was active when the freeze frame was created. The response includes the DTC code and associated data at the time of the fault.',
  },
  {
    description: 'Fuel system status',
    dataString: '7DF,0,0,01,03',
    formula:
      "The response provides the current status of the fuel system. It includes information about the fuel system's loop status (open or closed) and which fuel systems are being used.",
  },
  {
    description: 'Calculated engine load',
    dataString: '7DF,0,0,01,04',
    formula:
      'The response returns a single byte (A) representing the calculated engine load. The formula to convert this to a percentage is: (A * 100) / 255.',
  },
  {
    description: 'Engine coolant temperature',
    dataString: '7DF,0,0,01,05',
    formula:
      'The response returns a single byte (A) representing the engine coolant temperature. The formula to convert this to degrees Celsius is: A - 40.',
  },
  {
    description: 'Short term fuel trim—Bank 1',
    dataString: '7DF,0,0,01,06',
    formula:
      'The response returns a single byte (A) representing the short-term fuel trim for bank 1. The formula to convert this to a percentage is: (A - 128) * 100 / 128.',
  },
  {
    description: 'Long term fuel trim—Bank 1',
    dataString: '7DF,0,0,01,07',
    formula:
      'The response returns a single byte (A) representing the long-term fuel trim for bank 1. The formula to convert this to a percentage is: (A - 128) * 100 / 128.',
  },
  {
    description: 'Short term fuel trim—Bank 2',
    dataString: '7DF,0,0,01,08',
    formula:
      'The response returns a single byte (A) representing the short-term fuel trim for bank 2. The formula to convert this to a percentage is: (A - 128) * 100 / 128.',
  },
  {
    description: 'Long term fuel trim—Bank 2',
    dataString: '7DF,0,0,01,09',
    formula:
      'The response returns a single byte (A) representing the long-term fuel trim for bank 2. The formula to convert this to a percentage is: (A - 128) * 100 / 128.',
  },
  {
    description: 'Fuel pressure',
    dataString: '7DF,0,0,01,0A',
    formula:
      'The response returns a single byte (A) representing the fuel pressure. The formula to convert this to kilopascals is: A * 3.',
  },
  {
    description: 'Intake manifold absolute pressure',
    dataString: '7DF,0,0,01,0B',
    formula:
      'The response returns a single byte (A) representing the intake manifold absolute pressure in kilopascals.',
  },
  {
    description: 'Engine RPM',
    dataString: '7DF,0,0,01,0C',
    formula:
      'The response returns two bytes (A and B) representing the engine RPM. The formula to convert this to revolutions per minute is: ((A * 256) + B) / 4.',
  },
  {
    description: 'Vehicle speed',
    dataString: '7DF,0,0,01,0D',
    formula:
      'The response returns a single byte (A) representing the vehicle speed in kilometers per hour.',
  },
  {
    description: 'Timing advance',
    dataString: '7DF,0,0,01,0E',
    formula:
      'The response returns a single byte (A) representing the timing advance. The formula to convert this to degrees before top dead center is: (A / 2) - 64.',
  },
  {
    description: 'Intake air temperature',
    dataString: '7DF,0,0,01,0F',
    formula:
      'The response returns a single byte (A) representing the intake air temperature. The formula to convert this to degrees Celsius is: A - 40.',
  },
  {
    description: 'Mass air flow sensor (MAF) air flow rate',
    dataString: '7DF,0,0,01,10',
    formula:
      'The response returns two bytes (A and B) representing the MAF sensor air flow rate. The formula to convert this to grams per second is: ((A * 256) + B) / 100.',
  },
  {
    description: 'Throttle position',
    dataString: '7DF,0,0,01,11',
    formula:
      'The response returns a single byte (A) representing the throttle position. The formula to convert this to a percentage is: (A * 100) / 255.',
  },
  {
    description: 'Oxygen sensors present (in 2 banks)',
    dataString: '7DF,0,0,01,13',
    formula:
      "The response returns a single byte (A) where each bit represents the presence of an oxygen sensor in the engine's banks.",
  },
  {
    description: 'Oxygen Sensor 1 (Bank 1)',
    dataString: '7DF,0,0,01,14',
    formula:
      'The response returns two bytes (A and B). A represents the voltage (0 to 1.275 V) and B represents the short-term fuel trim (-100% to 99.2%).',
  },
  {
    description: 'Oxygen Sensor 2 (Bank 1)',
    dataString: '7DF,0,0,01,15',
    formula:
      'The response returns two bytes (A and B). A represents the voltage (0 to 1.275 V) and B represents the short-term fuel trim (-100% to 99.2%).',
  },
  {
    description: 'Oxygen Sensor 1 (Bank 2)',
    dataString: '7DF,0,0,01,16',
    formula:
      'The response returns two bytes (A and B). A represents the voltage (0 to 1.275 V) and B represents the short-term fuel trim (-100% to 99.2%).',
  },
  {
    description: 'Oxygen Sensor 2 (Bank 2)',
    dataString: '7DF,0,0,01,17',
    formula:
      'The response returns two bytes (A and B). A represents the voltage (0 to 1.275 V) and B represents the short-term fuel trim (-100% to 99.2%).',
  },
  {
    description: 'OBD standards this vehicle conforms to',
    dataString: '7DF,0,0,01,1C',
    formula:
      'The response returns a single byte (A) representing the OBD standard, e.g., 1 = OBD-II as defined by CARB.',
  },
  {
    description: 'Fuel Level Input',
    dataString: '7DF,0,0,01,2F',
    formula:
      'The response returns a single byte (A) representing the fuel level as a percentage: (A * 100) / 255.',
  },
  {
    description: 'Absolute Barometric Pressure',
    dataString: '7DF,0,0,01,33',
    formula:
      'The response returns a single byte (A) representing the absolute barometric pressure in kPa.',
  },
  {
    description: 'Control module voltage',
    dataString: '7DF,0,0,01,42',
    formula:
      'The response returns two bytes (A and B) representing the control module voltage. Formula: ((A * 256) + B) / 1000 V.',
  },
  {
    description: 'Relative throttle position',
    dataString: '7DF,0,0,01,45',
    formula:
      'The response returns a single byte (A) representing the relative throttle position as a percentage: (A * 100) / 255.',
  },
  {
    description: 'Ambient air temperature',
    dataString: '7DF,0,0,01,46',
    formula:
      'The response returns a single byte (A) representing the ambient air temperature in Celsius: A - 40.',
  },
  {
    description: 'Accelerator pedal position D',
    dataString: '7DF,0,0,01,49',
    formula:
      'The response returns a single byte (A) representing the accelerator pedal position as a percentage: (A * 100) / 255.',
  },
  {
    description: 'Accelerator pedal position E',
    dataString: '7DF,0,0,01,4A',
    formula:
      'The response returns a single byte (A) representing the accelerator pedal position as a percentage: (A * 100) / 255.',
  },
  {
    description: 'Accelerator pedal position F',
    dataString: '7DF,0,0,01,4B',
    formula:
      'The response returns a single byte (A) representing the accelerator pedal position as a percentage: (A * 100) / 255.',
  },
  {
    description: 'Engine oil temperature',
    dataString: '7DF,0,0,01,5C',
    formula:
      'The response returns a single byte (A) representing the engine oil temperature in Celsius: A - 40.',
  },
  {
    description: 'Fuel injection timing',
    dataString: '7DF,0,0,01,5D',
    formula:
      'The response returns two bytes (A and B) representing the fuel injection timing in degrees: (((A * 256) + B) / 128) - 210.',
  },
  {
    description: 'Engine fuel rate',
    dataString: '7DF,0,0,01,5E',
    formula:
      'The response returns two bytes (A and B) representing the engine fuel rate in liters per hour: ((A * 256) + B) / 20.',
  },
];
