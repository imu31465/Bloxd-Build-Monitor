export const id = 711;
export const ids = [711];
export const modules = {
  67273: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      applyLightFoOffset: () => Ys,
      getFloatingOriginOffset: () => Bs,
      lightFoVersion: () => Gs,
      wrapRenderableForFO: () => Xs
    });
    var fs = xs(56655);

    function Bs(ss) {
      const ds = ss.camera;
      if (!ds) return {
        x: 0,
        y: 0,
        z: 0
      };
      const xs = ds.worldMatrix;
      return {
        x: xs[12],
        y: xs[13],
        z: xs[14]
      }
    }

    function Gs(ss) {
      return ss.camera ? ss.camera.worldMatrixVersion : 0
    }

    function Ys(ss, ds) {
      const xs = ds.camera?.worldMatrix;
      if (!xs) return;
      const Bs = xs[12],
        Gs = xs[13],
        Ys = xs[14];
      let Xs = 0;
      for (const rs of ds.lights) {
        if (Xs >= fs.b) break;
        if (!rs._writeLightUbo) continue;
        const ds = 4 + 16 * Xs,
          xs = ss[ds + 3];
        if (0 === xs || 2 === xs) {
          const xs = rs.worldMatrix;
          ss[ds] = xs[12] - Bs, ss[ds + 1] = xs[13] - Gs, ss[ds + 2] = xs[14] - Ys
        }
        Xs++
      }
    }

    function Xs(ss, ds, xs) {
      let fs = -1;
      return () => {
        const Bs = ds.camera ? ds.camera.worldMatrixVersion : -1;
        Bs !== fs && (xs(), fs = Bs), ss()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);