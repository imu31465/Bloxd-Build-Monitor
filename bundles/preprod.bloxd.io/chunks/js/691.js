export const id = 691;
export const ids = [691];
export const modules = {
  65808: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      applyLightFoOffset: () => WF,
      getFloatingOriginOffset: () => oF,
      lightFoVersion: () => vF,
      wrapRenderableForFO: () => tF
    });
    var HF = pF(55150);

    function oF(FF) {
      const jF = FF.camera;
      if (!jF) return {
        x: 0,
        y: 0,
        z: 0
      };
      const pF = jF.worldMatrix;
      return {
        x: pF[12],
        y: pF[13],
        z: pF[14]
      }
    }

    function vF(FF) {
      return FF.camera ? FF.camera.worldMatrixVersion : 0
    }

    function WF(FF, jF) {
      const pF = jF.camera?.worldMatrix;
      if (!pF) return;
      const oF = pF[12],
        vF = pF[13],
        WF = pF[14];
      let tF = 0;
      for (const KF of jF.lights) {
        if (tF >= HF.c) break;
        if (!KF._writeLightUbo) continue;
        const jF = 4 + 16 * tF,
          pF = FF[jF + 3];
        if (0 === pF || 2 === pF) {
          const pF = KF.worldMatrix;
          FF[jF] = pF[12] - oF, FF[jF + 1] = pF[13] - vF, FF[jF + 2] = pF[14] - WF
        }
        tF++
      }
    }

    function tF(FF, jF, pF) {
      let HF = -1;
      return () => {
        const oF = jF.camera ? jF.camera.worldMatrixVersion : -1;
        oF !== HF && (pF(), HF = oF), FF()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);