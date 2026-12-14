export const id = 182;
export const ids = [182];
export const modules = {
  9068: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      forgetOwnShaderPack: () => uT,
      forgetShaderPackActiveHint: () => KT,
      isOtherApiVersion: () => LT,
      isShaderPackActive: () => gT,
      loadOwnShaderPack: () => MT,
      pageShaderPackValidationVersion: () => ET,
      reconcileStoredShaderPackHint: () => cT,
      removeShaderPack: () => lT,
      removeShaderPackIf: () => bT,
      replaceShaderPack: () => kT,
      restoreOwnShaderPack: () => DT,
      saveShaderPack: () => ST,
      saveShaderPackIfNone: () => fT,
      shaderPackNeedsCheck: () => iT,
      storedPackOutcome: () => eT,
      storedShaderPackFiles: () => BT,
      switchShaderPack: () => AT,
      toStoredShaderPack: () => WT
    });
    var dT = NT(5407),
      yT = NT(5405),
      rT = NT(46),
      xT = NT(5374),
      YT = NT(1074),
      GT = NT(5427),
      oT = NT(5418),
      VT = NT(5436);
    const hT = "shaderPackOwn";
    let mT = null;

    function WT(TT, wT, NT) {
      return {
        manifest: TT.manifest,
        files: (0, dT.y)(TT.files),
        validation: wT,
        ...NT && {
          listing: NT
        }
      }
    }

    function BT(TT) {
      return Object.keys(TT.files).map((wT => ({
        path: wT,
        source: TT.files[wT]
      })))
    }
    let FT = Promise.resolve();

    function RT(TT) {
      const wT = FT.then(TT);
      return FT = wT.catch((() => {})), wT
    }

    function ST(TT, wT) {
      return RT((async () => {
        const NT = await XT(TT, wT);
        return NT && void 0 === TT.preset && await rT.e.removeItem(hT), NT
      }))
    }

    function AT(TT, wT) {
      return RT((async () => {
        const NT = await (0, oT.g)(!0);
        return !(null !== NT && void 0 === NT.preset && !await rT.e.setItem(hT, NT)) && (null === TT ? (await UT(), !0) : XT(TT, wT))
      }))
    }

    function DT(TT) {
      return RT((async () => {
        var wT;
        const NT = null !== (wT = await rT.e.getItem(hT)) && void 0 !== wT ? wT : null;
        return null !== NT && await XT(NT, TT) ? (await rT.e.removeItem(hT), NT) : null
      }))
    }
    async function MT() {
      var TT;
      return null !== (TT = await rT.e.getItem(hT)) && void 0 !== TT ? TT : null
    }

    function uT() {
      return RT((async () => {
        await rT.e.removeItem(hT)
      }))
    }

    function fT(TT, wT) {
      return RT((async () => null === await (0, oT.g)(!0) && XT(TT, wT)))
    }

    function kT(TT, wT, NT) {
      return RT((async () => JSON.stringify(await (0, oT.g)()) === JSON.stringify(TT) && (null === wT ? (await UT(), !0) : XT(wT, NT))))
    }
    async function XT(TT, wT) {
      const NT = await rT.e.setItem(oT.d, TT);
      return NT && jT(TT, wT), NT
    }
    async function UT() {
      await rT.e.removeItem(oT.d), (0, YT.f)(null)
    }

    function lT() {
      return RT(UT)
    }

    function bT(TT) {
      return RT((async () => {
        const wT = await (0, oT.g)(!0);
        return !(null === wT || !TT(wT)) && (await UT(), !0)
      }))
    }

    function gT(TT, wT) {
      return "active" === eT(TT, wT).kind
    }

    function eT(TT, wT) {
      var NT;
      if (null === TT) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, xT.f)(TT)) return {
        kind: "active"
      };
      if (LT(TT)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (NT = TT.validation) || void 0 === NT ? void 0 : NT.ok) && (TT.validation.failedInGame || !TT.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === wT) return {
        kind: "none",
        reason: "noCompiler"
      };
      const dT = iT(TT, wT);
      return !dT && TT.validation.ok ? {
        kind: "active"
      } : void 0 !== TT.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: dT ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function LT(TT) {
      return !(0, yT.j)(TT.manifest.apiVersion)
    }

    function ET(TT) {
      return mT ??= TT.eZ((0, VT.shaderPackTextures)()), mT
    }

    function iT(TT, wT) {
      var NT;
      return (null === (NT = TT.validation) || void 0 === NT ? void 0 : NT.headerVersion) !== ET(wT)
    }

    function cT(TT) {
      return RT((async () => {
        const wT = await (0, oT.g)(!0);
        (null !== TT || null !== wT && null !== (0, xT.h)(wT)) && jT(wT, TT)
      }))
    }

    function KT() {
      return RT((async () => {
        (0, YT.f)(null)
      }))
    }

    function jT(TT, wT) {
      null !== TT && gT(TT, wT) && !(0, GT.shaderPackPresetTestStopsForcing)(TT) ? (0, YT.f)(null !== (0, xT.h)(TT) ? "builtIn" : "active") : (0, YT.f)(null)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);