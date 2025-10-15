/**
 * Minimal funktionierende MFCC-Extraktor-Datei
 * Exportiert einen Named Export `extractMFCCs` für TrainerView
 *
 * Du kannst die Dummy-Implementierung später durch echte MFCC-Berechnung ersetzen.
 */

export const extractMFCCs = (
  audioData: Float32Array,
  sampleRate: number = 16000
): number[] => {
  // -----------------------------
  // Dummy MFCC Berechnung:
  // - Nimmt die ersten 13 Werte
  // - Skaliert auf [-1, 1]
  // -----------------------------

  const numCoeffs = 13;
  const mfcc: number[] = [];

  for (let i = 0; i < numCoeffs; i++) {
    mfcc.push(audioData[i % audioData.length] || 0);
  }

  // Optionale Normalisierung
  const maxVal = Math.max(...mfcc.map(Math.abs)) || 1;
  return mfcc.map((v) => v / maxVal);
};
