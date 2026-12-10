export const id = 167;
export const ids = [167];
export const modules = {
  9140: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      forgetOwnShaderPack: () => YN,
      forgetShaderPackActiveHint: () => CN,
      isOtherApiVersion: () => sN,
      isShaderPackActive: () => bN,
      loadOwnShaderPack: () => XN,
      pageShaderPackValidationVersion: () => cN,
      reconcileStoredShaderPackHint: () => yN,
      removeShaderPack: () => ZN,
      replaceShaderPack: () => JN,
      restoreOwnShaderPack: () => RN,
      saveShaderPack: () => TN,
      saveShaderPackIfNone: () => gN,
      shaderPackNeedsCheck: () => oN,
      storedPackOutcome: () => GN,
      storedShaderPackFiles: () => LN,
      switchShaderPack: () => hN,
      toStoredShaderPack: () => dN
    });
    var tN = eN(5292),
      ON = eN(5290),
      VN = eN(40),
      uN = eN(1160),
      KN = eN(5303),
      HN = eN(5300),
      FN = eN(5307);
    const fN = "shaderPackOwn";
    let rN = null;

    function dN(NN, nN, eN) {
      return {
        manifest: NN.manifest,
        files: (0, tN.v)(NN.files),
        validation: nN,
        ...eN && {
          listing: eN
        }
      }
    }

    function LN(NN) {
      return Object.keys(NN.files).map((nN => ({
        path: nN,
        source: NN.files[nN]
      })))
    }
    let BN = Promise.resolve();

    function jN(NN) {
      const nN = BN.then(NN);
      return BN = nN.catch((() => {})), nN
    }

    function TN(NN, nN) {
      return jN((async () => {
        const eN = await iN(NN, nN);
        return eN && void 0 === NN.preset && await VN.e.removeItem(fN), eN
      }))
    }

    function hN(NN, nN) {
      return jN((async () => {
        const eN = await (0, HN.e)(!0);
        return !(null !== eN && void 0 === eN.preset && !await VN.e.setItem(fN, eN)) && (null === NN ? (await wN(), !0) : iN(NN, nN))
      }))
    }

    function RN(NN) {
      return jN((async () => {
        var nN;
        const eN = null !== (nN = await VN.e.getItem(fN)) && void 0 !== nN ? nN : null;
        return null !== eN && await iN(eN, NN) ? (await VN.e.removeItem(fN), eN) : null
      }))
    }
    async function XN() {
      var NN;
      return null !== (NN = await VN.e.getItem(fN)) && void 0 !== NN ? NN : null
    }

    function YN() {
      return jN((async () => {
        await VN.e.removeItem(fN)
      }))
    }

    function gN(NN, nN) {
      return jN((async () => null === await (0, HN.e)(!0) && iN(NN, nN)))
    }

    function JN(NN, nN, eN) {
      return jN((async () => JSON.stringify(await (0, HN.e)()) === JSON.stringify(NN) && (null === nN ? (await wN(), !0) : iN(nN, eN))))
    }
    async function iN(NN, nN) {
      const eN = await VN.e.setItem(HN.c, NN);
      return eN && MN(NN, nN), eN
    }
    async function wN() {
      await VN.e.removeItem(HN.c), VN.h.removeItem(uN.e)
    }

    function ZN() {
      return jN(wN)
    }

    function bN(NN, nN) {
      return "active" === GN(NN, nN).kind
    }

    function GN(NN, nN) {
      var eN;
      if (null === NN) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (sN(NN)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (eN = NN.validation) || void 0 === eN ? void 0 : eN.ok) && (NN.validation.failedInGame || !NN.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === nN) return {
        kind: "none",
        reason: "noCompiler"
      };
      const tN = oN(NN, nN);
      return !tN && NN.validation.ok ? {
        kind: "active"
      } : void 0 !== NN.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: tN ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function sN(NN) {
      return !(0, ON.e)(NN.manifest.apiVersion)
    }

    function cN(NN) {
      return rN ??= NN.Jm((0, FN.shaderPackTextures)()), rN
    }

    function oN(NN, nN) {
      var eN;
      return (null === (eN = NN.validation) || void 0 === eN ? void 0 : eN.headerVersion) !== cN(nN)
    }

    function yN(NN) {
      return jN((async () => {
        MN(await (0, HN.e)(!0), NN)
      }))
    }

    function CN() {
      return jN((async () => {
        VN.h.removeItem(uN.e)
      }))
    }

    function MN(NN, nN) {
      null !== NN && bN(NN, nN) && !(0, KN.shaderPackPresetTestStopsForcing)(NN) ? VN.h.setItem(uN.e, !0) : VN.h.removeItem(uN.e)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);