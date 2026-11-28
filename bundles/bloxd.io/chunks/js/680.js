export const id = 680;
export const ids = [680];
export const modules = {
  64993: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      createShadowTask: () => nJ
    });
    var eJ = null;

    function sJ(JJ) {
      return eJ?.get(JJ)
    }

    function nJ(JJ, ZJ) {
      const cJ = new Set;
      0;
      const eJ = {
        name: "fh",
        engine: JJ,
        hg: ZJ,
        _passes: [],
        async _preload() {
          const JJ = [];
          for (const cJ of ZJ.lights) {
            const ZJ = cJ.shadowGenerator,
              eJ = ZJ ? sJ(ZJ) : null;
            ZJ?._preloadShadowTask && eJ && JJ.push(WJ(ZJ, eJ))
          }
          await Promise.all(JJ)
        },
        record() {
          eJ._passes.length = 0;
          for (const eJ of ZJ.lights) {
            const nJ = eJ.shadowGenerator,
              WJ = nJ ? sJ(nJ) : null;
            if (nJ?._ensureShadowTaskState && WJ && !nJ._preloadPending) {
              cJ.add(nJ);
              const eJ = nJ._ensureShadowTaskState(JJ, ZJ, WJ),
                sJ = ZJ._renderableVersion;
              eJ._task.record(), eJ._recordedVersion = sJ
            }
          }
        },
        execute() {
          let eJ = 0;
          for (const nJ of ZJ.lights) {
            const WJ = nJ.shadowGenerator,
              PJ = WJ ? sJ(WJ) : null;
            if (WJ?._ensureShadowTaskState && WJ._renderShadowMap && PJ && !WJ._preloadPending) {
              cJ.add(WJ);
              const sJ = WJ._shadowTaskState ?? null,
                nJ = WJ._ensureShadowTaskState(JJ, ZJ, PJ);
              if (nJ !== sJ || nJ._recordedVersion !== ZJ._renderableVersion) {
                const JJ = ZJ._renderableVersion;
                nJ._task.record(), nJ._recordedVersion = JJ
              }
              eJ += WJ._renderShadowMap(JJ, nJ)
            }
          }
          return eJ
        },
        dispose() {
          eJ._passes.length = 0;
          for (const JJ of cJ) {
            const ZJ = JJ._shadowTaskState;
            ZJ && (ZJ._task.dispose(), JJ._shadowTaskState = void 0)
          }
          cJ.clear()
        }
      };
      return eJ
    }
    async function WJ(JJ, ZJ) {
      JJ._preloadPending = ZJ, await (JJ._preloadShadowTask?.(ZJ)), JJ._preloadPending === ZJ && (JJ._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);