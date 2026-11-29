export const id = 680;
export const ids = [680];
export const modules = {
  64891: (XX, RX, CX) => {
    CX.d(RX, {
      createShadowTask: () => nX
    });
    var fX = null;

    function aX(XX) {
      return fX?.get(XX)
    }

    function nX(XX, RX) {
      const CX = new Set;
      0;
      const fX = {
        name: "Hd",
        engine: XX,
        fe: RX,
        _passes: [],
        async _preload() {
          const XX = [];
          for (const CX of RX.lights) {
            const RX = CX.shadowGenerator,
              fX = RX ? aX(RX) : null;
            RX?._preloadShadowTask && fX && XX.push(AX(RX, fX))
          }
          await Promise.all(XX)
        },
        record() {
          fX._passes.length = 0;
          for (const fX of RX.lights) {
            const nX = fX.shadowGenerator,
              AX = nX ? aX(nX) : null;
            if (nX?._ensureShadowTaskState && AX && !nX._preloadPending) {
              CX.add(nX);
              const fX = nX._ensureShadowTaskState(XX, RX, AX),
                aX = RX._renderableVersion;
              fX._task.record(), fX._recordedVersion = aX
            }
          }
        },
        execute() {
          let fX = 0;
          for (const nX of RX.lights) {
            const AX = nX.shadowGenerator,
              oX = AX ? aX(AX) : null;
            if (AX?._ensureShadowTaskState && AX._renderShadowMap && oX && !AX._preloadPending) {
              CX.add(AX);
              const aX = AX._shadowTaskState ?? null,
                nX = AX._ensureShadowTaskState(XX, RX, oX);
              if (nX !== aX || nX._recordedVersion !== RX._renderableVersion) {
                const XX = RX._renderableVersion;
                nX._task.record(), nX._recordedVersion = XX
              }
              fX += AX._renderShadowMap(XX, nX)
            }
          }
          return fX
        },
        dispose() {
          fX._passes.length = 0;
          for (const XX of CX) {
            const RX = XX._shadowTaskState;
            RX && (RX._task.dispose(), XX._shadowTaskState = void 0)
          }
          CX.clear()
        }
      };
      return fX
    }
    async function AX(XX, RX) {
      XX._preloadPending = RX, await (XX._preloadShadowTask?.(RX)), XX._preloadPending === RX && (XX._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);