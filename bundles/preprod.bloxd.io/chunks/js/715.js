export const id = 715;
export const ids = [715];
export const modules = {
  67200: (II, RI, sI) => {
    sI.d(RI, {
      createShadowTask: () => TI
    });
    var WI = null;

    function QI(II) {
      return WI?.get(II)
    }

    function TI(II, RI) {
      const sI = new Set;
      0;
      const WI = {
        name: "LA",
        engine: II,
        Uq: RI,
        _passes: [],
        async _preload() {
          const II = [];
          for (const sI of RI.lights) {
            const RI = sI.shadowGenerator,
              WI = RI ? QI(RI) : null;
            RI?._preloadShadowTask && WI && II.push(eI(RI, WI))
          }
          await Promise.all(II)
        },
        record() {
          WI._passes.length = 0;
          for (const WI of RI.lights) {
            const TI = WI.shadowGenerator,
              eI = TI ? QI(TI) : null;
            if (TI?._ensureShadowTaskState && eI && !TI._preloadPending) {
              sI.add(TI);
              const WI = TI._ensureShadowTaskState(II, RI, eI),
                QI = RI._renderableVersion;
              WI._task.record(), WI._recordedVersion = QI
            }
          }
        },
        execute() {
          let WI = 0;
          for (const TI of RI.lights) {
            const eI = TI.shadowGenerator,
              gI = eI ? QI(eI) : null;
            if (eI?._ensureShadowTaskState && eI._renderShadowMap && gI && !eI._preloadPending) {
              sI.add(eI);
              const QI = eI._shadowTaskState ?? null,
                TI = eI._ensureShadowTaskState(II, RI, gI);
              if (TI !== QI || TI._recordedVersion !== RI._renderableVersion) {
                const II = RI._renderableVersion;
                TI._task.record(), TI._recordedVersion = II
              }
              WI += eI._renderShadowMap(II, TI)
            }
          }
          return WI
        },
        dispose() {
          WI._passes.length = 0;
          for (const II of sI) {
            const RI = II._shadowTaskState;
            RI && (RI._task.dispose(), II._shadowTaskState = void 0)
          }
          sI.clear()
        }
      };
      return WI
    }
    async function eI(II, RI) {
      II._preloadPending = RI, await (II._preloadShadowTask?.(RI)), II._preloadPending === RI && (II._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);