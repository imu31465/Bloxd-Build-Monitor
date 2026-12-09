export const id = 728;
export const ids = [728];
export const modules = {
  68547: (tt, pt, ht) => {
    ht.d(pt, {
      createShadowTask: () => At
    });
    var Lt = null;

    function Rt(tt) {
      return Lt?.get(tt)
    }

    function At(tt, pt) {
      const ht = new Set;
      0;
      const Lt = {
        name: "Fm",
        engine: tt,
        bK: pt,
        _passes: [],
        async _preload() {
          const tt = [];
          for (const ht of pt.lights) {
            const pt = ht.shadowGenerator,
              Lt = pt ? Rt(pt) : null;
            pt?._preloadShadowTask && Lt && tt.push(bt(pt, Lt))
          }
          await Promise.all(tt)
        },
        record() {
          Lt._passes.length = 0;
          for (const Lt of pt.lights) {
            const At = Lt.shadowGenerator,
              bt = At ? Rt(At) : null;
            if (At?._ensureShadowTaskState && bt && !At._preloadPending) {
              ht.add(At);
              const Lt = At._ensureShadowTaskState(tt, pt, bt),
                Rt = pt._renderableVersion;
              Lt._task.record(), Lt._recordedVersion = Rt
            }
          }
        },
        execute() {
          let Lt = 0;
          for (const At of pt.lights) {
            const bt = At.shadowGenerator,
              Ut = bt ? Rt(bt) : null;
            if (bt?._ensureShadowTaskState && bt._renderShadowMap && Ut && !bt._preloadPending) {
              ht.add(bt);
              const Rt = bt._shadowTaskState ?? null,
                At = bt._ensureShadowTaskState(tt, pt, Ut);
              if (At !== Rt || At._recordedVersion !== pt._renderableVersion) {
                const tt = pt._renderableVersion;
                At._task.record(), At._recordedVersion = tt
              }
              Lt += bt._renderShadowMap(tt, At)
            }
          }
          return Lt
        },
        dispose() {
          Lt._passes.length = 0;
          for (const tt of ht) {
            const pt = tt._shadowTaskState;
            pt && (pt._task.dispose(), tt._shadowTaskState = void 0)
          }
          ht.clear()
        }
      };
      return Lt
    }
    async function bt(tt, pt) {
      tt._preloadPending = pt, await (tt._preloadShadowTask?.(pt)), tt._preloadPending === pt && (tt._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);