// src/sensors/manager.ts
import { getAccelerometerData } from './accelerometer';
import { getAudioData, startAudioCapture } from './audio';

export type SensorType = 'accelerometer' | 'audio';

export const getSensorData = async (
  type: SensorType,
  durationMs = 2000
): Promise<Float32Array> => {
  if (type === 'accelerometer') {
    return getAccelerometerData(durationMs);
  } else if (type === 'audio') {
    return getAudioData(durationMs);
  } else {
    throw new Error(`Unknown sensor type: ${type}`);
  }
};

export const initSensor = async (type: SensorType) => {
  if (type === 'audio') {
    await startAudioCapture();
  }
};
