// src/ui/trainer.tsx
import React, { useEffect, useRef, useState } from 'react';
import { getSensorData, SensorType, initSensor } from '../sensors/manager';
import { addTrainingSample } from '../data/trainingSamples';

const smoothArray = (data: Float32Array, windowSize = 5) => {
  const smoothed: number[] = [];
  for (let i = 0; i < data.length; i++) {
    let sum = 0;
    let count = 0;
    for (let j = i - Math.floor(windowSize / 2); j <= i + Math.floor(windowSize / 2); j++) {
      if (j >= 0 && j < data.length) {
        sum += data[j];
        count++;
      }
    }
    smoothed.push(sum / count);
  }
  return smoothed;
};

export const TrainerView = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [sensorType, setSensorType] = useState<SensorType>('accelerometer');
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const renderLoop = async () => {
      if (!running) return;
      const data = await getSensorData(sensorType, 200);
      const smoothed = smoothArray(data);
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
        ctx.strokeStyle = sensorType === 'audio' ? 'hotpink' : 'black';
        const step = canvas.width / smoothed.length;
        smoothed.forEach((v, i) => {
          const x = i * step;
          const y = canvas.height / 2 - v * 50;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }
      requestAnimationFrame(renderLoop);
    };
    initSensor(sensorType);
    setRunning(true);
    renderLoop();
    return () => setRunning(false);
  }, [sensorType]);

  const handleAddSample = async (label: string) => {
    const data = await getSensorData(sensorType, 500);
    addTrainingSample(label, Array.from(data), sensorType);
    alert(`Sample added for label "${label}"`);
  };

  return (
    <div style={{ padding: 10 }}>
      <h3>Trainer</h3>
      <div>
        <button onClick={() => setSensorType('accelerometer')}>Accelerometer</button>
        <button onClick={() => setSensorType('audio')}>Audio</button>
      </div>
      <canvas ref={canvasRef} width={600} height={100} style={{ border: '1px solid black', marginTop: 10 }} />
      <div style={{ marginTop: 10 }}>
        <button onClick={() => handleAddSample('class1')}>Add Sample Class 1</button>
        <button onClick={() => handleAddSample('class2')}>Add Sample Class 2</button>
      </div>
    </div>
  );
};
