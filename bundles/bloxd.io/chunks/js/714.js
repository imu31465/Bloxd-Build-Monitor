export const id = 714;
export const ids = [714];
export const modules = {
  67287: (ss, Cs, ts) => {
    ts.d(Cs, {
      createShadowTask: () => Es
    });
    var ks = null;

    function os(ss) {
      return ks?.get(ss)
    }

    function Es(ss, Cs) {
      const ts = new Set;
      0;
      const ks = {
        name: "ED",
        engine: ss,
        fT: Cs,
        _passes: [],
        async _preload() {
          const ss = [];
          for (const ts of Cs.lights) {
            const Cs = ts.shadowGenerator,
              ks = Cs ? os(Cs) : null;
            Cs?._preloadShadowTask && ks && ss.push(Ps(Cs, ks))
          }
          await Promise.all(ss)
        },
        record() {
          ks._passes.length = 0;
          for (const ks of Cs.lights) {
            const Es = ks.shadowGenerator,
              Ps = Es ? os(Es) : null;
            if (Es?._ensureShadowTaskState && Ps && !Es._preloadPending) {
              ts.add(Es);
              const ks = Es._ensureShadowTaskState(ss, Cs, Ps),
                os = Cs._renderableVersion;
              ks._task.record(), ks._recordedVersion = os
            }
          }
        },
        execute() {
          let ks = 0;
          for (const Es of Cs.lights) {
            const Ps = Es.shadowGenerator,
              Os = Ps ? os(Ps) : null;
            if (Ps?._ensureShadowTaskState && Ps._renderShadowMap && Os && !Ps._preloadPending) {
              ts.add(Ps);
              const os = Ps._shadowTaskState ?? null,
                Es = Ps._ensureShadowTaskState(ss, Cs, Os);
              if (Es !== os || Es._recordedVersion !== Cs._renderableVersion) {
                const ss = Cs._renderableVersion;
                Es._task.record(), Es._recordedVersion = ss
              }
              ks += Ps._renderShadowMap(ss, Es)
            }
          }
          return ks
        },
        dispose() {
          ks._passes.length = 0;
          for (const ss of ts) {
            const Cs = ss._shadowTaskState;
            Cs && (Cs._task.dispose(), ss._shadowTaskState = void 0)
          }
          ts.clear()
        }
      };
      return ks
    }
    async function Ps(ss, Cs) {
      ss._preloadPending = Cs, await (ss._preloadShadowTask?.(Cs)), ss._preloadPending === Cs && (ss._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);