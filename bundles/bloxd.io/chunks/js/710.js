export const id = 710;
export const ids = [710];
export const modules = {
  67390: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      applyLightFoOffset: () => bs,
      getFloatingOriginOffset: () => as,
      lightFoVersion: () => Ys,
      wrapRenderableForFO: () => gs
    });
    var Ps = qs(56659);

    function as(ss) {
      const Ms = ss.camera;
      if (!Ms) return {
        x: 0,
        y: 0,
        z: 0
      };
      const qs = Ms.worldMatrix;
      return {
        x: qs[12],
        y: qs[13],
        z: qs[14]
      }
    }

    function Ys(ss) {
      return ss.camera ? ss.camera.worldMatrixVersion : 0
    }

    function bs(ss, Ms) {
      const qs = Ms.camera?.worldMatrix;
      if (!qs) return;
      const as = qs[12],
        Ys = qs[13],
        bs = qs[14];
      let gs = 0;
      for (const vs of Ms.lights) {
        if (gs >= Ps.b) break;
        if (!vs._writeLightUbo) continue;
        const Ms = 4 + 16 * gs,
          qs = ss[Ms + 3];
        if (0 === qs || 2 === qs) {
          const qs = vs.worldMatrix;
          ss[Ms] = qs[12] - as, ss[Ms + 1] = qs[13] - Ys, ss[Ms + 2] = qs[14] - bs
        }
        gs++
      }
    }

    function gs(ss, Ms, qs) {
      let Ps = -1;
      return () => {
        const as = Ms.camera ? Ms.camera.worldMatrixVersion : -1;
        as !== Ps && (qs(), Ps = as), ss()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);