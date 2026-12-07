export const id = 722;
export const ids = [722];
export const modules = {
  67726: (xx, px, gx) => {
    gx.d(px, {
      createShadowTask: () => Ux
    });
    var Zx = null;

    function Px(xx) {
      return Zx?.get(xx)
    }

    function Ux(xx, px) {
      const gx = new Set;
      0;
      const Zx = {
        name: "es",
        engine: xx,
        Rl: px,
        _passes: [],
        async _preload() {
          const xx = [];
          for (const gx of px.lights) {
            const px = gx.shadowGenerator,
              Zx = px ? Px(px) : null;
            px?._preloadShadowTask && Zx && xx.push(bx(px, Zx))
          }
          await Promise.all(xx)
        },
        record() {
          Zx._passes.length = 0;
          for (const Zx of px.lights) {
            const Ux = Zx.shadowGenerator,
              bx = Ux ? Px(Ux) : null;
            if (Ux?._ensureShadowTaskState && bx && !Ux._preloadPending) {
              gx.add(Ux);
              const Zx = Ux._ensureShadowTaskState(xx, px, bx),
                Px = px._renderableVersion;
              Zx._task.record(), Zx._recordedVersion = Px
            }
          }
        },
        execute() {
          let Zx = 0;
          for (const Ux of px.lights) {
            const bx = Ux.shadowGenerator,
              Fx = bx ? Px(bx) : null;
            if (bx?._ensureShadowTaskState && bx._renderShadowMap && Fx && !bx._preloadPending) {
              gx.add(bx);
              const Px = bx._shadowTaskState ?? null,
                Ux = bx._ensureShadowTaskState(xx, px, Fx);
              if (Ux !== Px || Ux._recordedVersion !== px._renderableVersion) {
                const xx = px._renderableVersion;
                Ux._task.record(), Ux._recordedVersion = xx
              }
              Zx += bx._renderShadowMap(xx, Ux)
            }
          }
          return Zx
        },
        dispose() {
          Zx._passes.length = 0;
          for (const xx of gx) {
            const px = xx._shadowTaskState;
            px && (px._task.dispose(), xx._shadowTaskState = void 0)
          }
          gx.clear()
        }
      };
      return Zx
    }
    async function bx(xx, px) {
      xx._preloadPending = px, await (xx._preloadShadowTask?.(px)), xx._preloadPending === px && (xx._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);