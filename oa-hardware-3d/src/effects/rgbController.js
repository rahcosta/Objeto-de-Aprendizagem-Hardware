import * as THREE from 'three';

export function createRgbController({
  caseRgbMaterials,
  coolerRgbMaterial,
  ramRgbMaterials,
  gpuRgbMaterial,
  powerRingMat,
  rgbInteriorLight,
  fanRotors
}) {
  const allStripMats = [
    ...caseRgbMaterials,
    coolerRgbMaterial,
    ...ramRgbMaterials,
    gpuRgbMaterial
  ];

  const colorTmp = new THREE.Color();
  let fanSpeed = 1.0;

  function update(dt, elapsed, { pcOn, airflowOn }) {
    const targetSpeed = pcOn ? (airflowOn ? 14.0 : 7.5) : 0.0;
    fanSpeed += (targetSpeed - fanSpeed) * Math.min(1, dt * 4.5);

    if (fanSpeed > 0.02) {
      for (const rotor of fanRotors) {
        rotor.rotation.y -= fanSpeed * dt;
      }
    }

    if (!pcOn) {
      for (const mat of allStripMats) {
        mat.emissiveIntensity += (0.0 - mat.emissiveIntensity) * Math.min(1, dt * 7);
        mat.color.setHex(0x334155);
      }
      powerRingMat.emissiveIntensity += (0.0 - powerRingMat.emissiveIntensity) * Math.min(1, dt * 7);
      rgbInteriorLight.intensity += (0.0 - rgbInteriorLight.intensity) * Math.min(1, dt * 7);
      return;
    }

    powerRingMat.emissiveIntensity = 1.6;
    powerRingMat.color.setHex(0x38bdf8);

    const baseHue = (elapsed * 0.14 + 0.52) % 1;

    allStripMats.forEach((mat, idx) => {
      const hue = (baseHue + idx * 0.09) % 1;
      colorTmp.setHSL(hue, 0.92, 0.56);
      mat.color.copy(colorTmp);
      mat.emissive.copy(colorTmp);
      mat.emissiveIntensity = 1.65;
    });

    colorTmp.setHSL(baseHue, 0.85, 0.55);
    rgbInteriorLight.color.copy(colorTmp);
    rgbInteriorLight.intensity += (1.45 - rgbInteriorLight.intensity) * Math.min(1, dt * 5);
  }

  return { update };
}
