export const id = 695;
export const ids = [695];
export const modules = {
  66110: (ee, Me, Pe) => {
    Pe.d(Me, {
      createShadowTask: () => Ee
    });
    var Be = null;

    function fe(ee) {
      return Be?.get(ee)
    }

    function Ee(ee, Me) {
      const Pe = new Set;
      0;
      const Be = {
        name: "bK",
        engine: ee,
        PO: Me,
        _passes: [],
        async _preload() {
          const ee = [];
          for (const Pe of Me.lights) {
            const Me = Pe.shadowGenerator,
              Be = Me ? fe(Me) : null;
            Me?._preloadShadowTask && Be && ee.push(Ne(Me, Be))
          }
          await Promise.all(ee)
        },
        record() {
          Be._passes.length = 0;
          for (const Be of Me.lights) {
            const Ee = Be.shadowGenerator,
              Ne = Ee ? fe(Ee) : null;
            if (Ee?._ensureShadowTaskState && Ne && !Ee._preloadPending) {
              Pe.add(Ee);
              const Be = Ee._ensureShadowTaskState(ee, Me, Ne),
                fe = Me._renderableVersion;
              Be._task.record(), Be._recordedVersion = fe
            }
          }
        },
        execute() {
          let Be = 0;
          for (const Ee of Me.lights) {
            const Ne = Ee.shadowGenerator,
              Qe = Ne ? fe(Ne) : null;
            if (Ne?._ensureShadowTaskState && Ne._renderShadowMap && Qe && !Ne._preloadPending) {
              Pe.add(Ne);
              const fe = Ne._shadowTaskState ?? null,
                Ee = Ne._ensureShadowTaskState(ee, Me, Qe);
              if (Ee !== fe || Ee._recordedVersion !== Me._renderableVersion) {
                const ee = Me._renderableVersion;
                Ee._task.record(), Ee._recordedVersion = ee
              }
              Be += Ne._renderShadowMap(ee, Ee)
            }
          }
          return Be
        },
        dispose() {
          Be._passes.length = 0;
          for (const ee of Pe) {
            const Me = ee._shadowTaskState;
            Me && (Me._task.dispose(), ee._shadowTaskState = void 0)
          }
          Pe.clear()
        }
      };
      return Be
    }
    async function Ne(ee, Me) {
      ee._preloadPending = Me, await (ee._preloadShadowTask?.(Me)), ee._preloadPending === Me && (ee._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);