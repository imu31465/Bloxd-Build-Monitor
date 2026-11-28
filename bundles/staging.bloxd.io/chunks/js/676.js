export const id = 676;
export const ids = [676];
export const modules = {
  64739: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      applyLightFoOffset: () => Wt,
      getFloatingOriginOffset: () => qt,
      lightFoVersion: () => Kt,
      wrapRenderableForFO: () => Dt
    });
    var dt = bt(54104);

    function qt(tt) {
      const jt = tt.camera;
      if (!jt) return {
        x: 0,
        y: 0,
        z: 0
      };
      const bt = jt.worldMatrix;
      return {
        x: bt[12],
        y: bt[13],
        z: bt[14]
      }
    }

    function Kt(tt) {
      return tt.camera ? tt.camera.worldMatrixVersion : 0
    }

    function Wt(tt, jt) {
      const bt = jt.camera?.worldMatrix;
      if (!bt) return;
      const qt = bt[12],
        Kt = bt[13],
        Wt = bt[14];
      let Dt = 0;
      for (const Qt of jt.lights) {
        if (Dt >= dt.d) break;
        if (!Qt._writeLightUbo) continue;
        const jt = 4 + 16 * Dt,
          bt = tt[jt + 3];
        if (0 === bt || 2 === bt) {
          const bt = Qt.worldMatrix;
          tt[jt] = bt[12] - qt, tt[jt + 1] = bt[13] - Kt, tt[jt + 2] = bt[14] - Wt
        }
        Dt++
      }
    }

    function Dt(tt, jt, bt) {
      let dt = -1;
      return () => {
        const qt = jt.camera ? jt.camera.worldMatrixVersion : -1;
        qt !== dt && (bt(), dt = qt), tt()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);