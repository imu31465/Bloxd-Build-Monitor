export const id = 711;
export const ids = [711];
export const modules = {
  67174: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      applyLightFoOffset: () => eI,
      getFloatingOriginOffset: () => QI,
      lightFoVersion: () => TI,
      wrapRenderableForFO: () => gI
    });
    var WI = sI(56635);

    function QI(II) {
      const RI = II.camera;
      if (!RI) return {
        x: 0,
        y: 0,
        z: 0
      };
      const sI = RI.worldMatrix;
      return {
        x: sI[12],
        y: sI[13],
        z: sI[14]
      }
    }

    function TI(II) {
      return II.camera ? II.camera.worldMatrixVersion : 0
    }

    function eI(II, RI) {
      const sI = RI.camera?.worldMatrix;
      if (!sI) return;
      const QI = sI[12],
        TI = sI[13],
        eI = sI[14];
      let gI = 0;
      for (const MI of RI.lights) {
        if (gI >= WI.b) break;
        if (!MI._writeLightUbo) continue;
        const RI = 4 + 16 * gI,
          sI = II[RI + 3];
        if (0 === sI || 2 === sI) {
          const sI = MI.worldMatrix;
          II[RI] = sI[12] - QI, II[RI + 1] = sI[13] - TI, II[RI + 2] = sI[14] - eI
        }
        gI++
      }
    }

    function gI(II, RI, sI) {
      let WI = -1;
      return () => {
        const QI = RI.camera ? RI.camera.worldMatrixVersion : -1;
        QI !== WI && (sI(), WI = QI), II()
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);