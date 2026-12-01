export const id = 695;
export const ids = [695];
export const modules = {
  65834: (FF, jF, pF) => {
    pF.d(jF, {
      createShadowTask: () => vF
    });
    var HF = null;

    function oF(FF) {
      return HF?.get(FF)
    }

    function vF(FF, jF) {
      const pF = new Set;
      0;
      const HF = {
        name: "Lq",
        engine: FF,
        CZ: jF,
        _passes: [],
        async _preload() {
          const FF = [];
          for (const pF of jF.lights) {
            const jF = pF.shadowGenerator,
              HF = jF ? oF(jF) : null;
            jF?._preloadShadowTask && HF && FF.push(WF(jF, HF))
          }
          await Promise.all(FF)
        },
        record() {
          HF._passes.length = 0;
          for (const HF of jF.lights) {
            const vF = HF.shadowGenerator,
              WF = vF ? oF(vF) : null;
            if (vF?._ensureShadowTaskState && WF && !vF._preloadPending) {
              pF.add(vF);
              const HF = vF._ensureShadowTaskState(FF, jF, WF),
                oF = jF._renderableVersion;
              HF._task.record(), HF._recordedVersion = oF
            }
          }
        },
        execute() {
          let HF = 0;
          for (const vF of jF.lights) {
            const WF = vF.shadowGenerator,
              tF = WF ? oF(WF) : null;
            if (WF?._ensureShadowTaskState && WF._renderShadowMap && tF && !WF._preloadPending) {
              pF.add(WF);
              const oF = WF._shadowTaskState ?? null,
                vF = WF._ensureShadowTaskState(FF, jF, tF);
              if (vF !== oF || vF._recordedVersion !== jF._renderableVersion) {
                const FF = jF._renderableVersion;
                vF._task.record(), vF._recordedVersion = FF
              }
              HF += WF._renderShadowMap(FF, vF)
            }
          }
          return HF
        },
        dispose() {
          HF._passes.length = 0;
          for (const FF of pF) {
            const jF = FF._shadowTaskState;
            jF && (jF._task.dispose(), FF._shadowTaskState = void 0)
          }
          pF.clear()
        }
      };
      return HF
    }
    async function WF(FF, jF) {
      FF._preloadPending = jF, await (FF._preloadShadowTask?.(jF)), FF._preloadPending === jF && (FF._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);