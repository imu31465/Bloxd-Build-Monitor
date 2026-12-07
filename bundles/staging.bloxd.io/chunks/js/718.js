export const id = 718;
export const ids = [718];
export const modules = {
  67710: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      applyLightFoOffset: () => bx,
      getFloatingOriginOffset: () => Px,
      lightFoVersion: () => Ux,
      wrapRenderableForFO: () => Fx
    });
    var Zx = gx(57162);

    function Px(xx) {
      const px = xx.camera;
      if (!px) return {
        x: 0,
        y: 0,
        z: 0
      };
      const gx = px.worldMatrix;
      return {
        x: gx[12],
        y: gx[13],
        z: gx[14]
      }
    }

    function Ux(xx) {
      return xx.camera ? xx.camera.worldMatrixVersion : 0
    }

    function bx(xx, px) {
      const gx = px.camera?.worldMatrix;
      if (!gx) return;
      const Px = gx[12],
        Ux = gx[13],
        bx = gx[14];
      let Fx = 0;
      for (const fx of px.lights) {
        if (Fx >= Zx.b) break;
        if (!fx._writeLightUbo) continue;
        const px = 4 + 16 * Fx,
          gx = xx[px + 3];
        if (0 === gx || 2 === gx) {
          const gx = fx.worldMatrix;
          xx[px] = gx[12] - Px, xx[px + 1] = gx[13] - Ux, xx[px + 2] = gx[14] - bx
        }
        Fx++
      }
    }

    function Fx(xx, px, gx) {
      let Zx = -1;
      return () => {
        const Px = px.camera ? px.camera.worldMatrixVersion : -1;
        Px !== Zx && (gx(), Zx = Px), xx()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);