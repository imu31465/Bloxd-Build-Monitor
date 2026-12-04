export const id = 162;
export const ids = [162];
export const modules = {
  8463: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      forgetOwnShaderPack: () => tF,
      forgetShaderPackActiveHint: () => PF,
      isOtherApiVersion: () => CF,
      isShaderPackActive: () => DF,
      loadOwnShaderPack: () => VF,
      pageShaderPackValidationVersion: () => xF,
      reconcileStoredShaderPackHint: () => qF,
      removeShaderPack: () => eF,
      replaceShaderPack: () => pF,
      restoreOwnShaderPack: () => SF,
      saveShaderPack: () => BF,
      saveShaderPackIfNone: () => RF,
      shaderPackNeedsCheck: () => aF,
      storedPackOutcome: () => LF,
      storedShaderPackFiles: () => QF,
      switchShaderPack: () => JF,
      toStoredShaderPack: () => kF
    });
    var KF = IF(4446),
      sF = IF(4443),
      AF = IF(49),
      uF = IF(1138),
      iF = IF(4470),
      bF = IF(4461),
      oF = IF(4476);
    const rF = "shaderPackOwn";
    let GF = null;

    function kF(FF, cF, IF) {
      return {
        manifest: FF.manifest,
        files: (0, KF.u)(FF.files),
        validation: cF,
        ...IF && {
          listing: IF
        }
      }
    }

    function QF(FF) {
      return Object.keys(FF.files).map((cF => ({
        path: cF,
        source: FF.files[cF]
      })))
    }
    let YF = Promise.resolve();

    function zF(FF) {
      const cF = YF.then(FF);
      return YF = cF.catch((() => {})), cF
    }

    function BF(FF, cF) {
      return zF((async () => {
        const IF = await fF(FF, cF);
        return IF && void 0 === FF.preset && await AF.e.removeItem(rF), IF
      }))
    }

    function JF(FF, cF) {
      return zF((async () => {
        const IF = await (0, bF.i)(!0);
        return !(null !== IF && void 0 === IF.preset && !await AF.e.setItem(rF, IF)) && (null === FF ? (await MF(), !0) : fF(FF, cF))
      }))
    }

    function SF(FF) {
      return zF((async () => {
        var cF;
        const IF = null !== (cF = await AF.e.getItem(rF)) && void 0 !== cF ? cF : null;
        return null !== IF && await fF(IF, FF) ? (await AF.e.removeItem(rF), IF) : null
      }))
    }
    async function VF() {
      var FF;
      return null !== (FF = await AF.e.getItem(rF)) && void 0 !== FF ? FF : null
    }

    function tF() {
      return zF((async () => {
        await AF.e.removeItem(rF)
      }))
    }

    function RF(FF, cF) {
      return zF((async () => null === await (0, bF.i)(!0) && fF(FF, cF)))
    }

    function pF(FF, cF, IF) {
      return zF((async () => JSON.stringify(await (0, bF.i)()) === JSON.stringify(FF) && (null === cF ? (await MF(), !0) : fF(cF, IF))))
    }
    async function fF(FF, cF) {
      const IF = await AF.e.setItem(bF.e, FF);
      return IF && TF(FF, cF), IF
    }
    async function MF() {
      await AF.e.removeItem(bF.e), AF.g.removeItem(uF.b)
    }

    function eF() {
      return zF(MF)
    }

    function DF(FF, cF) {
      return "active" === LF(FF, cF).kind
    }

    function LF(FF, cF) {
      var IF;
      if (null === FF) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (CF(FF)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (IF = FF.validation) || void 0 === IF ? void 0 : IF.ok) && (FF.validation.failedInGame || !FF.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === cF) return {
        kind: "none",
        reason: "noCompiler"
      };
      const KF = aF(FF, cF);
      return !KF && FF.validation.ok ? {
        kind: "active"
      } : void 0 !== FF.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: KF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function CF(FF) {
      return !(0, sF.i)(FF.manifest.apiVersion)
    }

    function xF(FF) {
      return GF ??= FF.HZ((0, oF.shaderPackTextures)()), GF
    }

    function aF(FF, cF) {
      var IF;
      return (null === (IF = FF.validation) || void 0 === IF ? void 0 : IF.headerVersion) !== xF(cF)
    }

    function qF(FF) {
      return zF((async () => {
        TF(await (0, bF.i)(!0), FF)
      }))
    }

    function PF() {
      return zF((async () => {
        AF.g.removeItem(uF.b)
      }))
    }

    function TF(FF, cF) {
      null !== FF && DF(FF, cF) && !(0, iF.shaderPackPresetTestStopsForcing)(FF) ? AF.g.setItem(uF.b, !0) : AF.g.removeItem(uF.b)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);