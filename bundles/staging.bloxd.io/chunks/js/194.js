export const id = 194;
export const ids = [194];
export const modules = {
  9895: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      forgetOwnShaderPack: () => ZI,
      forgetShaderPackActiveHint: () => jI,
      isOtherApiVersion: () => VI,
      isShaderPackActive: () => NI,
      loadOwnShaderPack: () => hI,
      pageShaderPackValidationVersion: () => bI,
      reconcileStoredShaderPackHint: () => GI,
      removeShaderPack: () => CI,
      removeShaderPackIf: () => FI,
      replaceShaderPack: () => yI,
      restoreOwnShaderPack: () => qI,
      saveShaderPack: () => XI,
      saveShaderPackIfNone: () => KI,
      shaderPackNeedsCheck: () => WI,
      storedPackOutcome: () => AI,
      storedShaderPackFiles: () => PI,
      switchShaderPack: () => HI,
      toStoredShaderPack: () => eI
    });
    var pI = iI(5841),
      rI = iI(5837),
      mI = iI(32),
      EI = iI(5809),
      gI = iI(1118),
      wI = iI(5853),
      MI = iI(5850),
      uI = iI(5858);
    const xI = "shaderPackOwn";
    let kI = null;

    function eI(II, JI, iI) {
      return {
        manifest: II.manifest,
        files: (0, pI.t)(II.files),
        validation: JI,
        ...iI && {
          listing: iI
        }
      }
    }

    function PI(II) {
      return Object.keys(II.files).map((JI => ({
        path: JI,
        source: II.files[JI]
      })))
    }
    let DI = Promise.resolve();

    function LI(II) {
      const JI = DI.then(II);
      return DI = JI.catch((() => {})), JI
    }

    function XI(II, JI) {
      return LI((async () => {
        const iI = await cI(II, JI);
        return iI && void 0 === II.preset && await mI.d.removeItem(xI), iI
      }))
    }

    function HI(II, JI) {
      return LI((async () => {
        const iI = await (0, MI.i)(!0);
        return !(null !== iI && void 0 === iI.preset && !await mI.d.setItem(xI, iI)) && (null === II ? (await nI(), !0) : cI(II, JI))
      }))
    }

    function qI(II) {
      return LI((async () => {
        var JI;
        const iI = null !== (JI = await mI.d.getItem(xI)) && void 0 !== JI ? JI : null;
        return null !== iI && await cI(iI, II) ? (await mI.d.removeItem(xI), iI) : null
      }))
    }
    async function hI() {
      var II;
      return null !== (II = await mI.d.getItem(xI)) && void 0 !== II ? II : null
    }

    function ZI() {
      return LI((async () => {
        await mI.d.removeItem(xI)
      }))
    }

    function KI(II, JI) {
      return LI((async () => null === await (0, MI.i)(!0) && cI(II, JI)))
    }

    function yI(II, JI, iI) {
      return LI((async () => JSON.stringify(await (0, MI.i)()) === JSON.stringify(II) && (null === JI ? (await nI(), !0) : cI(JI, iI))))
    }
    async function cI(II, JI) {
      const iI = await mI.d.setItem(MI.e, II);
      return iI && oI(II, JI), iI
    }
    async function nI() {
      await mI.d.removeItem(MI.e), (0, gI.f)(null)
    }

    function CI() {
      return LI(nI)
    }

    function FI(II) {
      return LI((async () => {
        const JI = await (0, MI.i)(!0);
        return !(null === JI || !II(JI)) && (await nI(), !0)
      }))
    }

    function NI(II, JI) {
      return "active" === AI(II, JI).kind
    }

    function AI(II, JI) {
      var iI;
      if (null === II) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, EI.e)(II)) return {
        kind: "active"
      };
      if (VI(II)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (iI = II.validation) || void 0 === iI ? void 0 : iI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === JI) return {
        kind: "none",
        reason: "noCompiler"
      };
      const pI = WI(II, JI);
      return !pI && II.validation.ok ? {
        kind: "active"
      } : void 0 !== II.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: pI ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function VI(II) {
      return !(0, rI.h)(II.manifest.apiVersion)
    }

    function bI(II) {
      return kI ??= II.uG((0, uI.shaderPackTextures)()), kI
    }

    function WI(II, JI) {
      var iI;
      return (null === (iI = II.validation) || void 0 === iI ? void 0 : iI.headerVersion) !== bI(JI)
    }

    function GI(II) {
      return LI((async () => {
        const JI = await (0, MI.i)(!0);
        (null !== II || null !== JI && null !== (0, EI.f)(JI)) && oI(JI, II)
      }))
    }

    function jI() {
      return LI((async () => {
        (0, gI.f)(null)
      }))
    }

    function oI(II, JI) {
      null !== II && NI(II, JI) && !(0, wI.shaderPackPresetTestStopsForcing)(II) ? (0, gI.f)(null !== (0, EI.f)(II) ? "builtIn" : "active") : (0, gI.f)(null)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);