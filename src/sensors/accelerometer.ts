// src/sensors/accelerometer.ts
let accBuffer: number[] = [];
let accChar: BluetoothRemoteGATTCharacteristic | null = null;

const connectAccelerometer = async () => {
  try {
    const device = await navigator.bluetooth.requestDevice({
      filters: [{ services: ['accelerometer_service_uuid'] }], // Beispiel-UUID anpassen
    });
    const server = await device.gatt!.connect();
    const service = await server.getPrimaryService('accelerometer_service_uuid');
    accChar = await service.getCharacteristic('accelerometer_char_uuid');
    accChar.addEventListener('characteristicvaluechanged', (event: any) => {
      const value = new DataView(event.target.value.buffer);
      // x, y, z jeweils float32
      accBuffer.push(value.getFloat32(0, true));
      accBuffer.push(value.getFloat32(4, true));
      accBuffer.push(value.getFloat32(8, true));
    });
    await accChar.startNotifications();
  } catch (err) {
    console.error('Accelerometer connection failed', err);
  }
};

export const getAccelerometerData = async (
  durationMs = 2000
): Promise<Float32Array> => {
  if (!accChar) await connectAccelerometer();
  accBuffer.length = 0;
  await new Promise((resolve) => setTimeout(resolve, durationMs));
  return new Float32Array(accBuffer);
};
