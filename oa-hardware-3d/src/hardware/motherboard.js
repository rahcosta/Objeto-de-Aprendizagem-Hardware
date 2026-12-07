import * as THREE from 'three';

export function buildMotherboard(materials) {
  const group = new THREE.Group();
  group.name = 'PlacaMae';
  group.userData.partId = 'placa-mae';

  // PCB verde principal (1.12 x 1.36 x 0.045)
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.36, 0.045), materials.pcb);
  pcb.castShadow = true;
  pcb.receiveShadow = true;
  group.add(pcb);

  // Bloco I/O Traseiro (-X = -0.56 local)
  const ioBlock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.56, 0.14), materials.darkPlastic);
  ioBlock.position.set(-0.54, 0.34, 0.09);
  ioBlock.castShadow = true;
  group.add(ioBlock);

  // Portas coloridas na traseira do bloco I/O (visíveis quando olhamos por trás)
  const audioColors = [0x22c55e, 0x3b82f6, 0xec4899];
  audioColors.forEach((col, i) => {
    const jack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.02, 10),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 })
    );
    jack.rotation.z = Math.PI / 2;
    jack.position.set(-0.625, 0.52, 0.05 + i * 0.036);
    group.add(jack);
  });

  // 2 blocos USB azuis
  const usbMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 });
  for (let i = 0; i < 2; i++) {
    const usb = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.065), usbMat);
    usb.position.set(-0.625, 0.38 - i * 0.10, 0.09);
    group.add(usb);
  }

  // Saída HDMI da Placa-Mãe (usada para demonstrar o "Erro Clássico")
  const moboHdmi = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.045, 0.085),
    materials.aluminumDark
  );
  moboHdmi.position.set(-0.625, 0.16, 0.09);
  group.add(moboHdmi);

  // Dissipadores VRM prateados em L ao redor do soquete
  const vrmLeft = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.42, 0.11), materials.aluminum);
  vrmLeft.position.set(-0.36, 0.32, 0.075);
  vrmLeft.castShadow = true;
  const vrmTop = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.11), materials.aluminum);
  vrmTop.position.set(-0.18, 0.56, 0.075);
  vrmTop.castShadow = true;
  group.add(vrmLeft, vrmTop);

  // Dissipador do Chipset (canto inferior direito)
  const chipset = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.06), materials.aluminum);
  chipset.position.set(0.32, -0.40, 0.052);
  chipset.castShadow = true;
  group.add(chipset);
  const chipsetGroove = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.015), materials.aluminumDark);
  chipsetGroove.position.set(0.32, -0.40, 0.085);
  group.add(chipsetGroove);

  // Base do Soquete da CPU (em x_local = -0.07, y_local = 0.28 -> world pcRoot (-0.54, 1.62))
  const socketFrame = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.03), materials.aluminum);
  socketFrame.position.set(-0.07, 0.28, 0.035);
  group.add(socketFrame);

  const socketPad = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.21, 0.032), materials.darkPlastic);
  socketPad.position.set(-0.07, 0.28, 0.038);
  group.add(socketPad);

  // Alavanca lateral do soquete
  const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.30, 8), materials.aluminum);
  lever.position.set(0.10, 0.28, 0.055);
  group.add(lever);

  // Triângulo dourado indicador no canto inferior esquerdo do soquete
  const triShape = new THREE.Shape();
  triShape.moveTo(0, 0);
  triShape.lineTo(0.055, 0);
  triShape.lineTo(0, 0.055);
  triShape.closePath();
  const triGeo = new THREE.ExtrudeGeometry(triShape, { depth: 0.012, bevelEnabled: false });
  const socketTriangle = new THREE.Mesh(
    triGeo,
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xeab308,
      emissiveIntensity: 0.55,
      roughness: 0.3
    })
  );
  socketTriangle.position.set(-0.22, 0.13, 0.045);
  group.add(socketTriangle);

  // 4 Slots DIMM de Memória RAM (x_local: 0.29, 0.36, 0.43, 0.50 -> slots 1, 2, 3, 4)
  const slotGeo = new THREE.BoxGeometry(0.032, 0.44, 0.04);
  for (let i = 0; i < 4; i++) {
    const mat = i % 2 === 1 ? materials.slotGrey : materials.darkPlastic;
    const slot = new THREE.Mesh(slotGeo, mat);
    slot.position.set(0.29 + i * 0.068, 0.28, 0.042);
    group.add(slot);
  }

  // Conector 24 pinos na borda direita
  const atx24 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.06), materials.slotGrey);
  atx24.position.set(0.51, 0.16, 0.05);
  group.add(atx24);

  // Conector 8 pinos no topo esquerdo
  const cpu8 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.06, 0.06), materials.darkPlastic);
  cpu8.position.set(-0.40, 0.60, 0.05);
  group.add(cpu8);

  // Slot M.2 conector (à esquerda do SSD)
  const m2Connector = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.10, 0.03), materials.darkPlastic);
  m2Connector.position.set(-0.20, -0.05, 0.038);
  group.add(m2Connector);

  // Slot PCIe x16 principal (para GPU)
  const pcieMain = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.042), materials.aluminum);
  pcieMain.position.set(-0.18, -0.27, 0.042);
  group.add(pcieMain);

  // Slot PCIe secundário
  const pcieSec = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.035, 0.035), materials.darkPlastic);
  pcieSec.position.set(-0.22, -0.50, 0.038);
  group.add(pcieSec);

  // Pequenos capacitores cilíndricos perto da CPU/I/O para silhueta autêntica
  const capGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.04, 8);
  capGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 5; i++) {
    const cap = new THREE.Mesh(capGeo, materials.darkPlastic);
    cap.position.set(-0.26, 0.08 + i * 0.075, 0.04);
    group.add(cap);
  }

  const basePosition = new THREE.Vector3(-0.47, 1.34, -0.255);
  group.position.copy(basePosition);

  return {
    group,
    basePosition,
    moboPortWorldOffset: new THREE.Vector3(-0.635, 0.16, 0.09),
    labelAnchor: new THREE.Vector3(0.32, -0.46, 0.14)
  };
}
