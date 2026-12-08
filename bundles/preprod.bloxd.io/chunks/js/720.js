export const id = 720;
export const ids = [720];
export const modules = {
  68335: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      applyLightFoOffset: () => SP,
      getFloatingOriginOffset: () => fP,
      lightFoVersion: () => sP,
      wrapRenderableForFO: () => GP
    });
    var AP = RP(57790);

    function fP(PP) {
      const JP = PP.camera;
      if (!JP) return {
        x: 0,
        y: 0,
        z: 0
      };
      const RP = JP.worldMatrix;
      return {
        x: RP[12],
        y: RP[13],
        z: RP[14]
      }
    }

    function sP(PP) {
      return PP.camera ? PP.camera.worldMatrixVersion : 0
    }

    function SP(PP, JP) {
      const RP = JP.camera?.worldMatrix;
      if (!RP) return;
      const fP = RP[12],
        sP = RP[13],
        SP = RP[14];
      let GP = 0;
      for (const lP of JP.lights) {
        if (GP >= AP.d) break;
        if (!lP._writeLightUbo) continue;
        const JP = 4 + 16 * GP,
          RP = PP[JP + 3];
        if (0 === RP || 2 === RP) {
          const RP = lP.worldMatrix;
          PP[JP] = RP[12] - fP, PP[JP + 1] = RP[13] - sP, PP[JP + 2] = RP[14] - SP
        }
        GP++
      }
    }

    function GP(PP, JP, RP) {
      let AP = -1;
      return () => {
        const fP = JP.camera ? JP.camera.worldMatrixVersion : -1;
        fP !== AP && (RP(), AP = fP), PP()
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);