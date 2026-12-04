export const id = 714;
export const ids = [714];
export const modules = {
  67410: (ss, Ms, qs) => {
    qs.d(Ms, {
      createShadowTask: () => Ys
    });
    var Ps = null;

    function as(ss) {
      return Ps?.get(ss)
    }

    function Ys(ss, Ms) {
      const qs = new Set;
      0;
      const Ps = {
        name: "tX",
        engine: ss,
        mO: Ms,
        _passes: [],
        async _preload() {
          const ss = [];
          for (const qs of Ms.lights) {
            const Ms = qs.shadowGenerator,
              Ps = Ms ? as(Ms) : null;
            Ms?._preloadShadowTask && Ps && ss.push(bs(Ms, Ps))
          }
          await Promise.all(ss)
        },
        record() {
          Ps._passes.length = 0;
          for (const Ps of Ms.lights) {
            const Ys = Ps.shadowGenerator,
              bs = Ys ? as(Ys) : null;
            if (Ys?._ensureShadowTaskState && bs && !Ys._preloadPending) {
              qs.add(Ys);
              const Ps = Ys._ensureShadowTaskState(ss, Ms, bs),
                as = Ms._renderableVersion;
              Ps._task.record(), Ps._recordedVersion = as
            }
          }
        },
        execute() {
          let Ps = 0;
          for (const Ys of Ms.lights) {
            const bs = Ys.shadowGenerator,
              gs = bs ? as(bs) : null;
            if (bs?._ensureShadowTaskState && bs._renderShadowMap && gs && !bs._preloadPending) {
              qs.add(bs);
              const as = bs._shadowTaskState ?? null,
                Ys = bs._ensureShadowTaskState(ss, Ms, gs);
              if (Ys !== as || Ys._recordedVersion !== Ms._renderableVersion) {
                const ss = Ms._renderableVersion;
                Ys._task.record(), Ys._recordedVersion = ss
              }
              Ps += bs._renderShadowMap(ss, Ys)
            }
          }
          return Ps
        },
        dispose() {
          Ps._passes.length = 0;
          for (const ss of qs) {
            const Ms = ss._shadowTaskState;
            Ms && (Ms._task.dispose(), ss._shadowTaskState = void 0)
          }
          qs.clear()
        }
      };
      return Ps
    }
    async function bs(ss, Ms) {
      ss._preloadPending = Ms, await (ss._preloadShadowTask?.(Ms)), ss._preloadPending === Ms && (ss._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);