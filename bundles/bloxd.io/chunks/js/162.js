export const id = 162;
export const ids = [162];
export const modules = {
  8323: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      forgetOwnShaderPack: () => vU,
      forgetShaderPackActiveHint: () => ZU,
      isOtherApiVersion: () => cU,
      isShaderPackActive: () => EU,
      loadOwnShaderPack: () => CU,
      pageShaderPackValidationVersion: () => zU,
      reconcileStoredShaderPackHint: () => SU,
      removeShaderPack: () => hU,
      replaceShaderPack: () => sU,
      restoreOwnShaderPack: () => qU,
      saveShaderPack: () => eU,
      saveShaderPackIfNone: () => iU,
      shaderPackNeedsCheck: () => JU,
      storedPackOutcome: () => yU,
      storedShaderPackFiles: () => KU,
      switchShaderPack: () => bU,
      toStoredShaderPack: () => WU
    });
    var tU = FU(4605),
      aU = FU(4600),
      gU = FU(34),
      pU = FU(858),
      nU = FU(4621),
      NU = FU(4616),
      dU = FU(4628);
    const AU = "shaderPackOwn";
    let oU = null;

    function WU(UU, uU, FU) {
      return {
        manifest: UU.manifest,
        files: (0, tU.r)(UU.files),
        validation: uU,
        ...FU && {
          listing: FU
        }
      }
    }

    function KU(UU) {
      return Object.keys(UU.files).map((uU => ({
        path: uU,
        source: UU.files[uU]
      })))
    }
    let xU = Promise.resolve();

    function LU(UU) {
      const uU = xU.then(UU);
      return xU = uU.catch((() => {})), uU
    }

    function eU(UU, uU) {
      return LU((async () => {
        const FU = await GU(UU, uU);
        return FU && void 0 === UU.preset && await gU.e.removeItem(AU), FU
      }))
    }

    function bU(UU, uU) {
      return LU((async () => {
        const FU = await (0, NU.g)(!0);
        return !(null !== FU && void 0 === FU.preset && !await gU.e.setItem(AU, FU)) && (null === UU ? (await PU(), !0) : GU(UU, uU))
      }))
    }

    function qU(UU) {
      return LU((async () => {
        var uU;
        const FU = null !== (uU = await gU.e.getItem(AU)) && void 0 !== uU ? uU : null;
        return null !== FU && await GU(FU, UU) ? (await gU.e.removeItem(AU), FU) : null
      }))
    }
    async function CU() {
      var UU;
      return null !== (UU = await gU.e.getItem(AU)) && void 0 !== UU ? UU : null
    }

    function vU() {
      return LU((async () => {
        await gU.e.removeItem(AU)
      }))
    }

    function iU(UU, uU) {
      return LU((async () => null === await (0, NU.g)(!0) && GU(UU, uU)))
    }

    function sU(UU, uU, FU) {
      return LU((async () => JSON.stringify(await (0, NU.g)()) === JSON.stringify(UU) && (null === uU ? (await PU(), !0) : GU(uU, FU))))
    }
    async function GU(UU, uU) {
      const FU = await gU.e.setItem(NU.d, UU);
      return FU && jU(UU, uU), FU
    }
    async function PU() {
      await gU.e.removeItem(NU.d), gU.g.removeItem(pU.b)
    }

    function hU() {
      return LU(PU)
    }

    function EU(UU, uU) {
      return "active" === yU(UU, uU).kind
    }

    function yU(UU, uU) {
      var FU;
      if (null === UU) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (cU(UU)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.ok) && (UU.validation.failedInGame || !UU.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === uU) return {
        kind: "none",
        reason: "noCompiler"
      };
      const tU = JU(UU, uU);
      return !tU && UU.validation.ok ? {
        kind: "active"
      } : void 0 !== UU.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: tU ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function cU(UU) {
      return !(0, aU.i)(UU.manifest.apiVersion)
    }

    function zU(UU) {
      return oU ??= UU.Rm((0, dU.shaderPackTextures)()), oU
    }

    function JU(UU, uU) {
      var FU;
      return (null === (FU = UU.validation) || void 0 === FU ? void 0 : FU.headerVersion) !== zU(uU)
    }

    function SU(UU) {
      return LU((async () => {
        jU(await (0, NU.g)(!0), UU)
      }))
    }

    function ZU() {
      return LU((async () => {
        gU.g.removeItem(pU.b)
      }))
    }

    function jU(UU, uU) {
      null !== UU && EU(UU, uU) && !(0, nU.shaderPackPresetTestStopsForcing)(UU) ? gU.g.setItem(pU.b, !0) : gU.g.removeItem(pU.b)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);