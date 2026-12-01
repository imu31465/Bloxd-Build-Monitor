export const id = 685;
export const ids = [685];
export const modules = {
  65598: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      createShadowTask: () => hx
    });
    var rx = null;

    function Kx(xx) {
      return rx?.get(xx)
    }

    function hx(xx, Hx) {
      const Ox = new Set;
      0;
      const rx = {
        name: "Oi",
        engine: xx,
        oN: Hx,
        _passes: [],
        async _preload() {
          const xx = [];
          for (const Ox of Hx.lights) {
            const Hx = Ox.shadowGenerator,
              rx = Hx ? Kx(Hx) : null;
            Hx?._preloadShadowTask && rx && xx.push(cx(Hx, rx))
          }
          await Promise.all(xx)
        },
        record() {
          rx._passes.length = 0;
          for (const rx of Hx.lights) {
            const hx = rx.shadowGenerator,
              cx = hx ? Kx(hx) : null;
            if (hx?._ensureShadowTaskState && cx && !hx._preloadPending) {
              Ox.add(hx);
              const rx = hx._ensureShadowTaskState(xx, Hx, cx),
                Kx = Hx._renderableVersion;
              rx._task.record(), rx._recordedVersion = Kx
            }
          }
        },
        execute() {
          let rx = 0;
          for (const hx of Hx.lights) {
            const cx = hx.shadowGenerator,
              Jx = cx ? Kx(cx) : null;
            if (cx?._ensureShadowTaskState && cx._renderShadowMap && Jx && !cx._preloadPending) {
              Ox.add(cx);
              const Kx = cx._shadowTaskState ?? null,
                hx = cx._ensureShadowTaskState(xx, Hx, Jx);
              if (hx !== Kx || hx._recordedVersion !== Hx._renderableVersion) {
                const xx = Hx._renderableVersion;
                hx._task.record(), hx._recordedVersion = xx
              }
              rx += cx._renderShadowMap(xx, hx)
            }
          }
          return rx
        },
        dispose() {
          rx._passes.length = 0;
          for (const xx of Ox) {
            const Hx = xx._shadowTaskState;
            Hx && (Hx._task.dispose(), xx._shadowTaskState = void 0)
          }
          Ox.clear()
        }
      };
      return rx
    }
    async function cx(xx, Hx) {
      xx._preloadPending = Hx, await (xx._preloadShadowTask?.(Hx)), xx._preloadPending === Hx && (xx._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);