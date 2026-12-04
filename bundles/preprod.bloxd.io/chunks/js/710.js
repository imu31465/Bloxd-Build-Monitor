export const id = 710;
export const ids = [710];
export const modules = {
  67140: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      applyLightFoOffset: () => uF,
      getFloatingOriginOffset: () => sF,
      lightFoVersion: () => AF,
      wrapRenderableForFO: () => iF
    });
    var KF = IF(56570);

    function sF(FF) {
      const cF = FF.camera;
      if (!cF) return {
        x: 0,
        y: 0,
        z: 0
      };
      const IF = cF.worldMatrix;
      return {
        x: IF[12],
        y: IF[13],
        z: IF[14]
      }
    }

    function AF(FF) {
      return FF.camera ? FF.camera.worldMatrixVersion : 0
    }

    function uF(FF, cF) {
      const IF = cF.camera?.worldMatrix;
      if (!IF) return;
      const sF = IF[12],
        AF = IF[13],
        uF = IF[14];
      let iF = 0;
      for (const bF of cF.lights) {
        if (iF >= KF.c) break;
        if (!bF._writeLightUbo) continue;
        const cF = 4 + 16 * iF,
          IF = FF[cF + 3];
        if (0 === IF || 2 === IF) {
          const IF = bF.worldMatrix;
          FF[cF] = IF[12] - sF, FF[cF + 1] = IF[13] - AF, FF[cF + 2] = IF[14] - uF
        }
        iF++
      }
    }

    function iF(FF, cF, IF) {
      let KF = -1;
      return () => {
        const sF = cF.camera ? cF.camera.worldMatrixVersion : -1;
        sF !== KF && (IF(), KF = sF), FF()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);