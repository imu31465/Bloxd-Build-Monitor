export const id = 155;
export const ids = [155];
export const modules = {
  54341: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      startHarnessShaderPack: () => hJ
    });
    var eJ = cJ(7638),
      sJ = cJ(6045),
      nJ = cJ(7710),
      WJ = cJ(7683),
      PJ = cJ(6039),
      xJ = cJ(40844),
      FJ = cJ(7701),
      iJ = cJ(7717);
    async function hJ(JJ, ZJ) {
      const {
        stored: cJ,
        info: hJ
      } = await async function(JJ, ZJ) {
        const cJ = await async function(JJ) {
          const ZJ = await fetch(JJ);
          if (!ZJ.ok) throw new Error(`Couldn't fetch the shader pack at ${JJ}: HTTP ${ZJ.status}`);
          const cJ = await ZJ.json();
          if (!(0, eJ.i)(cJ)) throw new Error(`The shader pack at ${JJ} isn't a shader pack listing source`);
          return cJ
        }(JJ);
        if (!(0, PJ.g)(cJ.apiVersion)) throw new Error(`The pack is for shader pack API version ${cJ.apiVersion}; this build runs version ${PJ.d}`);
        const xJ = {
            manifest: {
              apiVersion: cJ.apiVersion,
              name: cJ.name,
              author: cJ.author,
              description: null,
              keepCircleShadows: !0 === cJ.keepCircleShadows
            },
            files: cJ.files,
            validation: null
          },
          hJ = {
            url: JJ,
            name: cJ.name,
            features: [],
            errors: [],
            runsInMode: !1
          },
          SJ = (0, sJ.q)(cJ.files);
        if ("string" === typeof SJ) return hJ.errors = [{
          file: null,
          line: 0,
          message: SJ
        }], {
          stored: xJ,
          info: hJ
        };
        const RJ = await (0, WJ.loadPageShaderPackCompiler)();
        if (!RJ) throw new Error("The shader pack compiler couldn't load");
        const CJ = await (0, iJ.g)(RJ, SJ);
        if (!CJ) throw new Error("No WebGPU device could validate the shader pack");
        if (hJ.errors = [...CJ.errors], CJ.ok) {
          const JJ = RJ.KJJ(SJ, (0, FJ.shaderPackTextures)());
          hJ.features = (0, sJ.o)(JJ), hJ.runsInMode = (0, nJ.d)(JJ.variants, ZJ)
        }
        return {
          stored: {
            ...xJ,
            validation: CJ
          },
          info: hJ
        }
      }(JJ, ZJ), [SJ] = hJ.errors;
      if (SJ) {
        const JJ = null === SJ.file ? "" : `${SJ.file}:${SJ.line}: `,
          ZJ = hJ.errors.length > 1 ? ` (${hJ.errors.length-1} more)` : "";
        return {
          info: hJ,
          problem: `The shader pack doesn't compile: ${JJ}${SJ.message}${ZJ}`
        }
      }
      return hJ.runsInMode ? ((0, xJ.setHarnessUrlShaderPack)(cJ, ZJ), {
        info: hJ,
        problem: null
      }) : {
        info: hJ,
        problem: `The shader pack runs nothing in ${ZJ} mode`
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
  },
  7638: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => WJ,
      D: () => eJ,
      G: () => SJ,
      I: () => iJ,
      J: () => IJ,
      K: () => hJ,
      N: () => FJ,
      c: () => CJ,
      g: () => gJ,
      h: () => tJ,
      i: () => RJ,
      j: () => jJ,
      l: () => LJ,
      p: () => xJ,
      s: () => sJ,
      w: () => wJ,
      y: () => nJ,
      z: () => PJ
    });
    const eJ = ["forest", "desert", "water", "night", "cave"];
    const sJ = {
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
      nJ = ["popular", "updated", "newest"],
      WJ = 3,
      PJ = 32,
      xJ = 300;

    function FJ(JJ, ZJ) {
      return JJ.slice(0, ZJ).replace(/[\uD800-\uDBFF]$/, "")
    }
    const iJ = 64,
      hJ = 512,
      SJ = 18e5;

    function RJ(JJ) {
      const ZJ = JJ,
        cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.files;
      return "number" === typeof(null === ZJ || void 0 === ZJ ? void 0 : ZJ.apiVersion) && "string" === typeof ZJ.name && (null === ZJ.author || "string" === typeof ZJ.author) && (void 0 === ZJ.keepCircleShadows || "boolean" === typeof ZJ.keepCircleShadows) && "object" === typeof cJ && null !== cJ && Object.values(cJ).every((JJ => "string" === typeof JJ))
    }
    const CJ = "Bloxdhub",
      tJ = "https://bloxdhub.com/shaders";

    function gJ(JJ) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(JJ)}`
    }
    const pJ = "Screenshot generation failed.",
      qJ = "Its screenshots couldn't be generated:";

    function jJ(JJ) {
      var ZJ;
      return JJ === pJ || null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.startsWith(qJ)) && void 0 !== ZJ && ZJ
    }

    function IJ(JJ, ZJ) {
      return `shaderPacks/${JJ}/${ZJ}.json`
    }

    function wJ(JJ, ZJ, cJ, eJ) {
      return null === ZJ.renderId ? LJ(JJ, ZJ.baselineVersion, cJ, eJ) : `${JJ}/${function(JJ,ZJ,cJ,eJ){return`shaderPacks/${JJ}/${ZJ}/${cJ}-${eJ}.webp`}(ZJ.packId,ZJ.renderId,cJ,eJ)}`
    }

    function LJ(JJ, ZJ, cJ, eJ) {
      return `${JJ}/${function(JJ,ZJ,cJ){return`shaderPacks/baseline/${JJ}/${ZJ}-${cJ}.webp`}(ZJ,cJ,eJ)}`
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);