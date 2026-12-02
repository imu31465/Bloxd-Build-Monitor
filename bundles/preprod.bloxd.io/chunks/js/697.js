export const id = 697;
export const ids = [697];
export const modules = {
  65985: (VV, XV, PV) => {
    PV.d(XV, {
      createShadowTask: () => fV
    });
    var tV = null;

    function pV(VV) {
      return tV?.get(VV)
    }

    function fV(VV, XV) {
      const PV = new Set;
      0;
      const tV = {
        name: "dc",
        engine: VV,
        RT: XV,
        _passes: [],
        async _preload() {
          const VV = [];
          for (const PV of XV.lights) {
            const XV = PV.shadowGenerator,
              tV = XV ? pV(XV) : null;
            XV?._preloadShadowTask && tV && VV.push(IV(XV, tV))
          }
          await Promise.all(VV)
        },
        record() {
          tV._passes.length = 0;
          for (const tV of XV.lights) {
            const fV = tV.shadowGenerator,
              IV = fV ? pV(fV) : null;
            if (fV?._ensureShadowTaskState && IV && !fV._preloadPending) {
              PV.add(fV);
              const tV = fV._ensureShadowTaskState(VV, XV, IV),
                pV = XV._renderableVersion;
              tV._task.record(), tV._recordedVersion = pV
            }
          }
        },
        execute() {
          let tV = 0;
          for (const fV of XV.lights) {
            const IV = fV.shadowGenerator,
              SV = IV ? pV(IV) : null;
            if (IV?._ensureShadowTaskState && IV._renderShadowMap && SV && !IV._preloadPending) {
              PV.add(IV);
              const pV = IV._shadowTaskState ?? null,
                fV = IV._ensureShadowTaskState(VV, XV, SV);
              if (fV !== pV || fV._recordedVersion !== XV._renderableVersion) {
                const VV = XV._renderableVersion;
                fV._task.record(), fV._recordedVersion = VV
              }
              tV += IV._renderShadowMap(VV, fV)
            }
          }
          return tV
        },
        dispose() {
          tV._passes.length = 0;
          for (const VV of PV) {
            const XV = VV._shadowTaskState;
            XV && (XV._task.dispose(), VV._shadowTaskState = void 0)
          }
          PV.clear()
        }
      };
      return tV
    }
    async function IV(VV, XV) {
      VV._preloadPending = XV, await (VV._preloadShadowTask?.(XV)), VV._preloadPending === XV && (VV._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);