export const id = 724;
export const ids = [724];
export const modules = {
  68526: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      applyLightFoOffset: () => bt,
      getFloatingOriginOffset: () => Rt,
      lightFoVersion: () => At,
      wrapRenderableForFO: () => Ut
    });
    var Lt = ht(57909);

    function Rt(tt) {
      const pt = tt.camera;
      if (!pt) return {
        x: 0,
        y: 0,
        z: 0
      };
      const ht = pt.worldMatrix;
      return {
        x: ht[12],
        y: ht[13],
        z: ht[14]
      }
    }

    function At(tt) {
      return tt.camera ? tt.camera.worldMatrixVersion : 0
    }

    function bt(tt, pt) {
      const ht = pt.camera?.worldMatrix;
      if (!ht) return;
      const Rt = ht[12],
        At = ht[13],
        bt = ht[14];
      let Ut = 0;
      for (const Gt of pt.lights) {
        if (Ut >= Lt.c) break;
        if (!Gt._writeLightUbo) continue;
        const pt = 4 + 16 * Ut,
          ht = tt[pt + 3];
        if (0 === ht || 2 === ht) {
          const ht = Gt.worldMatrix;
          tt[pt] = ht[12] - Rt, tt[pt + 1] = ht[13] - At, tt[pt + 2] = ht[14] - bt
        }
        Ut++
      }
    }

    function Ut(tt, pt, ht) {
      let Lt = -1;
      return () => {
        const Rt = pt.camera ? pt.camera.worldMatrixVersion : -1;
        Rt !== Lt && (ht(), Lt = Rt), tt()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);