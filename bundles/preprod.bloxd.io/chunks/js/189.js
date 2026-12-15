export const id = 189;
export const ids = [189];
export const modules = {
  9517: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      forgetOwnShaderPack: () => fD,
      forgetShaderPackActiveHint: () => ED,
      isOtherApiVersion: () => TD,
      isShaderPackActive: () => VD,
      loadOwnShaderPack: () => SD,
      pageShaderPackValidationVersion: () => iD,
      reconcileStoredShaderPackHint: () => KD,
      removeShaderPack: () => CD,
      removeShaderPackIf: () => ZD,
      replaceShaderPack: () => qD,
      restoreOwnShaderPack: () => LD,
      saveShaderPack: () => GD,
      saveShaderPackIfNone: () => nD,
      shaderPackNeedsCheck: () => mD,
      storedPackOutcome: () => bD,
      storedShaderPackFiles: () => yD,
      switchShaderPack: () => BD,
      toStoredShaderPack: () => eD
    });
    var kD = FD(5586),
      sD = FD(5579),
      UD = FD(27),
      xD = FD(5564),
      dD = FD(1062),
      uD = FD(5601),
      pD = FD(5597),
      zD = FD(5606);
    const jD = "shaderPackOwn";
    let tD = null;

    function eD(DD, JD, FD) {
      return {
        manifest: DD.manifest,
        files: (0, kD.B)(DD.files),
        validation: JD,
        ...FD && {
          listing: FD
        }
      }
    }

    function yD(DD) {
      return Object.keys(DD.files).map((JD => ({
        path: JD,
        source: DD.files[JD]
      })))
    }
    let hD = Promise.resolve();

    function rD(DD) {
      const JD = hD.then(DD);
      return hD = JD.catch((() => {})), JD
    }

    function GD(DD, JD) {
      return rD((async () => {
        const FD = await ID(DD, JD);
        return FD && void 0 === DD.preset && await UD.d.removeItem(jD), FD
      }))
    }

    function BD(DD, JD) {
      return rD((async () => {
        const FD = await (0, pD.i)(!0);
        return !(null !== FD && void 0 === FD.preset && !await UD.d.setItem(jD, FD)) && (null === DD ? (await cD(), !0) : ID(DD, JD))
      }))
    }

    function LD(DD) {
      return rD((async () => {
        var JD;
        const FD = null !== (JD = await UD.d.getItem(jD)) && void 0 !== JD ? JD : null;
        return null !== FD && await ID(FD, DD) ? (await UD.d.removeItem(jD), FD) : null
      }))
    }
    async function SD() {
      var DD;
      return null !== (DD = await UD.d.getItem(jD)) && void 0 !== DD ? DD : null
    }

    function fD() {
      return rD((async () => {
        await UD.d.removeItem(jD)
      }))
    }

    function nD(DD, JD) {
      return rD((async () => null === await (0, pD.i)(!0) && ID(DD, JD)))
    }

    function qD(DD, JD, FD) {
      return rD((async () => JSON.stringify(await (0, pD.i)()) === JSON.stringify(DD) && (null === JD ? (await cD(), !0) : ID(JD, FD))))
    }
    async function ID(DD, JD) {
      const FD = await UD.d.setItem(pD.e, DD);
      return FD && YD(DD, JD), FD
    }
    async function cD() {
      await UD.d.removeItem(pD.e), (0, dD.h)(null)
    }

    function CD() {
      return rD(cD)
    }

    function ZD(DD) {
      return rD((async () => {
        const JD = await (0, pD.i)(!0);
        return !(null === JD || !DD(JD)) && (await cD(), !0)
      }))
    }

    function VD(DD, JD) {
      return "active" === bD(DD, JD).kind
    }

    function bD(DD, JD) {
      var FD;
      if (null === DD) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, xD.h)(DD)) return {
        kind: "active"
      };
      if (TD(DD)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (FD = DD.validation) || void 0 === FD ? void 0 : FD.ok) && (DD.validation.failedInGame || !DD.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === JD) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kD = mD(DD, JD);
      return !kD && DD.validation.ok ? {
        kind: "active"
      } : void 0 !== DD.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kD ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function TD(DD) {
      return !(0, sD.g)(DD.manifest.apiVersion)
    }

    function iD(DD) {
      return tD ??= DD.VY((0, zD.shaderPackTextures)()), tD
    }

    function mD(DD, JD) {
      var FD;
      return (null === (FD = DD.validation) || void 0 === FD ? void 0 : FD.headerVersion) !== iD(JD)
    }

    function KD(DD) {
      return rD((async () => {
        const JD = await (0, pD.i)(!0);
        (null !== DD || null !== JD && null !== (0, xD.i)(JD)) && YD(JD, DD)
      }))
    }

    function ED() {
      return rD((async () => {
        (0, dD.h)(null)
      }))
    }

    function YD(DD, JD) {
      null !== DD && VD(DD, JD) && !(0, uD.shaderPackPresetTestStopsForcing)(DD) ? (0, dD.h)(null !== (0, xD.i)(DD) ? "builtIn" : "active") : (0, dD.h)(null)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);