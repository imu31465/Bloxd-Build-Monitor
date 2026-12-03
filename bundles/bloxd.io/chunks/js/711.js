export const id = 711;
export const ids = [711];
export const modules = {
  67417: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      applyLightFoOffset: () => pU,
      getFloatingOriginOffset: () => aU,
      lightFoVersion: () => gU,
      wrapRenderableForFO: () => nU
    });
    var tU = FU(56811);

    function aU(UU) {
      const uU = UU.camera;
      if (!uU) return {
        x: 0,
        y: 0,
        z: 0
      };
      const FU = uU.worldMatrix;
      return {
        x: FU[12],
        y: FU[13],
        z: FU[14]
      }
    }

    function gU(UU) {
      return UU.camera ? UU.camera.worldMatrixVersion : 0
    }

    function pU(UU, uU) {
      const FU = uU.camera?.worldMatrix;
      if (!FU) return;
      const aU = FU[12],
        gU = FU[13],
        pU = FU[14];
      let nU = 0;
      for (const NU of uU.lights) {
        if (nU >= tU.b) break;
        if (!NU._writeLightUbo) continue;
        const uU = 4 + 16 * nU,
          FU = UU[uU + 3];
        if (0 === FU || 2 === FU) {
          const FU = NU.worldMatrix;
          UU[uU] = FU[12] - aU, UU[uU + 1] = FU[13] - gU, UU[uU + 2] = FU[14] - pU
        }
        nU++
      }
    }

    function nU(UU, uU, FU) {
      let tU = -1;
      return () => {
        const aU = uU.camera ? uU.camera.worldMatrixVersion : -1;
        aU !== tU && (FU(), tU = aU), UU()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);