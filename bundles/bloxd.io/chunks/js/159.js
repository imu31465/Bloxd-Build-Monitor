export const id = 159;
export const ids = [159];
export const modules = {
  54607: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      compilePagePack: () => vC,
      prefetchCompiler: () => KC,
      reconcileHint: () => LC
    });
    var oC = lC(7851),
      aC = lC(7886),
      PC = lC(7869),
      AC = lC(7882);

    function KC() {
      (0, oC.loadPageShaderPackCompiler)()
    }
    async function LC() {
      const CC = await (0, oC.loadPageShaderPackCompiler)();
      await (CC ? (0, aC.reconcileStoredShaderPackHint)(CC) : (0, aC.forgetShaderPackActiveHint)())
    }
    async function vC(CC) {
      const DC = await (0, oC.loadPageShaderPackCompiler)();
      if (!DC) return {
        status: "none"
      };
      const lC = await (0, AC.e)(CC, DC),
        KC = (0, aC.storedPackOutcome)(lC, DC);
      if ("none" === KC.kind) return {
        status: "none"
      };
      const LC = DC.FDC((0, aC.storedShaderPackFiles)(lC), (0, PC.shaderPackTextures)());
      if ("blocked" === KC.kind) return {
        status: "blocked",
        messageKey: KC.messageKey,
        variants: 0 === LC.errors.length ? LC.variants : null
      };
      if (LC.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", LC.errors), {
        status: "none"
      };
      const {
        name: vC,
        keepCircleShadows: bC
      } = lC.manifest;
      return {
        status: "active",
        pack: {
          name: vC,
          variants: LC.variants,
          keepCircleShadows: !0 === bC
        }
      }
    }
  },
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
  7882: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      i: () => KC
    });
    var oC = lC(7886),
      aC = lC(7869),
      PC = lC(143);
    const AC = 100;
    async function KC(CC, DC) {
      var lC;
      let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (lC = navigator.gpu) && void 0 !== lC ? lC : null;
      const AC = CC.FDC(DC, (0, aC.shaderPackTextures)());
      if (AC.errors.length > 0) return vC(CC, AC.errors, AC.offInStrict);
      const KC = await async function(CC) {
        if (!CC) return null;
        try {
          const DC = await (0, PC.z)(CC);
          return DC ? await DC.requestDevice() : null
        } catch (DC) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", DC), null
        }
      }(oC);
      if (!KC) return null;
      let LC = !1;
      KC.lost.then((() => {
        LC = !0
      }));
      try {
        const DC = await Promise.all(AC.validationModules.map((DC => async function(CC, DC, lC) {
          DC.pushErrorScope("validation");
          const oC = DC.createShaderModule({
              code: lC.code
            }),
            aC = DC.popErrorScope(),
            {
              messages: PC
            } = await oC.getCompilationInfo(),
            AC = PC.filter((CC => "error" === CC.type)).map((DC => CC.mapValidationMessage(lC, DC))),
            KC = await aC;
          KC && 0 === AC.length && AC.push({
            file: null,
            line: 0,
            message: KC.message,
            variants: [lC.key]
          });
          return AC
        }(CC, KC, DC))));
        return LC ? null : vC(CC, CC.BaC(DC.flat()), AC.offInStrict)
      } catch (bC) {
        return console.error("Couldn't validate the shader pack on WebGPU.", bC), null
      } finally {
        KC.destroy()
      }
    }
    async function LC(CC, DC) {
      var lC;
      if (!(0, oC.shaderPackNeedsCheck)(CC, DC) || (0, oC.isOtherApiVersion)(CC)) return CC;
      const aC = await KC(DC, (0, oC.storedShaderPackFiles)(CC));
      if (!aC) return CC;
      const PC = !1 === (null === (lC = CC.validation) || void 0 === lC ? void 0 : lC.ok) && !CC.validation.fromRecheck,
        AC = {
          ...CC,
          validation: PC ? aC : {
            ...aC,
            fromRecheck: !0
          }
        };
      return await (0, oC.replaceShaderPack)(CC, AC, DC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AC
    }

    function vC(CC, DC, lC) {
      return {
        headerVersion: (0, oC.pageShaderPackValidationVersion)(CC),
        ok: 0 === DC.length,
        errors: DC.slice(0, AC),
        moreErrors: Math.max(0, DC.length - AC),
        offInStrict: lC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);