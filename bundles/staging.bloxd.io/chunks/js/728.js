export const id = 728;
export const ids = [728];
export const modules = {
  68351: (ss, ws, Gs) => {
    Gs.d(ws, {
      createShadowTask: () => cs
    });
    var us = null;

    function ns(ss) {
      return us?.get(ss)
    }

    function cs(ss, ws) {
      const Gs = new Set;
      0;
      const us = {
        name: "ao",
        engine: ss,
        Zq: ws,
        _passes: [],
        async _preload() {
          const ss = [];
          for (const Gs of ws.lights) {
            const ws = Gs.shadowGenerator,
              us = ws ? ns(ws) : null;
            ws?._preloadShadowTask && us && ss.push(Es(ws, us))
          }
          await Promise.all(ss)
        },
        record() {
          us._passes.length = 0;
          for (const us of ws.lights) {
            const cs = us.shadowGenerator,
              Es = cs ? ns(cs) : null;
            if (cs?._ensureShadowTaskState && Es && !cs._preloadPending) {
              Gs.add(cs);
              const us = cs._ensureShadowTaskState(ss, ws, Es),
                ns = ws._renderableVersion;
              us._task.record(), us._recordedVersion = ns
            }
          }
        },
        execute() {
          let us = 0;
          for (const cs of ws.lights) {
            const Es = cs.shadowGenerator,
              Ks = Es ? ns(Es) : null;
            if (Es?._ensureShadowTaskState && Es._renderShadowMap && Ks && !Es._preloadPending) {
              Gs.add(Es);
              const ns = Es._shadowTaskState ?? null,
                cs = Es._ensureShadowTaskState(ss, ws, Ks);
              if (cs !== ns || cs._recordedVersion !== ws._renderableVersion) {
                const ss = ws._renderableVersion;
                cs._task.record(), cs._recordedVersion = ss
              }
              us += Es._renderShadowMap(ss, cs)
            }
          }
          return us
        },
        dispose() {
          us._passes.length = 0;
          for (const ss of Gs) {
            const ws = ss._shadowTaskState;
            ws && (ws._task.dispose(), ss._shadowTaskState = void 0)
          }
          Gs.clear()
        }
      };
      return us
    }
    async function Es(ss, ws) {
      ss._preloadPending = ws, await (ss._preloadShadowTask?.(ws)), ss._preloadPending === ws && (ss._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);