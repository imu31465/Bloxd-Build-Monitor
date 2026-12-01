export const id = 691;
export const ids = [691];
export const modules = {
  66093: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      applyLightFoOffset: () => Ne,
      getFloatingOriginOffset: () => fe,
      lightFoVersion: () => Ee,
      wrapRenderableForFO: () => Qe
    });
    var Be = Pe(55412);

    function fe(ee) {
      const Me = ee.camera;
      if (!Me) return {
        x: 0,
        y: 0,
        z: 0
      };
      const Pe = Me.worldMatrix;
      return {
        x: Pe[12],
        y: Pe[13],
        z: Pe[14]
      }
    }

    function Ee(ee) {
      return ee.camera ? ee.camera.worldMatrixVersion : 0
    }

    function Ne(ee, Me) {
      const Pe = Me.camera?.worldMatrix;
      if (!Pe) return;
      const fe = Pe[12],
        Ee = Pe[13],
        Ne = Pe[14];
      let Qe = 0;
      for (const Fe of Me.lights) {
        if (Qe >= Be.b) break;
        if (!Fe._writeLightUbo) continue;
        const Me = 4 + 16 * Qe,
          Pe = ee[Me + 3];
        if (0 === Pe || 2 === Pe) {
          const Pe = Fe.worldMatrix;
          ee[Me] = Pe[12] - fe, ee[Me + 1] = Pe[13] - Ee, ee[Me + 2] = Pe[14] - Ne
        }
        Qe++
      }
    }

    function Qe(ee, Me, Pe) {
      let Be = -1;
      return () => {
        const fe = Me.camera ? Me.camera.worldMatrixVersion : -1;
        fe !== Be && (Pe(), Be = fe), ee()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);