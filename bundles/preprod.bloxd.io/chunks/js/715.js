export const id = 715;
export const ids = [715];
export const modules = {
  67292: (ss, ds, xs) => {
    xs.d(ds, {
      createShadowTask: () => Gs
    });
    var fs = null;

    function Bs(ss) {
      return fs?.get(ss)
    }

    function Gs(ss, ds) {
      const xs = new Set;
      0;
      const fs = {
        name: "lE",
        engine: ss,
        Dw: ds,
        _passes: [],
        async _preload() {
          const ss = [];
          for (const xs of ds.lights) {
            const ds = xs.shadowGenerator,
              fs = ds ? Bs(ds) : null;
            ds?._preloadShadowTask && fs && ss.push(Ys(ds, fs))
          }
          await Promise.all(ss)
        },
        record() {
          fs._passes.length = 0;
          for (const fs of ds.lights) {
            const Gs = fs.shadowGenerator,
              Ys = Gs ? Bs(Gs) : null;
            if (Gs?._ensureShadowTaskState && Ys && !Gs._preloadPending) {
              xs.add(Gs);
              const fs = Gs._ensureShadowTaskState(ss, ds, Ys),
                Bs = ds._renderableVersion;
              fs._task.record(), fs._recordedVersion = Bs
            }
          }
        },
        execute() {
          let fs = 0;
          for (const Gs of ds.lights) {
            const Ys = Gs.shadowGenerator,
              Xs = Ys ? Bs(Ys) : null;
            if (Ys?._ensureShadowTaskState && Ys._renderShadowMap && Xs && !Ys._preloadPending) {
              xs.add(Ys);
              const Bs = Ys._shadowTaskState ?? null,
                Gs = Ys._ensureShadowTaskState(ss, ds, Xs);
              if (Gs !== Bs || Gs._recordedVersion !== ds._renderableVersion) {
                const ss = ds._renderableVersion;
                Gs._task.record(), Gs._recordedVersion = ss
              }
              fs += Ys._renderShadowMap(ss, Gs)
            }
          }
          return fs
        },
        dispose() {
          fs._passes.length = 0;
          for (const ss of xs) {
            const ds = ss._shadowTaskState;
            ds && (ds._task.dispose(), ss._shadowTaskState = void 0)
          }
          xs.clear()
        }
      };
      return fs
    }
    async function Ys(ss, ds) {
      ss._preloadPending = ds, await (ss._preloadShadowTask?.(ds)), ss._preloadPending === ds && (ss._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);