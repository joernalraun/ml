// src/data/trainingSamples.ts
export interface TrainingSample {
  label: string;
  features: number[];
  sensorType: 'accelerometer' | 'audio';
}

const samples: TrainingSample[] = [];

export const addTrainingSample = (
  label: string,
  features: number[],
  sensorType: 'accelerometer' | 'audio'
) => {
  samples.push({ label, features, sensorType });
};

export const getTrainingSamples = () => [...samples];
