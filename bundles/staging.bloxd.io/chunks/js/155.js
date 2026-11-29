export const id = 155;
export const ids = [155];
export const modules = {
  54140: (XX, RX, CX) => {
    CX.d(RX, {
      startHarnessShaderPack: () => dX
    });
    var fX = CX(7536),
      aX = CX(5929),
      nX = CX(7618),
      AX = CX(7582),
      oX = CX(5922),
      iX = CX(40862),
      LX = CX(7604),
      cX = CX(7625);
    async function dX(XX, RX) {
      const {
        stored: CX,
        info: dX
      } = await async function(XX, RX) {
        const CX = await async function(XX) {
          const RX = await fetch(XX);
          if (!RX.ok) throw new Error(`Couldn't fetch the shader pack at ${XX}: HTTP ${RX.status}`);
          const CX = await RX.json();
          if (!(0, fX.m)(CX)) throw new Error(`The shader pack at ${XX} isn't a shader pack listing source`);
          return CX
        }(XX);
        if (!(0, oX.e)(CX.apiVersion)) throw new Error(`The pack is for shader pack API version ${CX.apiVersion}; this build runs version ${oX.b}`);
        const iX = {
            manifest: {
              apiVersion: CX.apiVersion,
              name: CX.name,
              author: CX.author,
              description: null,
              keepCircleShadows: !0 === CX.keepCircleShadows
            },
            files: CX.files,
            validation: null
          },
          dX = {
            url: XX,
            name: CX.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          hX = (0, aX.u)(CX.files);
        if ("string" === typeof hX) return dX.errors = [{
          file: null,
          line: 0,
          message: hX
        }], {
          stored: iX,
          info: dX
        };
        const PX = await (0, AX.loadPageShaderPackCompiler)();
        if (!PX) throw new Error("The shader pack compiler couldn't load");
        const GX = await (0, cX.f)(PX, hX);
        if (!GX) throw new Error("No WebGPU device could validate the shader pack");
        if (dX.errors = [...GX.errors], GX.ok) {
          const XX = PX.bXX(hX, (0, LX.shaderPackTextures)());
          dX.features = (0, aX.q)(XX), dX.runsInMode = (0, nX.h)(XX.variants, RX)
        }
        return {
          stored: {
            ...iX,
            validation: GX
          },
          info: dX
        }
      }(XX, RX), [hX] = dX.errors;
      if (hX) {
        const XX = null === hX.file ? "" : `${hX.file}:${hX.line}: `,
          RX = dX.errors.length > 1 ? ` (${dX.errors.length-1} more)` : "";
        return {
          info: dX,
          problem: `The shader pack doesn't compile: ${XX}${hX.message}${RX}`
        }
      }
      return dX.runsInMode ? ((0, iX.setHarnessUrlShaderPack)(CX, RX), {
        info: dX,
        problem: null
      }) : {
        info: dX,
        problem: `The shader pack runs nothing in ${RX} mode`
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
  },
  7536: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => jX,
      B: () => nX,
      D: () => oX,
      H: () => AX,
      I: () => fX,
      J: () => hX,
      N: () => cX,
      P: () => uX,
      R: () => dX,
      T: () => LX,
      d: () => GX,
      h: () => eX,
      k: () => NX,
      m: () => PX,
      o: () => TX,
      q: () => SX,
      t: () => iX,
      w: () => aX
    });
    const fX = ["forest", "desert", "water", "night", "cave"];
    const aX = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      nX = ["popular", "updated", "newest"],
      AX = 3,
      oX = 32,
      iX = 300;

    function LX(XX, RX) {
      return XX.slice(0, RX).replace(/[\uD800-\uDBFF]$/, "")
    }
    const cX = 64,
      dX = 512,
      hX = 18e5;

    function PX(XX) {
      const RX = XX,
        CX = null === RX || void 0 === RX ? void 0 : RX.files;
      return "number" === typeof(null === RX || void 0 === RX ? void 0 : RX.apiVersion) && "string" === typeof RX.name && (null === RX.author || "string" === typeof RX.author) && (void 0 === RX.keepCircleShadows || "boolean" === typeof RX.keepCircleShadows) && "object" === typeof CX && null !== CX && Object.values(CX).every((XX => "string" === typeof XX))
    }
    const GX = "Bloxdhub",
      NX = "https://bloxdhub.com/shaders";

    function eX(XX) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(XX)}`
    }
    const bX = "Screenshot generation failed.",
      QX = "Its screenshots couldn't be generated:";

    function TX(XX) {
      var RX;
      return XX === bX || null !== (RX = null === XX || void 0 === XX ? void 0 : XX.startsWith(QX)) && void 0 !== RX && RX
    }

    function uX(XX, RX) {
      return `shaderPacks/${XX}/${RX}.json`
    }

    function jX(XX, RX, CX, fX) {
      return null === RX.renderId ? SX(XX, RX.baselineVersion, CX, fX) : `${XX}/${function(XX,RX,CX,fX){return`shaderPacks/${XX}/${RX}/${CX}-${fX}.webp`}(RX.packId,RX.renderId,CX,fX)}`
    }

    function SX(XX, RX, CX, fX) {
      return `${XX}/${function(XX,RX,CX){return`shaderPacks/baseline/${XX}/${RX}-${CX}.webp`}(RX,CX,fX)}`
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);