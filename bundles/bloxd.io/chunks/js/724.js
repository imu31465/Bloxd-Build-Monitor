export const id = 724;
export const ids = [724];
export const modules = {
  68292: (ee, Qe, je) => {
    je.d(Qe, {
      createShadowTask: () => ae
    });
    var le = null;

    function Me(ee) {
      return le?.get(ee)
    }

    function ae(ee, Qe) {
      const je = new Set;
      0;
      const le = {
        name: "sK",
        engine: ee,
        KN: Qe,
        _passes: [],
        async _preload() {
          const ee = [];
          for (const je of Qe.lights) {
            const Qe = je.shadowGenerator,
              le = Qe ? Me(Qe) : null;
            Qe?._preloadShadowTask && le && ee.push(Re(Qe, le))
          }
          await Promise.all(ee)
        },
        record() {
          le._passes.length = 0;
          for (const le of Qe.lights) {
            const ae = le.shadowGenerator,
              Re = ae ? Me(ae) : null;
            if (ae?._ensureShadowTaskState && Re && !ae._preloadPending) {
              je.add(ae);
              const le = ae._ensureShadowTaskState(ee, Qe, Re),
                Me = Qe._renderableVersion;
              le._task.record(), le._recordedVersion = Me
            }
          }
        },
        execute() {
          let le = 0;
          for (const ae of Qe.lights) {
            const Re = ae.shadowGenerator,
              ne = Re ? Me(Re) : null;
            if (Re?._ensureShadowTaskState && Re._renderShadowMap && ne && !Re._preloadPending) {
              je.add(Re);
              const Me = Re._shadowTaskState ?? null,
                ae = Re._ensureShadowTaskState(ee, Qe, ne);
              if (ae !== Me || ae._recordedVersion !== Qe._renderableVersion) {
                const ee = Qe._renderableVersion;
                ae._task.record(), ae._recordedVersion = ee
              }
              le += Re._renderShadowMap(ee, ae)
            }
          }
          return le
        },
        dispose() {
          le._passes.length = 0;
          for (const ee of je) {
            const Qe = ee._shadowTaskState;
            Qe && (Qe._task.dispose(), ee._shadowTaskState = void 0)
          }
          je.clear()
        }
      };
      return le
    }
    async function Re(ee, Qe) {
      ee._preloadPending = Qe, await (ee._preloadShadowTask?.(Qe)), ee._preloadPending === Qe && (ee._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);