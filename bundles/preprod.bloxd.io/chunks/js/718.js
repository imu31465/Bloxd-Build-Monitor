export const id = 718;
export const ids = [718];
export const modules = {
  68144: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      applyLightFoOffset: () => Sb,
      getFloatingOriginOffset: () => Vb,
      lightFoVersion: () => Hb,
      wrapRenderableForFO: () => rb
    });
    var Yb = Qb(57363);

    function Vb(bb) {
      const Lb = bb.camera;
      if (!Lb) return {
        x: 0,
        y: 0,
        z: 0
      };
      const Qb = Lb.worldMatrix;
      return {
        x: Qb[12],
        y: Qb[13],
        z: Qb[14]
      }
    }

    function Hb(bb) {
      return bb.camera ? bb.camera.worldMatrixVersion : 0
    }

    function Sb(bb, Lb) {
      const Qb = Lb.camera?.worldMatrix;
      if (!Qb) return;
      const Vb = Qb[12],
        Hb = Qb[13],
        Sb = Qb[14];
      let rb = 0;
      for (const fb of Lb.lights) {
        if (rb >= Yb.e) break;
        if (!fb._writeLightUbo) continue;
        const Lb = 4 + 16 * rb,
          Qb = bb[Lb + 3];
        if (0 === Qb || 2 === Qb) {
          const Qb = fb.worldMatrix;
          bb[Lb] = Qb[12] - Vb, bb[Lb + 1] = Qb[13] - Hb, bb[Lb + 2] = Qb[14] - Sb
        }
        rb++
      }
    }

    function rb(bb, Lb, Qb) {
      let Yb = -1;
      return () => {
        const Vb = Lb.camera ? Lb.camera.worldMatrixVersion : -1;
        Vb !== Yb && (Qb(), Yb = Vb), bb()
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);