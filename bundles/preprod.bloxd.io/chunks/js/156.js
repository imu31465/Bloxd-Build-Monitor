export const id = 156;
export const ids = [155, 156];
export const modules = {
  7886: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      forgetShaderPackActiveHint: () => sC,
      isOtherApiVersion: () => uC,
      isShaderPackActive: () => EC,
      isShaderPackChangePending: () => wC,
      markShaderPackChangePending: () => nC,
      pageShaderPackValidationVersion: () => jC,
      reconcileStoredShaderPackHint: () => BC,
      removeShaderPack: () => RC,
      replaceShaderPack: () => yC,
      saveShaderPack: () => rC,
      shaderPackNeedsCheck: () => SC,
      storedPackOutcome: () => xC,
      storedShaderPackFiles: () => hC,
      toStoredShaderPack: () => cC
    });
    var oC = lC(6206),
      aC = lC(6198),
      PC = lC(46),
      AC = lC(4965),
      KC = lC(7893),
      LC = lC(7869);
    const vC = "shaderPackChangePending";
    let bC = null;

    function cC(CC, DC, lC) {
      return {
        manifest: CC.manifest,
        files: (0, oC.A)(CC.files),
        validation: DC,
        ...lC && {
          listing: lC
        }
      }
    }

    function hC(CC) {
      return Object.keys(CC.files).map((DC => ({
        path: DC,
        source: CC.files[DC]
      })))
    }
    let kC = Promise.resolve();

    function QC(CC) {
      const DC = kC.then(CC);
      return kC = DC.catch((() => {})), DC
    }

    function rC(CC, DC) {
      return QC((() => iC(CC, DC)))
    }

    function yC(CC, DC, lC) {
      return QC((async () => JSON.stringify(await (0, KC.h)()) === JSON.stringify(CC) && (null === DC ? (await XC(), !0) : iC(DC, lC))))
    }
    async function iC(CC, DC) {
      const lC = await PC.h.setItem(KC.d, CC);
      return lC && ZC(CC, DC), lC
    }
    async function XC() {
      await PC.h.removeItem(KC.d), PC.i.removeItem(AC.e)
    }

    function RC() {
      return QC(XC)
    }

    function EC(CC, DC) {
      return "active" === xC(CC, DC).kind
    }

    function xC(CC, DC) {
      var lC;
      return null === CC ? {
        kind: "none",
        reason: "nothingStored"
      } : uC(CC) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) || CC.validation.fromRecheck ? null === DC ? {
        kind: "none",
        reason: "noCompiler"
      } : SC(CC, DC) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : CC.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function nC() {
      PC.m.setItem(vC, performance.timeOrigin)
    }

    function wC() {
      return PC.m.getItem(vC) === performance.timeOrigin
    }

    function uC(CC) {
      return !(0, aC.i)(CC.manifest.apiVersion)
    }

    function jC(CC) {
      return bC ??= CC.tV((0, LC.shaderPackTextures)()), bC
    }

    function SC(CC, DC) {
      var lC;
      return (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.headerVersion) !== jC(DC)
    }

    function BC(CC) {
      return QC((async () => {
        ZC(await (0, KC.h)(!0), CC)
      }))
    }

    function sC() {
      return QC((async () => {
        PC.i.removeItem(AC.e)
      }))
    }

    function ZC(CC, DC) {
      EC(CC, DC) ? PC.i.setItem(AC.e, !0) : PC.i.removeItem(AC.e)
    }
  },
  7869: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      loadShaderPackTextures: () => AC,
      shaderPackTextures: () => KC
    });
    var oC = lC(6206);
    let aC = null,
      PC = null;

    function AC() {
      return PC ??= Promise.all([lC.e(86), lC.e(215)]).then((() => lC(43023))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: DC,
          textureNameToIndex: lC,
          textureAnimationData: PC
        } = CC;
        return aC ??= (0, oC.m)(lC, PC, DC), aC
      })), PC
    }

    function KC() {
      if (null === aC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);