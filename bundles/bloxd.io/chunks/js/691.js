export const id = 691;
export const ids = [691];
export const modules = {
  65590: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      applyLightFoOffset: () => Cr,
      getFloatingOriginOffset: () => sr,
      lightFoVersion: () => Kr,
      wrapRenderableForFO: () => br
    });
    var pr = tr(55017);

    function sr(rr) {
      const Lr = rr.camera;
      if (!Lr) return {
        x: 0,
        y: 0,
        z: 0
      };
      const tr = Lr.worldMatrix;
      return {
        x: tr[12],
        y: tr[13],
        z: tr[14]
      }
    }

    function Kr(rr) {
      return rr.camera ? rr.camera.worldMatrixVersion : 0
    }

    function Cr(rr, Lr) {
      const tr = Lr.camera?.worldMatrix;
      if (!tr) return;
      const sr = tr[12],
        Kr = tr[13],
        Cr = tr[14];
      let br = 0;
      for (const kr of Lr.lights) {
        if (br >= pr.b) break;
        if (!kr._writeLightUbo) continue;
        const Lr = 4 + 16 * br,
          tr = rr[Lr + 3];
        if (0 === tr || 2 === tr) {
          const tr = kr.worldMatrix;
          rr[Lr] = tr[12] - sr, rr[Lr + 1] = tr[13] - Kr, rr[Lr + 2] = tr[14] - Cr
        }
        br++
      }
    }

    function br(rr, Lr, tr) {
      let pr = -1;
      return () => {
        const sr = Lr.camera ? Lr.camera.worldMatrixVersion : -1;
        sr !== pr && (tr(), pr = sr), rr()
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);