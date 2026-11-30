export const id = 681;
export const ids = [681];
export const modules = {
  65239: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      applyLightFoOffset: () => Ks,
      getFloatingOriginOffset: () => ws,
      lightFoVersion: () => Ds,
      wrapRenderableForFO: () => ls
    });
    var Ts = fs(54572);

    function ws(ss) {
      const Qs = ss.camera;
      if (!Qs) return {
        x: 0,
        y: 0,
        z: 0
      };
      const fs = Qs.worldMatrix;
      return {
        x: fs[12],
        y: fs[13],
        z: fs[14]
      }
    }

    function Ds(ss) {
      return ss.camera ? ss.camera.worldMatrixVersion : 0
    }

    function Ks(ss, Qs) {
      const fs = Qs.camera?.worldMatrix;
      if (!fs) return;
      const ws = fs[12],
        Ds = fs[13],
        Ks = fs[14];
      let ls = 0;
      for (const Fs of Qs.lights) {
        if (ls >= Ts.c) break;
        if (!Fs._writeLightUbo) continue;
        const Qs = 4 + 16 * ls,
          fs = ss[Qs + 3];
        if (0 === fs || 2 === fs) {
          const fs = Fs.worldMatrix;
          ss[Qs] = fs[12] - ws, ss[Qs + 1] = fs[13] - Ds, ss[Qs + 2] = fs[14] - Ks
        }
        ls++
      }
    }

    function ls(ss, Qs, fs) {
      let Ts = -1;
      return () => {
        const ws = Qs.camera ? Qs.camera.worldMatrixVersion : -1;
        ws !== Ts && (fs(), Ts = ws), ss()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);