export const id = 676;
export const ids = [676];
export const modules = {
  64864: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      applyLightFoOffset: () => AX,
      getFloatingOriginOffset: () => aX,
      lightFoVersion: () => nX,
      wrapRenderableForFO: () => oX
    });
    var fX = CX(54120);

    function aX(XX) {
      const RX = XX.camera;
      if (!RX) return {
        x: 0,
        y: 0,
        z: 0
      };
      const CX = RX.worldMatrix;
      return {
        x: CX[12],
        y: CX[13],
        z: CX[14]
      }
    }

    function nX(XX) {
      return XX.camera ? XX.camera.worldMatrixVersion : 0
    }

    function AX(XX, RX) {
      const CX = RX.camera?.worldMatrix;
      if (!CX) return;
      const aX = CX[12],
        nX = CX[13],
        AX = CX[14];
      let oX = 0;
      for (const iX of RX.lights) {
        if (oX >= fX.c) break;
        if (!iX._writeLightUbo) continue;
        const RX = 4 + 16 * oX,
          CX = XX[RX + 3];
        if (0 === CX || 2 === CX) {
          const CX = iX.worldMatrix;
          XX[RX] = CX[12] - aX, XX[RX + 1] = CX[13] - nX, XX[RX + 2] = CX[14] - AX
        }
        oX++
      }
    }

    function oX(XX, RX, CX) {
      let fX = -1;
      return () => {
        const aX = RX.camera ? RX.camera.worldMatrixVersion : -1;
        aX !== fX && (CX(), fX = aX), XX()
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);