export const id = 183;
export const ids = [183];
export const modules = {
  9204: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      forgetOwnShaderPack: () => cO,
      forgetShaderPackActiveHint: () => lO,
      isOtherApiVersion: () => jO,
      isShaderPackActive: () => pO,
      loadOwnShaderPack: () => KO,
      pageShaderPackValidationVersion: () => sO,
      reconcileStoredShaderPackHint: () => iO,
      removeShaderPack: () => vO,
      removeShaderPackIf: () => JO,
      replaceShaderPack: () => fO,
      restoreOwnShaderPack: () => RO,
      saveShaderPack: () => DO,
      saveShaderPackIfNone: () => FO,
      shaderPackNeedsCheck: () => oO,
      storedPackOutcome: () => mO,
      storedShaderPackFiles: () => gO,
      switchShaderPack: () => UO,
      toStoredShaderPack: () => tO
    });
    var kO = EO(5400),
      LO = EO(5394),
      zO = EO(32),
      nO = EO(5354),
      dO = EO(1001),
      BO = EO(5416),
      HO = EO(5411),
      QO = EO(5425);
    const hO = "shaderPackOwn";
    let VO = null;

    function tO(OO, yO, EO) {
      return {
        manifest: OO.manifest,
        files: (0, kO.q)(OO.files),
        validation: yO,
        ...EO && {
          listing: EO
        }
      }
    }

    function gO(OO) {
      return Object.keys(OO.files).map((yO => ({
        path: yO,
        source: OO.files[yO]
      })))
    }
    let wO = Promise.resolve();

    function bO(OO) {
      const yO = wO.then(OO);
      return wO = yO.catch((() => {})), yO
    }

    function DO(OO, yO) {
      return bO((async () => {
        const EO = await GO(OO, yO);
        return EO && void 0 === OO.preset && await zO.g.removeItem(hO), EO
      }))
    }

    function UO(OO, yO) {
      return bO((async () => {
        const EO = await (0, HO.h)(!0);
        return !(null !== EO && void 0 === EO.preset && !await zO.g.setItem(hO, EO)) && (null === OO ? (await ZO(), !0) : GO(OO, yO))
      }))
    }

    function RO(OO) {
      return bO((async () => {
        var yO;
        const EO = null !== (yO = await zO.g.getItem(hO)) && void 0 !== yO ? yO : null;
        return null !== EO && await GO(EO, OO) ? (await zO.g.removeItem(hO), EO) : null
      }))
    }
    async function KO() {
      var OO;
      return null !== (OO = await zO.g.getItem(hO)) && void 0 !== OO ? OO : null
    }

    function cO() {
      return bO((async () => {
        await zO.g.removeItem(hO)
      }))
    }

    function FO(OO, yO) {
      return bO((async () => null === await (0, HO.h)(!0) && GO(OO, yO)))
    }

    function fO(OO, yO, EO) {
      return bO((async () => JSON.stringify(await (0, HO.h)()) === JSON.stringify(OO) && (null === yO ? (await ZO(), !0) : GO(yO, EO))))
    }
    async function GO(OO, yO) {
      const EO = await zO.g.setItem(HO.d, OO);
      return EO && TO(OO, yO), EO
    }
    async function ZO() {
      await zO.g.removeItem(HO.d), (0, dO.g)(null)
    }

    function vO() {
      return bO(ZO)
    }

    function JO(OO) {
      return bO((async () => {
        const yO = await (0, HO.h)(!0);
        return !(null === yO || !OO(yO)) && (await ZO(), !0)
      }))
    }

    function pO(OO, yO) {
      return "active" === mO(OO, yO).kind
    }

    function mO(OO, yO) {
      var EO;
      if (null === OO) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, nO.c)(OO)) return {
        kind: "active"
      };
      if (jO(OO)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (EO = OO.validation) || void 0 === EO ? void 0 : EO.ok) && (OO.validation.failedInGame || !OO.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === yO) return {
        kind: "none",
        reason: "noCompiler"
      };
      const kO = oO(OO, yO);
      return !kO && OO.validation.ok ? {
        kind: "active"
      } : void 0 !== OO.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: kO ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function jO(OO) {
      return !(0, LO.i)(OO.manifest.apiVersion)
    }

    function sO(OO) {
      return VO ??= OO.zN((0, QO.shaderPackTextures)()), VO
    }

    function oO(OO, yO) {
      var EO;
      return (null === (EO = OO.validation) || void 0 === EO ? void 0 : EO.headerVersion) !== sO(yO)
    }

    function iO(OO) {
      return bO((async () => {
        const yO = await (0, HO.h)(!0);
        (null !== OO || null !== yO && null !== (0, nO.e)(yO)) && TO(yO, OO)
      }))
    }

    function lO() {
      return bO((async () => {
        (0, dO.g)(null)
      }))
    }

    function TO(OO, yO) {
      null !== OO && pO(OO, yO) && !(0, BO.shaderPackPresetTestStopsForcing)(OO) ? (0, dO.g)(null !== (0, nO.e)(OO) ? "builtIn" : "active") : (0, dO.g)(null)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);