export const id = 680;
export const ids = [680];
export const modules = {
  64762: (tt, jt, bt) => {
    bt.d(jt, {
      createShadowTask: () => Kt
    });
    var dt = null;

    function qt(tt) {
      return dt?.get(tt)
    }

    function Kt(tt, jt) {
      const bt = new Set;
      0;
      const dt = {
        name: "NJ",
        engine: tt,
        xT: jt,
        _passes: [],
        async _preload() {
          const tt = [];
          for (const bt of jt.lights) {
            const jt = bt.shadowGenerator,
              dt = jt ? qt(jt) : null;
            jt?._preloadShadowTask && dt && tt.push(Wt(jt, dt))
          }
          await Promise.all(tt)
        },
        record() {
          dt._passes.length = 0;
          for (const dt of jt.lights) {
            const Kt = dt.shadowGenerator,
              Wt = Kt ? qt(Kt) : null;
            if (Kt?._ensureShadowTaskState && Wt && !Kt._preloadPending) {
              bt.add(Kt);
              const dt = Kt._ensureShadowTaskState(tt, jt, Wt),
                qt = jt._renderableVersion;
              dt._task.record(), dt._recordedVersion = qt
            }
          }
        },
        execute() {
          let dt = 0;
          for (const Kt of jt.lights) {
            const Wt = Kt.shadowGenerator,
              Dt = Wt ? qt(Wt) : null;
            if (Wt?._ensureShadowTaskState && Wt._renderShadowMap && Dt && !Wt._preloadPending) {
              bt.add(Wt);
              const qt = Wt._shadowTaskState ?? null,
                Kt = Wt._ensureShadowTaskState(tt, jt, Dt);
              if (Kt !== qt || Kt._recordedVersion !== jt._renderableVersion) {
                const tt = jt._renderableVersion;
                Kt._task.record(), Kt._recordedVersion = tt
              }
              dt += Wt._renderShadowMap(tt, Kt)
            }
          }
          return dt
        },
        dispose() {
          dt._passes.length = 0;
          for (const tt of bt) {
            const jt = tt._shadowTaskState;
            jt && (jt._task.dispose(), tt._shadowTaskState = void 0)
          }
          bt.clear()
        }
      };
      return dt
    }
    async function Wt(tt, jt) {
      tt._preloadPending = jt, await (tt._preloadShadowTask?.(jt)), tt._preloadPending === jt && (tt._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);