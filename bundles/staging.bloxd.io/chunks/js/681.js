export const id = 681;
export const ids = [681];
export const modules = {
  65575: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      applyLightFoOffset: () => cx,
      getFloatingOriginOffset: () => Kx,
      lightFoVersion: () => hx,
      wrapRenderableForFO: () => Jx
    });
    var rx = Ox(55092);

    function Kx(xx) {
      const Hx = xx.camera;
      if (!Hx) return {
        x: 0,
        y: 0,
        z: 0
      };
      const Ox = Hx.worldMatrix;
      return {
        x: Ox[12],
        y: Ox[13],
        z: Ox[14]
      }
    }

    function hx(xx) {
      return xx.camera ? xx.camera.worldMatrixVersion : 0
    }

    function cx(xx, Hx) {
      const Ox = Hx.camera?.worldMatrix;
      if (!Ox) return;
      const Kx = Ox[12],
        hx = Ox[13],
        cx = Ox[14];
      let Jx = 0;
      for (const tx of Hx.lights) {
        if (Jx >= rx.b) break;
        if (!tx._writeLightUbo) continue;
        const Hx = 4 + 16 * Jx,
          Ox = xx[Hx + 3];
        if (0 === Ox || 2 === Ox) {
          const Ox = tx.worldMatrix;
          xx[Hx] = Ox[12] - Kx, xx[Hx + 1] = Ox[13] - hx, xx[Hx + 2] = Ox[14] - cx
        }
        Jx++
      }
    }

    function Jx(xx, Hx, Ox) {
      let rx = -1;
      return () => {
        const Kx = Hx.camera ? Hx.camera.worldMatrixVersion : -1;
        Kx !== rx && (Ox(), rx = Kx), xx()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);