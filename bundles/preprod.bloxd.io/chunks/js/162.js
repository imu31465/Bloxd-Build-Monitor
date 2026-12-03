export const id = 162;
export const ids = [162];
export const modules = {
  8425: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      forgetOwnShaderPack: () => bI,
      forgetShaderPackActiveHint: () => LI,
      isOtherApiVersion: () => dI,
      isShaderPackActive: () => KI,
      loadOwnShaderPack: () => kI,
      pageShaderPackValidationVersion: () => jI,
      reconcileStoredShaderPackHint: () => ZI,
      removeShaderPack: () => vI,
      replaceShaderPack: () => SI,
      restoreOwnShaderPack: () => EI,
      saveShaderPack: () => XI,
      saveShaderPackIfNone: () => xI,
      shaderPackNeedsCheck: () => nI,
      storedPackOutcome: () => rI,
      storedShaderPackFiles: () => zI,
      switchShaderPack: () => wI,
      toStoredShaderPack: () => cI
    });
    var WI = sI(4532),
      QI = sI(4527),
      TI = sI(43),
      eI = sI(886),
      gI = sI(4553),
      MI = sI(4544),
      OI = sI(4561);
    const lI = "shaderPackOwn";
    let AI = null;

    function cI(II, RI, sI) {
      return {
        manifest: II.manifest,
        files: (0, WI.y)(II.files),
        validation: RI,
        ...sI && {
          listing: sI
        }
      }
    }

    function zI(II) {
      return Object.keys(II.files).map((RI => ({
        path: RI,
        source: II.files[RI]
      })))
    }
    let JI = Promise.resolve();

    function qI(II) {
      const RI = JI.then(II);
      return JI = RI.catch((() => {})), RI
    }

    function XI(II, RI) {
      return qI((async () => {
        const sI = await HI(II, RI);
        return sI && void 0 === II.preset && await TI.i.removeItem(lI), sI
      }))
    }

    function wI(II, RI) {
      return qI((async () => {
        const sI = await (0, MI.h)(!0);
        return !(null !== sI && void 0 === sI.preset && !await TI.i.setItem(lI, sI)) && (null === II ? (await pI(), !0) : HI(II, RI))
      }))
    }

    function EI(II) {
      return qI((async () => {
        var RI;
        const sI = null !== (RI = await TI.i.getItem(lI)) && void 0 !== RI ? RI : null;
        return null !== sI && await HI(sI, II) ? (await TI.i.removeItem(lI), sI) : null
      }))
    }
    async function kI() {
      var II;
      return null !== (II = await TI.i.getItem(lI)) && void 0 !== II ? II : null
    }

    function bI() {
      return qI((async () => {
        await TI.i.removeItem(lI)
      }))
    }

    function xI(II, RI) {
      return qI((async () => null === await (0, MI.h)(!0) && HI(II, RI)))
    }

    function SI(II, RI, sI) {
      return qI((async () => JSON.stringify(await (0, MI.h)()) === JSON.stringify(II) && (null === RI ? (await pI(), !0) : HI(RI, sI))))
    }
    async function HI(II, RI) {
      const sI = await TI.i.setItem(MI.e, II);
      return sI && CI(II, RI), sI
    }
    async function pI() {
      await TI.i.removeItem(MI.e), TI.j.removeItem(eI.b)
    }

    function vI() {
      return qI(pI)
    }

    function KI(II, RI) {
      return "active" === rI(II, RI).kind
    }

    function rI(II, RI) {
      var sI;
      if (null === II) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (dI(II)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (sI = II.validation) || void 0 === sI ? void 0 : sI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === RI) return {
        kind: "none",
        reason: "noCompiler"
      };
      const WI = nI(II, RI);
      return !WI && II.validation.ok ? {
        kind: "active"
      } : void 0 !== II.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: WI ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function dI(II) {
      return !(0, QI.g)(II.manifest.apiVersion)
    }

    function jI(II) {
      return AI ??= II.pY((0, OI.shaderPackTextures)()), AI
    }

    function nI(II, RI) {
      var sI;
      return (null === (sI = II.validation) || void 0 === sI ? void 0 : sI.headerVersion) !== jI(RI)
    }

    function ZI(II) {
      return qI((async () => {
        CI(await (0, MI.h)(!0), II)
      }))
    }

    function LI() {
      return qI((async () => {
        TI.j.removeItem(eI.b)
      }))
    }

    function CI(II, RI) {
      null !== II && KI(II, RI) && !(0, gI.shaderPackPresetTestStopsForcing)(II) ? TI.j.setItem(eI.b, !0) : TI.j.removeItem(eI.b)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);