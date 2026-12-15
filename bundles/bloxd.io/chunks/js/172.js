export const id = 172;
export const ids = [172];
export const modules = {
  37607: (OO, yO, EO) => {
    EO.d(yO, {
      startHarnessShaderPack: () => hO
    });
    var kO = EO(9106),
      LO = EO(5400),
      zO = EO(5377),
      nO = EO(9164),
      dO = EO(5394),
      BO = EO(5341),
      HO = EO(5425),
      QO = EO(9186);
    async function hO(OO, yO) {
      const {
        stored: EO,
        info: hO
      } = await async function(OO, yO) {
        const EO = await async function(OO) {
          const yO = await fetch(OO);
          if (!yO.ok) throw new Error(`Couldn't fetch the shader pack at ${OO}: HTTP ${yO.status}`);
          const EO = await yO.json();
          if (!(0, kO.k)(EO)) throw new Error(`The shader pack at ${OO} isn't a shader pack listing source`);
          return EO
        }(OO);
        if (!(0, dO.i)(EO.apiVersion)) throw new Error(`The pack is for shader pack API version ${EO.apiVersion}; this build runs version ${dO.e}`);
        const BO = {
            manifest: {
              apiVersion: EO.apiVersion,
              name: EO.name,
              author: EO.author,
              description: null,
              keepCircleShadows: !0 === EO.keepCircleShadows
            },
            files: EO.files,
            validation: null
          },
          hO = {
            url: OO,
            name: EO.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          VO = (0, LO.o)(EO.files);
        if ("string" === typeof VO) return hO.errors = [{
          file: null,
          line: 0,
          message: VO
        }], {
          stored: BO,
          info: hO
        };
        const tO = await (0, nO.loadPageShaderPackCompiler)();
        if (!tO) throw new Error("The shader pack compiler couldn't load");
        const gO = await (0, QO.j)(tO, VO);
        if (!gO) throw new Error("No WebGPU device could validate the shader pack");
        if (hO.errors = [...gO.errors], gO.ok) {
          const OO = tO.Cx(VO, (0, HO.shaderPackTextures)());
          hO.features = (0, LO.n)(OO), hO.runsInMode = (0, zO.l)(OO.variants, yO), hO.programsInMode = zO.b.filter((EO => (0, zO.l)(OO.variants.filter((OO => OO.key.program === EO)), yO)))
        }
        return {
          stored: {
            ...BO,
            validation: gO
          },
          info: hO
        }
      }(OO, yO), [VO] = hO.errors;
      if (VO) {
        const OO = null === VO.file ? "" : `${VO.file}:${VO.line}: `,
          yO = hO.errors.length > 1 ? ` (${hO.errors.length-1} more)` : "";
        return {
          info: hO,
          problem: `The shader pack doesn't compile: ${OO}${VO.message}${yO}`
        }
      }
      return hO.runsInMode ? ((0, BO.setHarnessUrlShaderPack)(EO, yO), {
        info: hO,
        problem: null
      }) : {
        info: hO,
        problem: `The shader pack runs nothing in ${yO} mode`
      }
    }
  },
  9186: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      f: () => tO,
      j: () => hO
    });
    var kO = EO(5354),
      LO = EO(9195),
      zO = EO(9204),
      nO = EO(5425),
      dO = EO(725);
    const BO = 100,
      HO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.warnings) && void 0 !== yO ? yO : [],
        kO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && HO.some((yO => OO.message.includes(yO))) && EO.some((yO => yO.file === OO.file && yO.line === OO.line))));
      return kO ? {
        forWarnings: kO,
        errors: EO,
        warnings: []
      } : {
        forWarnings: kO,
        errors: OO.errors,
        warnings: EO
      }
    }

    function hO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.q)();
      return VO(OO, OO.Cx(yO, (0, nO.shaderPackTextures)()), EO, kO)
    }
    async function VO(OO, yO, EO, LO) {
      if (yO.errors.length > 0) return gO(OO, yO.errors, yO);
      const zO = await
      function(OO) {
        return (0, dO.d)(OO, "validate the shader pack")
      }(LO);
      if (!zO) return null;
      if (void 0 !== EO && (0, kO.o)(EO)) return gO(OO, [], yO);
      const nO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (yO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", yO), null
        }
      }(zO);
      if (!nO) return null;
      let BO = !1;
      nO.lost.then((() => {
        BO = !0
      }));
      try {
        const EO = await Promise.all(yO.validationModules.map((yO => async function(OO, yO, EO) {
          yO.pushErrorScope("validation");
          const kO = yO.createShaderModule({
              code: EO.code
            }),
            LO = yO.popErrorScope(),
            {
              messages: zO
            } = await kO.getCompilationInfo(),
            nO = zO.filter((OO => "error" === OO.type)).map((yO => OO.mapValidationMessage(EO, yO))),
            dO = await LO;
          dO && 0 === nO.length && nO.push({
            file: null,
            line: 0,
            message: dO.message,
            variants: [EO.key]
          });
          return nO
        }(OO, nO, yO))));
        return BO ? null : gO(OO, OO.kN(EO.flat()), yO)
      } catch (HO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HO), null
      } finally {
        nO.destroy()
      }
    }
    async function tO(OO, yO) {
      var EO, kO;
      let BO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => yO.Cx((0, zO.storedShaderPackFiles)(OO), (0, nO.shaderPackTextures)());
      if (!(0, zO.shaderPackNeedsCheck)(OO, yO) || (0, zO.isOtherApiVersion)(OO) || null !== (EO = OO.validation) && void 0 !== EO && EO.failedInGame) return OO;
      const HO = await VO(yO, BO(), (0, LO.shippedPresetOf)(OO), (0, dO.q)());
      if (!HO) return OO;
      const QO = !1 === (null === (kO = OO.validation) || void 0 === kO ? void 0 : kO.ok) && !OO.validation.fromRecheck,
        hO = {
          ...OO,
          validation: QO ? HO : {
            ...HO,
            fromRecheck: !0
          }
        };
      return await (0, zO.replaceShaderPack)(OO, hO, yO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hO
    }

    function gO(OO, yO, EO) {
      return {
        headerVersion: (0, zO.pageShaderPackValidationVersion)(OO),
        ok: 0 === yO.length,
        errors: yO.slice(0, BO),
        moreErrors: Math.max(0, yO.length - BO),
        offInStrict: EO.offInStrict,
        warnings: EO.warnings
      }
    }
  },
  9106: (OO, yO, EO) => {
    EO.d(yO, {
      D: () => FO,
      E: () => zO,
      G: () => dO,
      I: () => nO,
      L: () => kO,
      N: () => VO,
      O: () => QO,
      R: () => cO,
      S: () => hO,
      W: () => HO,
      c: () => wO,
      f: () => DO,
      g: () => bO,
      k: () => tO,
      o: () => KO,
      s: () => gO,
      v: () => fO,
      w: () => BO,
      z: () => LO
    });
    const kO = ["forest", "desert", "water", "night", "cave"];
    const LO = {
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
      zO = ["popular", "updated", "newest"],
      nO = 3,
      dO = 32,
      BO = 300;

    function HO(OO, yO) {
      return OO.slice(0, yO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      hO = 512,
      VO = 18e5;

    function tO(OO) {
      const yO = OO,
        EO = null === yO || void 0 === yO ? void 0 : yO.files;
      return "number" === typeof(null === yO || void 0 === yO ? void 0 : yO.apiVersion) && "string" === typeof yO.name && (null === yO.author || "string" === typeof yO.author) && (void 0 === yO.keepCircleShadows || "boolean" === typeof yO.keepCircleShadows) && "object" === typeof EO && null !== EO && Object.values(EO).every((OO => "string" === typeof OO))
    }

    function gO(OO, yO) {
      return {
        apiVersion: yO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === yO.keepCircleShadows
      }
    }
    const wO = "Bloxdhub",
      bO = "https://bloxdhub.com/shaders";

    function DO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const UO = "Screenshot generation failed.",
      RO = "Its screenshots couldn't be generated:";

    function KO(OO) {
      var yO;
      return OO === UO || null !== (yO = null === OO || void 0 === OO ? void 0 : OO.startsWith(RO)) && void 0 !== yO && yO
    }

    function cO(OO, yO) {
      return `shaderPacks/${OO}/${yO}.json`
    }

    function FO(OO, yO, EO, kO) {
      return null === yO.renderId ? fO(OO, yO.baselineVersion, EO, kO) : `${OO}/${function(OO,yO,EO,kO){return`shaderPacks/${OO}/${yO}/${EO}-${kO}.webp`}(yO.packId,yO.renderId,EO,kO)}`
    }

    function fO(OO, yO, EO, kO) {
      return `${OO}/${function(OO,yO,EO){return`shaderPacks/baseline/${OO}/${yO}-${EO}.webp`}(yO,EO,kO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);