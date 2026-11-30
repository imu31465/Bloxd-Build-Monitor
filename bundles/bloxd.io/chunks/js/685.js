export const id = 685;
export const ids = [685];
export const modules = {
  65259: (ss, Qs, fs) => {
    fs.d(Qs, {
      createShadowTask: () => Ds
    });
    var Ts = null;

    function ws(ss) {
      return Ts?.get(ss)
    }

    function Ds(ss, Qs) {
      const fs = new Set;
      0;
      const Ts = {
        name: "ZH",
        engine: ss,
        qA: Qs,
        _passes: [],
        async _preload() {
          const ss = [];
          for (const fs of Qs.lights) {
            const Qs = fs.shadowGenerator,
              Ts = Qs ? ws(Qs) : null;
            Qs?._preloadShadowTask && Ts && ss.push(Ks(Qs, Ts))
          }
          await Promise.all(ss)
        },
        record() {
          Ts._passes.length = 0;
          for (const Ts of Qs.lights) {
            const Ds = Ts.shadowGenerator,
              Ks = Ds ? ws(Ds) : null;
            if (Ds?._ensureShadowTaskState && Ks && !Ds._preloadPending) {
              fs.add(Ds);
              const Ts = Ds._ensureShadowTaskState(ss, Qs, Ks),
                ws = Qs._renderableVersion;
              Ts._task.record(), Ts._recordedVersion = ws
            }
          }
        },
        execute() {
          let Ts = 0;
          for (const Ds of Qs.lights) {
            const Ks = Ds.shadowGenerator,
              ls = Ks ? ws(Ks) : null;
            if (Ks?._ensureShadowTaskState && Ks._renderShadowMap && ls && !Ks._preloadPending) {
              fs.add(Ks);
              const ws = Ks._shadowTaskState ?? null,
                Ds = Ks._ensureShadowTaskState(ss, Qs, ls);
              if (Ds !== ws || Ds._recordedVersion !== Qs._renderableVersion) {
                const ss = Qs._renderableVersion;
                Ds._task.record(), Ds._recordedVersion = ss
              }
              Ts += Ks._renderShadowMap(ss, Ds)
            }
          }
          return Ts
        },
        dispose() {
          Ts._passes.length = 0;
          for (const ss of fs) {
            const Qs = ss._shadowTaskState;
            Qs && (Qs._task.dispose(), ss._shadowTaskState = void 0)
          }
          fs.clear()
        }
      };
      return Ts
    }
    async function Ks(ss, Qs) {
      ss._preloadPending = Qs, await (ss._preloadShadowTask?.(Qs)), ss._preloadPending === Qs && (ss._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);