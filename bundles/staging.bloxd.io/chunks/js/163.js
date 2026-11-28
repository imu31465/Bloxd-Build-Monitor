export const id = 163;
export const ids = [163];
export const modules = {
  54331: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      compilePagePack: () => FJ,
      prefetchCompiler: () => PJ,
      reconcileHint: () => xJ
    });
    var eJ = cJ(7683),
      sJ = cJ(7726),
      nJ = cJ(7701),
      WJ = cJ(7717);

    function PJ() {
      (0, eJ.loadPageShaderPackCompiler)()
    }
    async function xJ() {
      const JJ = await (0, eJ.loadPageShaderPackCompiler)();
      await (JJ ? (0, sJ.reconcileStoredShaderPackHint)(JJ) : (0, sJ.forgetShaderPackActiveHint)())
    }
    async function FJ(JJ) {
      const ZJ = await (0, eJ.loadPageShaderPackCompiler)();
      if (!ZJ) return {
        status: "none"
      };
      const cJ = await (0, WJ.c)(JJ, ZJ),
        PJ = (0, sJ.storedPackOutcome)(cJ, ZJ);
      if ("none" === PJ.kind) return {
        status: "none"
      };
      const xJ = ZJ.KJJ((0, sJ.storedShaderPackFiles)(cJ), (0, nJ.shaderPackTextures)());
      if ("blocked" === PJ.kind) return {
        status: "blocked",
        messageKey: PJ.messageKey,
        variants: 0 === xJ.errors.length ? xJ.variants : null
      };
      if (xJ.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", xJ.errors), {
        status: "none"
      };
      const {
        name: FJ,
        keepCircleShadows: iJ
      } = cJ.manifest;
      return {
        status: "active",
        pack: {
          name: FJ,
          variants: xJ.variants,
          keepCircleShadows: !0 === iJ
        }
      }
    }
  },
  7726: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      forgetShaderPackActiveHint: () => vJ,
      isOtherApiVersion: () => bJ,
      isShaderPackActive: () => IJ,
      isShaderPackChangePending: () => AJ,
      markShaderPackChangePending: () => LJ,
      pageShaderPackValidationVersion: () => EJ,
      reconcileStoredShaderPackHint: () => aJ,
      removeShaderPack: () => jJ,
      replaceShaderPack: () => gJ,
      saveShaderPack: () => tJ,
      shaderPackNeedsCheck: () => HJ,
      storedPackOutcome: () => wJ,
      storedShaderPackFiles: () => SJ,
      toStoredShaderPack: () => hJ
    });
    var eJ = cJ(6045),
      sJ = cJ(6039),
      nJ = cJ(31),
      WJ = cJ(4775),
      PJ = cJ(7729),
      xJ = cJ(7701);
    const FJ = "shaderPackChangePending";
    let iJ = null;

    function hJ(JJ, ZJ, cJ) {
      return {
        manifest: JJ.manifest,
        files: (0, eJ.r)(JJ.files),
        validation: ZJ,
        ...cJ && {
          listing: cJ
        }
      }
    }

    function SJ(JJ) {
      return Object.keys(JJ.files).map((ZJ => ({
        path: ZJ,
        source: JJ.files[ZJ]
      })))
    }
    let RJ = Promise.resolve();

    function CJ(JJ) {
      const ZJ = RJ.then(JJ);
      return RJ = ZJ.catch((() => {})), ZJ
    }

    function tJ(JJ, ZJ) {
      return CJ((() => pJ(JJ, ZJ)))
    }

    function gJ(JJ, ZJ, cJ) {
      return CJ((async () => JSON.stringify(await (0, PJ.f)()) === JSON.stringify(JJ) && (null === ZJ ? (await qJ(), !0) : pJ(ZJ, cJ))))
    }
    async function pJ(JJ, ZJ) {
      const cJ = await nJ.h.setItem(PJ.b, JJ);
      return cJ && zJ(JJ, ZJ), cJ
    }
    async function qJ() {
      await nJ.h.removeItem(PJ.b), nJ.k.removeItem(WJ.e)
    }

    function jJ() {
      return CJ(qJ)
    }

    function IJ(JJ, ZJ) {
      return "active" === wJ(JJ, ZJ).kind
    }

    function wJ(JJ, ZJ) {
      var cJ;
      return null === JJ ? {
        kind: "none",
        reason: "nothingStored"
      } : bJ(JJ) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.ok) || JJ.validation.fromRecheck ? null === ZJ ? {
        kind: "none",
        reason: "noCompiler"
      } : HJ(JJ, ZJ) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : JJ.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function LJ() {
      nJ.m.setItem(FJ, performance.timeOrigin)
    }

    function AJ() {
      return nJ.m.getItem(FJ) === performance.timeOrigin
    }

    function bJ(JJ) {
      return !(0, sJ.g)(JJ.manifest.apiVersion)
    }

    function EJ(JJ) {
      return iJ ??= JJ.Lk((0, xJ.shaderPackTextures)()), iJ
    }

    function HJ(JJ, ZJ) {
      var cJ;
      return (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.headerVersion) !== EJ(ZJ)
    }

    function aJ(JJ) {
      return CJ((async () => {
        zJ(await (0, PJ.f)(!0), JJ)
      }))
    }

    function vJ() {
      return CJ((async () => {
        nJ.k.removeItem(WJ.e)
      }))
    }

    function zJ(JJ, ZJ) {
      IJ(JJ, ZJ) ? nJ.k.setItem(WJ.e, !0) : nJ.k.removeItem(WJ.e)
    }
  },
  7717: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      g: () => PJ
    });
    var eJ = cJ(7726),
      sJ = cJ(7701),
      nJ = cJ(101);
    const WJ = 100;
    async function PJ(JJ, ZJ) {
      var cJ;
      let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (cJ = navigator.gpu) && void 0 !== cJ ? cJ : null;
      const WJ = JJ.KJJ(ZJ, (0, sJ.shaderPackTextures)());
      if (WJ.errors.length > 0) return FJ(JJ, WJ.errors, WJ.offInStrict);
      const PJ = await async function(JJ) {
        if (!JJ) return null;
        try {
          const ZJ = await (0, nJ.u)(JJ);
          return ZJ ? await ZJ.requestDevice() : null
        } catch (ZJ) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ZJ), null
        }
      }(eJ);
      if (!PJ) return null;
      let xJ = !1;
      PJ.lost.then((() => {
        xJ = !0
      }));
      try {
        const ZJ = await Promise.all(WJ.validationModules.map((ZJ => async function(JJ, ZJ, cJ) {
          ZJ.pushErrorScope("validation");
          const eJ = ZJ.createShaderModule({
              code: cJ.code
            }),
            sJ = ZJ.popErrorScope(),
            {
              messages: nJ
            } = await eJ.getCompilationInfo(),
            WJ = nJ.filter((JJ => "error" === JJ.type)).map((ZJ => JJ.mapValidationMessage(cJ, ZJ))),
            PJ = await sJ;
          PJ && 0 === WJ.length && WJ.push({
            file: null,
            line: 0,
            message: PJ.message,
            variants: [cJ.key]
          });
          return WJ
        }(JJ, PJ, ZJ))));
        return xJ ? null : FJ(JJ, JJ.HeJ(ZJ.flat()), WJ.offInStrict)
      } catch (iJ) {
        return console.error("Couldn't validate the shader pack on WebGPU.", iJ), null
      } finally {
        PJ.destroy()
      }
    }
    async function xJ(JJ, ZJ) {
      var cJ;
      if (!(0, eJ.shaderPackNeedsCheck)(JJ, ZJ) || (0, eJ.isOtherApiVersion)(JJ)) return JJ;
      const sJ = await PJ(ZJ, (0, eJ.storedShaderPackFiles)(JJ));
      if (!sJ) return JJ;
      const nJ = !1 === (null === (cJ = JJ.validation) || void 0 === cJ ? void 0 : cJ.ok) && !JJ.validation.fromRecheck,
        WJ = {
          ...JJ,
          validation: nJ ? sJ : {
            ...sJ,
            fromRecheck: !0
          }
        };
      return await (0, eJ.replaceShaderPack)(JJ, WJ, ZJ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), WJ
    }

    function FJ(JJ, ZJ, cJ) {
      return {
        headerVersion: (0, eJ.pageShaderPackValidationVersion)(JJ),
        ok: 0 === ZJ.length,
        errors: ZJ.slice(0, WJ),
        moreErrors: Math.max(0, ZJ.length - WJ),
        offInStrict: cJ
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);