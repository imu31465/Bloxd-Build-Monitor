export const id = 715;
export const ids = [715];
export const modules = {
  67444: (UU, uU, FU) => {
    FU.d(uU, {
      createShadowTask: () => gU
    });
    var tU = null;

    function aU(UU) {
      return tU?.get(UU)
    }

    function gU(UU, uU) {
      const FU = new Set;
      0;
      const tU = {
        name: "Xo",
        engine: UU,
        de: uU,
        _passes: [],
        async _preload() {
          const UU = [];
          for (const FU of uU.lights) {
            const uU = FU.shadowGenerator,
              tU = uU ? aU(uU) : null;
            uU?._preloadShadowTask && tU && UU.push(pU(uU, tU))
          }
          await Promise.all(UU)
        },
        record() {
          tU._passes.length = 0;
          for (const tU of uU.lights) {
            const gU = tU.shadowGenerator,
              pU = gU ? aU(gU) : null;
            if (gU?._ensureShadowTaskState && pU && !gU._preloadPending) {
              FU.add(gU);
              const tU = gU._ensureShadowTaskState(UU, uU, pU),
                aU = uU._renderableVersion;
              tU._task.record(), tU._recordedVersion = aU
            }
          }
        },
        execute() {
          let tU = 0;
          for (const gU of uU.lights) {
            const pU = gU.shadowGenerator,
              nU = pU ? aU(pU) : null;
            if (pU?._ensureShadowTaskState && pU._renderShadowMap && nU && !pU._preloadPending) {
              FU.add(pU);
              const aU = pU._shadowTaskState ?? null,
                gU = pU._ensureShadowTaskState(UU, uU, nU);
              if (gU !== aU || gU._recordedVersion !== uU._renderableVersion) {
                const UU = uU._renderableVersion;
                gU._task.record(), gU._recordedVersion = UU
              }
              tU += pU._renderShadowMap(UU, gU)
            }
          }
          return tU
        },
        dispose() {
          tU._passes.length = 0;
          for (const UU of FU) {
            const uU = UU._shadowTaskState;
            uU && (uU._task.dispose(), UU._shadowTaskState = void 0)
          }
          FU.clear()
        }
      };
      return tU
    }
    async function pU(UU, uU) {
      UU._preloadPending = uU, await (UU._preloadShadowTask?.(uU)), UU._preloadPending === uU && (UU._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);