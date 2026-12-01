export const id = 695;
export const ids = [695];
export const modules = {
  65607: (rr, Lr, tr) => {
    tr.d(Lr, {
      createShadowTask: () => Kr
    });
    var pr = null;

    function sr(rr) {
      return pr?.get(rr)
    }

    function Kr(rr, Lr) {
      const tr = new Set;
      0;
      const pr = {
        name: "XN",
        engine: rr,
        Se: Lr,
        _passes: [],
        async _preload() {
          const rr = [];
          for (const tr of Lr.lights) {
            const Lr = tr.shadowGenerator,
              pr = Lr ? sr(Lr) : null;
            Lr?._preloadShadowTask && pr && rr.push(Cr(Lr, pr))
          }
          await Promise.all(rr)
        },
        record() {
          pr._passes.length = 0;
          for (const pr of Lr.lights) {
            const Kr = pr.shadowGenerator,
              Cr = Kr ? sr(Kr) : null;
            if (Kr?._ensureShadowTaskState && Cr && !Kr._preloadPending) {
              tr.add(Kr);
              const pr = Kr._ensureShadowTaskState(rr, Lr, Cr),
                sr = Lr._renderableVersion;
              pr._task.record(), pr._recordedVersion = sr
            }
          }
        },
        execute() {
          let pr = 0;
          for (const Kr of Lr.lights) {
            const Cr = Kr.shadowGenerator,
              br = Cr ? sr(Cr) : null;
            if (Cr?._ensureShadowTaskState && Cr._renderShadowMap && br && !Cr._preloadPending) {
              tr.add(Cr);
              const sr = Cr._shadowTaskState ?? null,
                Kr = Cr._ensureShadowTaskState(rr, Lr, br);
              if (Kr !== sr || Kr._recordedVersion !== Lr._renderableVersion) {
                const rr = Lr._renderableVersion;
                Kr._task.record(), Kr._recordedVersion = rr
              }
              pr += Cr._renderShadowMap(rr, Kr)
            }
          }
          return pr
        },
        dispose() {
          pr._passes.length = 0;
          for (const rr of tr) {
            const Lr = rr._shadowTaskState;
            Lr && (Lr._task.dispose(), rr._shadowTaskState = void 0)
          }
          tr.clear()
        }
      };
      return pr
    }
    async function Cr(rr, Lr) {
      rr._preloadPending = Lr, await (rr._preloadShadowTask?.(Lr)), rr._preloadPending === Lr && (rr._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);