export const id = 710;
export const ids = [710];
export const modules = {
  67259: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      applyLightFoOffset: () => Ps,
      getFloatingOriginOffset: () => os,
      lightFoVersion: () => Es,
      wrapRenderableForFO: () => Os
    });
    var ks = ts(56637);

    function os(ss) {
      const Cs = ss.camera;
      if (!Cs) return {
        x: 0,
        y: 0,
        z: 0
      };
      const ts = Cs.worldMatrix;
      return {
        x: ts[12],
        y: ts[13],
        z: ts[14]
      }
    }

    function Es(ss) {
      return ss.camera ? ss.camera.worldMatrixVersion : 0
    }

    function Ps(ss, Cs) {
      const ts = Cs.camera?.worldMatrix;
      if (!ts) return;
      const os = ts[12],
        Es = ts[13],
        Ps = ts[14];
      let Os = 0;
      for (const zs of Cs.lights) {
        if (Os >= ks.b) break;
        if (!zs._writeLightUbo) continue;
        const Cs = 4 + 16 * Os,
          ts = ss[Cs + 3];
        if (0 === ts || 2 === ts) {
          const ts = zs.worldMatrix;
          ss[Cs] = ts[12] - os, ss[Cs + 1] = ts[13] - Es, ss[Cs + 2] = ts[14] - Ps
        }
        Os++
      }
    }

    function Os(ss, Cs, ts) {
      let ks = -1;
      return () => {
        const os = Cs.camera ? Cs.camera.worldMatrixVersion : -1;
        os !== ks && (ts(), ks = os), ss()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);