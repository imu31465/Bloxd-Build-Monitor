export const id = 693;
export const ids = [693];
export const modules = {
  65962: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      applyLightFoOffset: () => IV,
      getFloatingOriginOffset: () => pV,
      lightFoVersion: () => fV,
      wrapRenderableForFO: () => SV
    });
    var tV = PV(55501);

    function pV(VV) {
      const XV = VV.camera;
      if (!XV) return {
        x: 0,
        y: 0,
        z: 0
      };
      const PV = XV.worldMatrix;
      return {
        x: PV[12],
        y: PV[13],
        z: PV[14]
      }
    }

    function fV(VV) {
      return VV.camera ? VV.camera.worldMatrixVersion : 0
    }

    function IV(VV, XV) {
      const PV = XV.camera?.worldMatrix;
      if (!PV) return;
      const pV = PV[12],
        fV = PV[13],
        IV = PV[14];
      let SV = 0;
      for (const gV of XV.lights) {
        if (SV >= tV.b) break;
        if (!gV._writeLightUbo) continue;
        const XV = 4 + 16 * SV,
          PV = VV[XV + 3];
        if (0 === PV || 2 === PV) {
          const PV = gV.worldMatrix;
          VV[XV] = PV[12] - pV, VV[XV + 1] = PV[13] - fV, VV[XV + 2] = PV[14] - IV
        }
        SV++
      }
    }

    function SV(VV, XV, PV) {
      let tV = -1;
      return () => {
        const pV = XV.camera ? XV.camera.worldMatrixVersion : -1;
        pV !== tV && (PV(), tV = pV), VV()
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);