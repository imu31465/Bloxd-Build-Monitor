export const id = 724;
export const ids = [724];
export const modules = {
  68643: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      applyLightFoOffset: () => uN,
      getFloatingOriginOffset: () => ON,
      lightFoVersion: () => VN,
      wrapRenderableForFO: () => KN
    });
    var tN = eN(57985);

    function ON(NN) {
      const nN = NN.camera;
      if (!nN) return {
        x: 0,
        y: 0,
        z: 0
      };
      const eN = nN.worldMatrix;
      return {
        x: eN[12],
        y: eN[13],
        z: eN[14]
      }
    }

    function VN(NN) {
      return NN.camera ? NN.camera.worldMatrixVersion : 0
    }

    function uN(NN, nN) {
      const eN = nN.camera?.worldMatrix;
      if (!eN) return;
      const ON = eN[12],
        VN = eN[13],
        uN = eN[14];
      let KN = 0;
      for (const HN of nN.lights) {
        if (KN >= tN.e) break;
        if (!HN._writeLightUbo) continue;
        const nN = 4 + 16 * KN,
          eN = NN[nN + 3];
        if (0 === eN || 2 === eN) {
          const eN = HN.worldMatrix;
          NN[nN] = eN[12] - ON, NN[nN + 1] = eN[13] - VN, NN[nN + 2] = eN[14] - uN
        }
        KN++
      }
    }

    function KN(NN, nN, eN) {
      let tN = -1;
      return () => {
        const ON = nN.camera ? nN.camera.worldMatrixVersion : -1;
        ON !== tN && (eN(), tN = ON), NN()
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);