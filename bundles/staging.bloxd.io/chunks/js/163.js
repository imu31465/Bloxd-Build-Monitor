export const id = 163;
export const ids = [163];
export const modules = {
  54132: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      compilePagePack: () => LX,
      prefetchCompiler: () => oX,
      reconcileHint: () => iX
    });
    var fX = CX(7582),
      aX = CX(7633),
      nX = CX(7604),
      AX = CX(7625);

    function oX() {
      (0, fX.loadPageShaderPackCompiler)()
    }
    async function iX() {
      const XX = await (0, fX.loadPageShaderPackCompiler)();
      await (XX ? (0, aX.reconcileStoredShaderPackHint)(XX) : (0, aX.forgetShaderPackActiveHint)())
    }
    async function LX(XX) {
      const RX = await (0, fX.loadPageShaderPackCompiler)();
      if (!RX) return {
        status: "none"
      };
      const CX = await (0, AX.d)(XX, RX),
        oX = (0, aX.storedPackOutcome)(CX, RX);
      if ("none" === oX.kind) return {
        status: "none"
      };
      const iX = RX.bXX((0, aX.storedShaderPackFiles)(CX), (0, nX.shaderPackTextures)());
      if ("blocked" === oX.kind) return {
        status: "blocked",
        messageKey: oX.messageKey,
        variants: 0 === iX.errors.length ? iX.variants : null
      };
      if (iX.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", iX.errors), {
        status: "none"
      };
      const {
        name: LX,
        keepCircleShadows: cX
      } = CX.manifest;
      return {
        status: "active",
        pack: {
          name: LX,
          variants: iX.variants,
          keepCircleShadows: !0 === cX
        }
      }
    }
  },
  7633: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      forgetShaderPackActiveHint: () => BX,
      isOtherApiVersion: () => WX,
      isShaderPackActive: () => uX,
      isShaderPackChangePending: () => zX,
      markShaderPackChangePending: () => SX,
      pageShaderPackValidationVersion: () => ZX,
      reconcileStoredShaderPackHint: () => pX,
      removeShaderPack: () => TX,
      replaceShaderPack: () => eX,
      saveShaderPack: () => NX,
      shaderPackNeedsCheck: () => JX,
      storedPackOutcome: () => jX,
      storedShaderPackFiles: () => hX,
      toStoredShaderPack: () => dX
    });
    var fX = CX(5929),
      aX = CX(5922),
      nX = CX(34),
      AX = CX(4694),
      oX = CX(7642),
      iX = CX(7604);
    const LX = "shaderPackChangePending";
    let cX = null;

    function dX(XX, RX, CX) {
      return {
        manifest: XX.manifest,
        files: (0, fX.y)(XX.files),
        validation: RX,
        ...CX && {
          listing: CX
        }
      }
    }

    function hX(XX) {
      return Object.keys(XX.files).map((RX => ({
        path: RX,
        source: XX.files[RX]
      })))
    }
    let PX = Promise.resolve();

    function GX(XX) {
      const RX = PX.then(XX);
      return PX = RX.catch((() => {})), RX
    }

    function NX(XX, RX) {
      return GX((() => bX(XX, RX)))
    }

    function eX(XX, RX, CX) {
      return GX((async () => JSON.stringify(await (0, oX.f)()) === JSON.stringify(XX) && (null === RX ? (await QX(), !0) : bX(RX, CX))))
    }
    async function bX(XX, RX) {
      const CX = await nX.g.setItem(oX.b, XX);
      return CX && VX(XX, RX), CX
    }
    async function QX() {
      await nX.g.removeItem(oX.b), nX.k.removeItem(AX.e)
    }

    function TX() {
      return GX(QX)
    }

    function uX(XX, RX) {
      return "active" === jX(XX, RX).kind
    }

    function jX(XX, RX) {
      var CX;
      return null === XX ? {
        kind: "none",
        reason: "nothingStored"
      } : WX(XX) ? {
        kind: "none",
        reason: "otherApiVersion"
      } : !1 !== (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) || XX.validation.fromRecheck ? null === RX ? {
        kind: "none",
        reason: "noCompiler"
      } : JX(XX, RX) ? {
        kind: "blocked",
        messageKey: "shaderPack:failedUnchecked"
      } : XX.validation.ok ? {
        kind: "active"
      } : {
        kind: "blocked",
        messageKey: "shaderPack:failedValidation"
      } : {
        kind: "none",
        reason: "failedWhenLoaded"
      }
    }

    function SX() {
      nX.m.setItem(LX, performance.timeOrigin)
    }

    function zX() {
      return nX.m.getItem(LX) === performance.timeOrigin
    }

    function WX(XX) {
      return !(0, aX.e)(XX.manifest.apiVersion)
    }

    function ZX(XX) {
      return cX ??= XX.jF((0, iX.shaderPackTextures)()), cX
    }

    function JX(XX, RX) {
      var CX;
      return (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.headerVersion) !== ZX(RX)
    }

    function pX(XX) {
      return GX((async () => {
        VX(await (0, oX.f)(!0), XX)
      }))
    }

    function BX() {
      return GX((async () => {
        nX.k.removeItem(AX.e)
      }))
    }

    function VX(XX, RX) {
      uX(XX, RX) ? nX.k.setItem(AX.e, !0) : nX.k.removeItem(AX.e)
    }
  },
  7625: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX,
      f: () => oX
    });
    var fX = CX(7633),
      aX = CX(7604),
      nX = CX(127);
    const AX = 100;
    async function oX(XX, RX) {
      var CX;
      let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (CX = navigator.gpu) && void 0 !== CX ? CX : null;
      const AX = XX.bXX(RX, (0, aX.shaderPackTextures)());
      if (AX.errors.length > 0) return LX(XX, AX.errors, AX.offInStrict);
      const oX = await async function(XX) {
        if (!XX) return null;
        try {
          const RX = await (0, nX.w)(XX);
          return RX ? await RX.requestDevice() : null
        } catch (RX) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", RX), null
        }
      }(fX);
      if (!oX) return null;
      let iX = !1;
      oX.lost.then((() => {
        iX = !0
      }));
      try {
        const RX = await Promise.all(AX.validationModules.map((RX => async function(XX, RX, CX) {
          RX.pushErrorScope("validation");
          const fX = RX.createShaderModule({
              code: CX.code
            }),
            aX = RX.popErrorScope(),
            {
              messages: nX
            } = await fX.getCompilationInfo(),
            AX = nX.filter((XX => "error" === XX.type)).map((RX => XX.mapValidationMessage(CX, RX))),
            oX = await aX;
          oX && 0 === AX.length && AX.push({
            file: null,
            line: 0,
            message: oX.message,
            variants: [CX.key]
          });
          return AX
        }(XX, oX, RX))));
        return iX ? null : LX(XX, XX.ofX(RX.flat()), AX.offInStrict)
      } catch (cX) {
        return console.error("Couldn't validate the shader pack on WebGPU.", cX), null
      } finally {
        oX.destroy()
      }
    }
    async function iX(XX, RX) {
      var CX;
      if (!(0, fX.shaderPackNeedsCheck)(XX, RX) || (0, fX.isOtherApiVersion)(XX)) return XX;
      const aX = await oX(RX, (0, fX.storedShaderPackFiles)(XX));
      if (!aX) return XX;
      const nX = !1 === (null === (CX = XX.validation) || void 0 === CX ? void 0 : CX.ok) && !XX.validation.fromRecheck,
        AX = {
          ...XX,
          validation: nX ? aX : {
            ...aX,
            fromRecheck: !0
          }
        };
      return await (0, fX.replaceShaderPack)(XX, AX, RX) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), AX
    }

    function LX(XX, RX, CX) {
      return {
        headerVersion: (0, fX.pageShaderPackValidationVersion)(XX),
        ok: 0 === RX.length,
        errors: RX.slice(0, AX),
        moreErrors: Math.max(0, RX.length - AX),
        offInStrict: CX
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);