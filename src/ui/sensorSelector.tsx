import React, { useState } from 'react';

interface Props {
  onChange: (sensorType: 'accelerometer' | 'audio') => void;
}

export const SensorSelector: React.FC<Props> = ({ onChange }) => {
  const [sensorType, setSensorType] = useState<'accelerometer' | 'audio'>('accelerometer');

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = event.target.value as 'accelerometer' | 'audio';
    setSensorType(selected);
    onChange(selected);
  };

  return (
    <div>
      <label>Sensor: </label>
      <select value={sensorType} onChange={handleChange}>
        <option value="accelerometer">Accelerometer</option>
        <option value="audio">Audio (micro:bit V2)</option>
      </select>
    </div>
  );
};
