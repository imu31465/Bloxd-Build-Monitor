export const id = 163;
export const ids = [163];
export const modules = {
  7993: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      forgetOwnShaderPack: () => hF,
      forgetShaderPackActiveHint: () => VF,
      isOtherApiVersion: () => LF,
      isShaderPackActive: () => mF,
      isShaderPackChangePending: () => TF,
      loadOwnShaderPack: () => DF,
      markShaderPackChangePending: () => MF,
      pageShaderPackValidationVersion: () => xF,
      reconcileStoredShaderPackHint: () => aF,
      removeShaderPack: () => QF,
      replaceShaderPack: () => OF,
      restoreOwnShaderPack: () => RF,
      saveShaderPack: () => yF,
      saveShaderPackIfNone: () => bF,
      shaderPackNeedsCheck: () => fF,
      storedPackOutcome: () => IF,
      storedShaderPackFiles: () => lF,
      switchShaderPack: () => JF,
      toStoredShaderPack: () => iF
    });
    var HF = pF(4112),
      oF = pF(4103),
      vF = pF(29),
      WF = pF(813),
      tF = pF(4123),
      KF = pF(4129),
      zF = pF(807);
    const CF = "shaderPackChangePending",
      qF = "shaderPackOwn";
    let gF = null;

    function iF(FF, jF, pF) {
      return {
        manifest: FF.manifest,
        files: (0, HF.u)(FF.files),
        validation: jF,
        ...pF && {
          listing: pF
        }
      }
    }

    function lF(FF) {
      return Object.keys(FF.files).map((jF => ({
        path: jF,
        source: FF.files[jF]
      })))
    }
    let sF = Promise.resolve();

    function ZF(FF) {
      const jF = sF.then(FF);
      return sF = jF.catch((() => {})), jF
    }

    function yF(FF, jF) {
      return ZF((async () => {
        const pF = await YF(FF, jF);
        return pF && (0, zF.p)(), pF && void 0 === FF.preset && await vF.f.removeItem(qF), pF
      }))
    }

    function JF(FF, jF) {
      return ZF((async () => {
        const pF = await (0, tF.f)(!0);
        if (null !== pF && void 0 === pF.preset && !await vF.f.setItem(qF, pF)) return !1;
        if (null === FF) return await XF(), !0;
        const HF = await YF(FF, jF);
        return HF && (0, zF.p)(), HF
      }))
    }

    function RF(FF) {
      return ZF((async () => {
        var jF;
        const pF = null !== (jF = await vF.f.getItem(qF)) && void 0 !== jF ? jF : null;
        return null !== pF && await YF(pF, FF) ? (await vF.f.removeItem(qF), (0, zF.p)(), pF) : null
      }))
    }
    async function DF() {
      var FF;
      return null !== (FF = await vF.f.getItem(qF)) && void 0 !== FF ? FF : null
    }

    function hF() {
      return ZF((async () => {
        await vF.f.removeItem(qF)
      }))
    }

    function bF(FF, jF) {
      return ZF((async () => null === await (0, tF.f)(!0) && YF(FF, jF)))
    }

    function OF(FF, jF, pF) {
      return ZF((async () => JSON.stringify(await (0, tF.f)()) === JSON.stringify(FF) && (null === jF ? (await XF(), !0) : YF(jF, pF))))
    }
    async function YF(FF, jF) {
      const pF = await vF.f.setItem(tF.c, FF);
      return pF && EF(FF, jF), pF
    }
    async function XF() {
      await vF.f.removeItem(tF.c), vF.j.removeItem(WF.d)
    }

    function QF() {
      return ZF(XF)
    }

    function mF(FF, jF) {
      return "active" === IF(FF, jF).kind
    }

    function IF(FF, jF) {
      var pF;
      if (null === FF) return {
        kind: "none",
        reason: "nothingStored"
      };
      if (LF(FF)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.ok) && !FF.validation.fromRecheck) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === jF) return {
        kind: "none",
        reason: "noCompiler"
      };
      const HF = fF(FF, jF);
      return !HF && FF.validation.ok ? {
        kind: "active"
      } : void 0 !== FF.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: HF ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function MF() {
      vF.l.setItem(CF, performance.timeOrigin)
    }

    function TF() {
      return vF.l.getItem(CF) === performance.timeOrigin
    }

    function LF(FF) {
      return !(0, oF.g)(FF.manifest.apiVersion)
    }

    function xF(FF) {
      return gF ??= FF.XV((0, KF.shaderPackTextures)()), gF
    }

    function fF(FF, jF) {
      var pF;
      return (null === (pF = FF.validation) || void 0 === pF ? void 0 : pF.headerVersion) !== xF(jF)
    }

    function aF(FF) {
      return ZF((async () => {
        EF(await (0, tF.f)(!0), FF)
      }))
    }

    function VF() {
      return ZF((async () => {
        vF.j.removeItem(WF.d)
      }))
    }

    function EF(FF, jF) {
      mF(FF, jF) ? vF.j.setItem(WF.d, !0) : vF.j.removeItem(WF.d)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);