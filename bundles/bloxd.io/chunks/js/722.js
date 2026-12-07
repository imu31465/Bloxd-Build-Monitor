export const id = 722;
export const ids = [722];
export const modules = {
  68161: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      createShadowTask: () => Hb
    });
    var Yb = null;

    function Vb(bb) {
      return Yb?.get(bb)
    }

    function Hb(bb, Lb) {
      const Qb = new Set;
      0;
      const Yb = {
        name: "oF",
        engine: bb,
        hT: Lb,
        _passes: [],
        async _preload() {
          const bb = [];
          for (const Qb of Lb.lights) {
            const Lb = Qb.shadowGenerator,
              Yb = Lb ? Vb(Lb) : null;
            Lb?._preloadShadowTask && Yb && bb.push(Sb(Lb, Yb))
          }
          await Promise.all(bb)
        },
        record() {
          Yb._passes.length = 0;
          for (const Yb of Lb.lights) {
            const Hb = Yb.shadowGenerator,
              Sb = Hb ? Vb(Hb) : null;
            if (Hb?._ensureShadowTaskState && Sb && !Hb._preloadPending) {
              Qb.add(Hb);
              const Yb = Hb._ensureShadowTaskState(bb, Lb, Sb),
                Vb = Lb._renderableVersion;
              Yb._task.record(), Yb._recordedVersion = Vb
            }
          }
        },
        execute() {
          let Yb = 0;
          for (const Hb of Lb.lights) {
            const Sb = Hb.shadowGenerator,
              rb = Sb ? Vb(Sb) : null;
            if (Sb?._ensureShadowTaskState && Sb._renderShadowMap && rb && !Sb._preloadPending) {
              Qb.add(Sb);
              const Vb = Sb._shadowTaskState ?? null,
                Hb = Sb._ensureShadowTaskState(bb, Lb, rb);
              if (Hb !== Vb || Hb._recordedVersion !== Lb._renderableVersion) {
                const bb = Lb._renderableVersion;
                Hb._task.record(), Hb._recordedVersion = bb
              }
              Yb += Sb._renderShadowMap(bb, Hb)
            }
          }
          return Yb
        },
        dispose() {
          Yb._passes.length = 0;
          for (const bb of Qb) {
            const Lb = bb._shadowTaskState;
            Lb && (Lb._task.dispose(), bb._shadowTaskState = void 0)
          }
          Qb.clear()
        }
      };
      return Yb
    }
    async function Sb(bb, Lb) {
      bb._preloadPending = Lb, await (bb._preloadShadowTask?.(Lb)), bb._preloadPending === Lb && (bb._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);