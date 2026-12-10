export const id = 724;
export const ids = [724];
export const modules = {
  68330: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      applyLightFoOffset: () => Es,
      getFloatingOriginOffset: () => ns,
      lightFoVersion: () => cs,
      wrapRenderableForFO: () => Ks
    });
    var us = Gs(57628);

    function ns(ss) {
      const ws = ss.camera;
      if (!ws) return {
        x: 0,
        y: 0,
        z: 0
      };
      const Gs = ws.worldMatrix;
      return {
        x: Gs[12],
        y: Gs[13],
        z: Gs[14]
      }
    }

    function cs(ss) {
      return ss.camera ? ss.camera.worldMatrixVersion : 0
    }

    function Es(ss, ws) {
      const Gs = ws.camera?.worldMatrix;
      if (!Gs) return;
      const ns = Gs[12],
        cs = Gs[13],
        Es = Gs[14];
      let Ks = 0;
      for (const bs of ws.lights) {
        if (Ks >= us.e) break;
        if (!bs._writeLightUbo) continue;
        const ws = 4 + 16 * Ks,
          Gs = ss[ws + 3];
        if (0 === Gs || 2 === Gs) {
          const Gs = bs.worldMatrix;
          ss[ws] = Gs[12] - ns, ss[ws + 1] = Gs[13] - cs, ss[ws + 2] = Gs[14] - Es
        }
        Ks++
      }
    }

    function Ks(ss, ws, Gs) {
      let us = -1;
      return () => {
        const ns = ws.camera ? ws.camera.worldMatrixVersion : -1;
        ns !== us && (Gs(), us = ns), ss()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);