export const id = 676;
export const ids = [676];
export const modules = {
  64960: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      applyLightFoOffset: () => WJ,
      getFloatingOriginOffset: () => sJ,
      lightFoVersion: () => nJ,
      wrapRenderableForFO: () => PJ
    });
    var eJ = cJ(54314);

    function sJ(JJ) {
      const ZJ = JJ.camera;
      if (!ZJ) return {
        x: 0,
        y: 0,
        z: 0
      };
      const cJ = ZJ.worldMatrix;
      return {
        x: cJ[12],
        y: cJ[13],
        z: cJ[14]
      }
    }

    function nJ(JJ) {
      return JJ.camera ? JJ.camera.worldMatrixVersion : 0
    }

    function WJ(JJ, ZJ) {
      const cJ = ZJ.camera?.worldMatrix;
      if (!cJ) return;
      const sJ = cJ[12],
        nJ = cJ[13],
        WJ = cJ[14];
      let PJ = 0;
      for (const xJ of ZJ.lights) {
        if (PJ >= eJ.e) break;
        if (!xJ._writeLightUbo) continue;
        const ZJ = 4 + 16 * PJ,
          cJ = JJ[ZJ + 3];
        if (0 === cJ || 2 === cJ) {
          const cJ = xJ.worldMatrix;
          JJ[ZJ] = cJ[12] - sJ, JJ[ZJ + 1] = cJ[13] - nJ, JJ[ZJ + 2] = cJ[14] - WJ
        }
        PJ++
      }
    }

    function PJ(JJ, ZJ, cJ) {
      let eJ = -1;
      return () => {
        const sJ = ZJ.camera ? ZJ.camera.worldMatrixVersion : -1;
        sJ !== eJ && (cJ(), eJ = sJ), JJ()
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);