export const id = 168;
export const ids = [168];
export const modules = {
  8754: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      forgetOwnShaderPack: () => ZP,
      forgetShaderPackActiveHint: () => XP,
      isOtherApiVersion: () => WP,
      isShaderPackActive: () => YP,
      loadOwnShaderPack: () => HP,
      pageShaderPackValidationVersion: () => mP,
      reconcileStoredShaderPackHint: () => rP,
      removeShaderPack: () => aP,
      replaceShaderPack: () => DP,
      restoreOwnShaderPack: () => LP,
      saveShaderPack: () => pP,
      saveShaderPackIfNone: () => nP,
      shaderPackNeedsCheck: () => OP,
      storedPackOutcome: () => iP,
      storedShaderPackFiles: () => vP,
      switchShaderPack: () => xP,
      toStoredShaderPack: () => jP
    });
    var AP = RP(5006),
      fP = RP(5002),
      sP = RP(36),
      SP = RP(1170),
      GP = RP(5030),
      lP = RP(5023),
      wP = RP(5037);
    const IP = "shaderPackOwn";
    let gP = null;

    function jP(PP, JP, RP) {
      return {
        manifest: PP.manifest,
        files: (0, AP.y)(PP.files),
        validation: JP,
        ...RP && {
          listing: RP
        }
      }
    }

    function vP(PP) {
      return Object.keys(PP.files).map((JP => ({
        path: JP,
        source: PP.files[JP]
      })))
    }
    let yP = Promise.resolve();

    function zP(PP) {
      const JP = yP.then(PP);
      return yP = JP.catch((() => {})), JP
    }

    function pP(PP, JP) {
      return zP((async () => {
        const RP = await TP(PP, JP);
        return RP && void 0 === PP.preset && await sP.g.removeItem(IP), RP
      }))
    }

    function xP(PP, JP) {
      return zP((async () => {
        const RP = await (0, lP.c)(!0);
        return !(null !== RP && void 0 === RP.preset && !await sP.g.setItem(IP, RP)) && (null === PP ? (await hP(), !0) : TP(PP, JP))
      }))
    }

    function LP(PP) {
      return zP((async () => {
        var JP;
        const RP = null !== (JP = await sP.g.getItem(IP)) && void 0 !== JP ? JP : null;
        return null !== RP && await TP(RP, PP) ? (await sP.g.removeItem(IP), RP) : null
      }))
    }
    async function HP() {
      var PP;
      return null !== (PP = await sP.g.getItem(IP)) && void 0 !== PP ? PP : null
    }

    function ZP() {
      return zP((async () => {
        await sP.g.removeItem(IP)
      }))
    }

    function nP(PP, JP) {
      return zP((async () => null === await (0, lP.c)(!0) && TP(PP, JP)))
    }

    function DP(PP, JP, RP) {
      return zP((async () => JSON.stringify(await (0, lP.c)()) === JSON.stringify(PP) && (null === JP ? (await hP(), !0) : TP(JP, RP))))
    }
    async function TP(PP, JP) {
      const RP = await sP.g.setItem(lP.b, PP);
      return RP && oP(PP, JP), RP
    }
    async function hP() {
      await sP.g.removeItem(lP.b), sP.h.removeItem(SP.b)
    }

    function aP() {
      return zP(hP)
    }

    function YP(PP, JP) {
      return "active" === iP(PP, JP).kind
    }

    function iP(PP, JP) {
      var RP;
      if (null === PP) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (WP(PP)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (RP = PP.validation) || void 0 === RP ? void 0 : RP.ok) && (PP.validation.failedInGame || !PP.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === JP) return {
        kind: "none",
        reason: "noCompiler"
      };
      const AP = OP(PP, JP);
      return !AP && PP.validation.ok ? {
        kind: "active"
      } : void 0 !== PP.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: AP ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function WP(PP) {
      return !(0, fP.h)(PP.manifest.apiVersion)
    }

    function mP(PP) {
      return gP ??= PP.pC((0, wP.shaderPackTextures)()), gP
    }

    function OP(PP, JP) {
      var RP;
      return (null === (RP = PP.validation) || void 0 === RP ? void 0 : RP.headerVersion) !== mP(JP)
    }

    function rP(PP) {
      return zP((async () => {
        oP(await (0, lP.c)(!0), PP)
      }))
    }

    function XP() {
      return zP((async () => {
        sP.h.removeItem(SP.b)
      }))
    }

    function oP(PP, JP) {
      null !== PP && YP(PP, JP) && !(0, GP.shaderPackPresetTestStopsForcing)(PP) ? sP.h.setItem(SP.b, !0) : sP.h.removeItem(SP.b)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);