export const id = 724;
export const ids = [724];
export const modules = {
  68354: (PP, JP, RP) => {
    RP.d(JP, {
      createShadowTask: () => sP
    });
    var AP = null;

    function fP(PP) {
      return AP?.get(PP)
    }

    function sP(PP, JP) {
      const RP = new Set;
      0;
      const AP = {
        name: "kg",
        engine: PP,
        Rp: JP,
        _passes: [],
        async _preload() {
          const PP = [];
          for (const RP of JP.lights) {
            const JP = RP.shadowGenerator,
              AP = JP ? fP(JP) : null;
            JP?._preloadShadowTask && AP && PP.push(SP(JP, AP))
          }
          await Promise.all(PP)
        },
        record() {
          AP._passes.length = 0;
          for (const AP of JP.lights) {
            const sP = AP.shadowGenerator,
              SP = sP ? fP(sP) : null;
            if (sP?._ensureShadowTaskState && SP && !sP._preloadPending) {
              RP.add(sP);
              const AP = sP._ensureShadowTaskState(PP, JP, SP),
                fP = JP._renderableVersion;
              AP._task.record(), AP._recordedVersion = fP
            }
          }
        },
        execute() {
          let AP = 0;
          for (const sP of JP.lights) {
            const SP = sP.shadowGenerator,
              GP = SP ? fP(SP) : null;
            if (SP?._ensureShadowTaskState && SP._renderShadowMap && GP && !SP._preloadPending) {
              RP.add(SP);
              const fP = SP._shadowTaskState ?? null,
                sP = SP._ensureShadowTaskState(PP, JP, GP);
              if (sP !== fP || sP._recordedVersion !== JP._renderableVersion) {
                const PP = JP._renderableVersion;
                sP._task.record(), sP._recordedVersion = PP
              }
              AP += SP._renderShadowMap(PP, sP)
            }
          }
          return AP
        },
        dispose() {
          AP._passes.length = 0;
          for (const PP of RP) {
            const JP = PP._shadowTaskState;
            JP && (JP._task.dispose(), PP._shadowTaskState = void 0)
          }
          RP.clear()
        }
      };
      return AP
    }
    async function SP(PP, JP) {
      PP._preloadPending = JP, await (PP._preloadShadowTask?.(JP)), PP._preloadPending === JP && (PP._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);