export const id = 720;
export const ids = [720];
export const modules = {
  68272: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      applyLightFoOffset: () => Re,
      getFloatingOriginOffset: () => Me,
      lightFoVersion: () => ae,
      wrapRenderableForFO: () => ne
    });
    var le = je(57554);

    function Me(ee) {
      const Qe = ee.camera;
      if (!Qe) return {
        x: 0,
        y: 0,
        z: 0
      };
      const je = Qe.worldMatrix;
      return {
        x: je[12],
        y: je[13],
        z: je[14]
      }
    }

    function ae(ee) {
      return ee.camera ? ee.camera.worldMatrixVersion : 0
    }

    function Re(ee, Qe) {
      const je = Qe.camera?.worldMatrix;
      if (!je) return;
      const Me = je[12],
        ae = je[13],
        Re = je[14];
      let ne = 0;
      for (const Ye of Qe.lights) {
        if (ne >= le.e) break;
        if (!Ye._writeLightUbo) continue;
        const Qe = 4 + 16 * ne,
          je = ee[Qe + 3];
        if (0 === je || 2 === je) {
          const je = Ye.worldMatrix;
          ee[Qe] = je[12] - Me, ee[Qe + 1] = je[13] - ae, ee[Qe + 2] = je[14] - Re
        }
        ne++
      }
    }

    function ne(ee, Qe, je) {
      let le = -1;
      return () => {
        const Me = Qe.camera ? Qe.camera.worldMatrixVersion : -1;
        Me !== le && (je(), le = Me), ee()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);