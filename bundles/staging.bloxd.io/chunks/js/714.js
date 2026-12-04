export const id = 714;
export const ids = [714];
export const modules = {
  67162: (FF, cF, IF) => {
    IF.d(cF, {
      createShadowTask: () => AF
    });
    var KF = null;

    function sF(FF) {
      return KF?.get(FF)
    }

    function AF(FF, cF) {
      const IF = new Set;
      0;
      const KF = {
        name: "ZG",
        engine: FF,
        bB: cF,
        _passes: [],
        async _preload() {
          const FF = [];
          for (const IF of cF.lights) {
            const cF = IF.shadowGenerator,
              KF = cF ? sF(cF) : null;
            cF?._preloadShadowTask && KF && FF.push(uF(cF, KF))
          }
          await Promise.all(FF)
        },
        record() {
          KF._passes.length = 0;
          for (const KF of cF.lights) {
            const AF = KF.shadowGenerator,
              uF = AF ? sF(AF) : null;
            if (AF?._ensureShadowTaskState && uF && !AF._preloadPending) {
              IF.add(AF);
              const KF = AF._ensureShadowTaskState(FF, cF, uF),
                sF = cF._renderableVersion;
              KF._task.record(), KF._recordedVersion = sF
            }
          }
        },
        execute() {
          let KF = 0;
          for (const AF of cF.lights) {
            const uF = AF.shadowGenerator,
              iF = uF ? sF(uF) : null;
            if (uF?._ensureShadowTaskState && uF._renderShadowMap && iF && !uF._preloadPending) {
              IF.add(uF);
              const sF = uF._shadowTaskState ?? null,
                AF = uF._ensureShadowTaskState(FF, cF, iF);
              if (AF !== sF || AF._recordedVersion !== cF._renderableVersion) {
                const FF = cF._renderableVersion;
                AF._task.record(), AF._recordedVersion = FF
              }
              KF += uF._renderShadowMap(FF, AF)
            }
          }
          return KF
        },
        dispose() {
          KF._passes.length = 0;
          for (const FF of IF) {
            const cF = FF._shadowTaskState;
            cF && (cF._task.dispose(), FF._shadowTaskState = void 0)
          }
          IF.clear()
        }
      };
      return KF
    }
    async function uF(FF, cF) {
      FF._preloadPending = cF, await (FF._preloadShadowTask?.(cF)), FF._preloadPending === cF && (FF._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);