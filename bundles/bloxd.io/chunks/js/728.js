export const id = 728;
export const ids = [728];
export const modules = {
  68668: (NN, nN, eN) => {
    eN.d(nN, {
      createShadowTask: () => VN
    });
    var tN = null;

    function ON(NN) {
      return tN?.get(NN)
    }

    function VN(NN, nN) {
      const eN = new Set;
      0;
      const tN = {
        name: "Qr",
        engine: NN,
        VT: nN,
        _passes: [],
        async _preload() {
          const NN = [];
          for (const eN of nN.lights) {
            const nN = eN.shadowGenerator,
              tN = nN ? ON(nN) : null;
            nN?._preloadShadowTask && tN && NN.push(uN(nN, tN))
          }
          await Promise.all(NN)
        },
        record() {
          tN._passes.length = 0;
          for (const tN of nN.lights) {
            const VN = tN.shadowGenerator,
              uN = VN ? ON(VN) : null;
            if (VN?._ensureShadowTaskState && uN && !VN._preloadPending) {
              eN.add(VN);
              const tN = VN._ensureShadowTaskState(NN, nN, uN),
                ON = nN._renderableVersion;
              tN._task.record(), tN._recordedVersion = ON
            }
          }
        },
        execute() {
          let tN = 0;
          for (const VN of nN.lights) {
            const uN = VN.shadowGenerator,
              KN = uN ? ON(uN) : null;
            if (uN?._ensureShadowTaskState && uN._renderShadowMap && KN && !uN._preloadPending) {
              eN.add(uN);
              const ON = uN._shadowTaskState ?? null,
                VN = uN._ensureShadowTaskState(NN, nN, KN);
              if (VN !== ON || VN._recordedVersion !== nN._renderableVersion) {
                const NN = nN._renderableVersion;
                VN._task.record(), VN._recordedVersion = NN
              }
              tN += uN._renderShadowMap(NN, VN)
            }
          }
          return tN
        },
        dispose() {
          tN._passes.length = 0;
          for (const NN of eN) {
            const nN = NN._shadowTaskState;
            nN && (nN._task.dispose(), NN._shadowTaskState = void 0)
          }
          eN.clear()
        }
      };
      return tN
    }
    async function uN(NN, nN) {
      NN._preloadPending = nN, await (NN._preloadShadowTask?.(nN)), NN._preloadPending === nN && (NN._preloadPending = void 0)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);