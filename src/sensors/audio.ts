// src/sensors/audio.ts
let audioBuffer: number[] = [];
let mediaStream: MediaStream | null = null;

export const startAudioCapture = async () => {
  if (!mediaStream) {
    mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  }
  const audioContext = new AudioContext();
  const source = audioContext.createMediaStreamSource(mediaStream);
  const processor = audioContext.createScriptProcessor(1024, 1, 1);

  processor.onaudioprocess = (event) => {
    const input = event.inputBuffer.getChannelData(0);
    audioBuffer.push(...input);
    if (audioBuffer.length > 16000) audioBuffer = audioBuffer.slice(-16000); // max 1s
  };

  source.connect(processor);
  processor.connect(audioContext.destination);
};

export const getAudioData = async (durationMs = 2000): Promise<Float32Array> => {
  if (!mediaStream) await startAudioCapture();
  audioBuffer.length = 0;
  await new Promise((resolve) => setTimeout(resolve, durationMs));
  return new Float32Array(audioBuffer);
};
