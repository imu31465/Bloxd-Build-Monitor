export const id = 171;
export const ids = [171];
export const modules = {
  37116: (TT, wT, NT) => {
    NT.d(wT, {
      startHarnessShaderPack: () => hT
    });
    var dT = NT(8980),
      yT = NT(5407),
      rT = NT(5391),
      xT = NT(9037),
      YT = NT(5405),
      GT = NT(5364),
      oT = NT(5436),
      VT = NT(9057);
    async function hT(TT, wT) {
      const {
        stored: NT,
        info: hT
      } = await async function(TT, wT) {
        const NT = await async function(TT) {
          const wT = await fetch(TT);
          if (!wT.ok) throw new Error(`Couldn't fetch the shader pack at ${TT}: HTTP ${wT.status}`);
          const NT = await wT.json();
          if (!(0, dT.j)(NT)) throw new Error(`The shader pack at ${TT} isn't a shader pack listing source`);
          return NT
        }(TT);
        if (!(0, YT.j)(NT.apiVersion)) throw new Error(`The pack is for shader pack API version ${NT.apiVersion}; this build runs version ${YT.d}`);
        const GT = {
            manifest: {
              apiVersion: NT.apiVersion,
              name: NT.name,
              author: NT.author,
              description: null,
              keepCircleShadows: !0 === NT.keepCircleShadows
            },
            files: NT.files,
            validation: null
          },
          hT = {
            url: TT,
            name: NT.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          mT = (0, yT.u)(NT.files);
        if ("string" === typeof mT) return hT.errors = [{
          file: null,
          line: 0,
          message: mT
        }], {
          stored: GT,
          info: hT
        };
        const WT = await (0, xT.loadPageShaderPackCompiler)();
        if (!WT) throw new Error("The shader pack compiler couldn't load");
        const BT = await (0, VT.h)(WT, mT);
        if (!BT) throw new Error("No WebGPU device could validate the shader pack");
        if (hT.errors = [...BT.errors], BT.ok) {
          const TT = WT.VZ(mT, (0, oT.shaderPackTextures)());
          hT.features = (0, yT.s)(TT), hT.runsInMode = (0, rT.l)(TT.variants, wT), hT.programsInMode = rT.d.filter((NT => (0, rT.l)(TT.variants.filter((TT => TT.key.program === NT)), wT)))
        }
        return {
          stored: {
            ...GT,
            validation: BT
          },
          info: hT
        }
      }(TT, wT), [mT] = hT.errors;
      if (mT) {
        const TT = null === mT.file ? "" : `${mT.file}:${mT.line}: `,
          wT = hT.errors.length > 1 ? ` (${hT.errors.length-1} more)` : "";
        return {
          info: hT,
          problem: `The shader pack doesn't compile: ${TT}${mT.message}${wT}`
        }
      }
      return hT.runsInMode ? ((0, GT.setHarnessUrlShaderPack)(NT, wT), {
        info: hT,
        problem: null
      }) : {
        info: hT,
        problem: `The shader pack runs nothing in ${wT} mode`
      }
    }
  },
  9057: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      d: () => WT,
      h: () => hT
    });
    var dT = NT(5374),
      yT = NT(9064),
      rT = NT(9068),
      xT = NT(5436),
      YT = NT(774);
    const GT = 100,
      oT = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function VT(TT) {
      var wT;
      const NT = null !== (wT = TT.warnings) && void 0 !== wT ? wT : [],
        dT = TT.errors.length > 0 && 0 === TT.moreErrors && TT.errors.every((TT => null !== TT.file && oT.some((wT => TT.message.includes(wT))) && NT.some((wT => wT.file === TT.file && wT.line === TT.line))));
      return dT ? {
        forWarnings: dT,
        errors: NT,
        warnings: []
      } : {
        forWarnings: dT,
        errors: TT.errors,
        warnings: NT
      }
    }

    function hT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.y)();
      return mT(TT, TT.VZ(wT, (0, xT.shaderPackTextures)()), NT, dT)
    }
    async function mT(TT, wT, NT, yT) {
      if (wT.errors.length > 0) return BT(TT, wT.errors, wT);
      const rT = await
      function(TT) {
        return (0, YT.d)(TT, "validate the shader pack")
      }(yT);
      if (!rT) return null;
      if (void 0 !== NT && (0, dT.k)(NT)) return BT(TT, [], wT);
      const xT = await async function(TT) {
        try {
          return await TT.requestDevice()
        } catch (wT) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", wT), null
        }
      }(rT);
      if (!xT) return null;
      let GT = !1;
      xT.lost.then((() => {
        GT = !0
      }));
      try {
        const NT = await Promise.all(wT.validationModules.map((wT => async function(TT, wT, NT) {
          wT.pushErrorScope("validation");
          const dT = wT.createShaderModule({
              code: NT.code
            }),
            yT = wT.popErrorScope(),
            {
              messages: rT
            } = await dT.getCompilationInfo(),
            xT = rT.filter((TT => "error" === TT.type)).map((wT => TT.mapValidationMessage(NT, wT))),
            YT = await yT;
          YT && 0 === xT.length && xT.push({
            file: null,
            line: 0,
            message: YT.message,
            variants: [NT.key]
          });
          return xT
        }(TT, xT, wT))));
        return GT ? null : BT(TT, TT.uZ(NT.flat()), wT)
      } catch (oT) {
        return console.error("Couldn't validate the shader pack on WebGPU.", oT), null
      } finally {
        xT.destroy()
      }
    }
    async function WT(TT, wT) {
      var NT, dT;
      let GT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wT.VZ((0, rT.storedShaderPackFiles)(TT), (0, xT.shaderPackTextures)());
      if (!(0, rT.shaderPackNeedsCheck)(TT, wT) || (0, rT.isOtherApiVersion)(TT) || null !== (NT = TT.validation) && void 0 !== NT && NT.failedInGame) return TT;
      const oT = await mT(wT, GT(), (0, yT.shippedPresetOf)(TT), (0, YT.y)());
      if (!oT) return TT;
      const VT = !1 === (null === (dT = TT.validation) || void 0 === dT ? void 0 : dT.ok) && !TT.validation.fromRecheck,
        hT = {
          ...TT,
          validation: VT ? oT : {
            ...oT,
            fromRecheck: !0
          }
        };
      return await (0, rT.replaceShaderPack)(TT, hT, wT) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hT
    }

    function BT(TT, wT, NT) {
      return {
        headerVersion: (0, rT.pageShaderPackValidationVersion)(TT),
        ok: 0 === wT.length,
        errors: wT.slice(0, GT),
        moreErrors: Math.max(0, wT.length - GT),
        offInStrict: NT.offInStrict,
        warnings: NT.warnings
      }
    }
  },
  8980: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => fT,
      B: () => rT,
      C: () => YT,
      D: () => xT,
      E: () => dT,
      I: () => mT,
      J: () => VT,
      N: () => uT,
      R: () => hT,
      S: () => oT,
      d: () => FT,
      e: () => ST,
      h: () => RT,
      j: () => WT,
      m: () => MT,
      n: () => BT,
      q: () => kT,
      u: () => GT,
      w: () => yT
    });
    const dT = ["forest", "desert", "water", "night", "cave"];
    const yT = {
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
      rT = ["popular", "updated", "newest"],
      xT = 3,
      YT = 32,
      GT = 300;

    function oT(TT, wT) {
      return TT.slice(0, wT).replace(/[\uD800-\uDBFF]$/, "")
    }
    const VT = 64,
      hT = 512,
      mT = 18e5;

    function WT(TT) {
      const wT = TT,
        NT = null === wT || void 0 === wT ? void 0 : wT.files;
      return "number" === typeof(null === wT || void 0 === wT ? void 0 : wT.apiVersion) && "string" === typeof wT.name && (null === wT.author || "string" === typeof wT.author) && (void 0 === wT.keepCircleShadows || "boolean" === typeof wT.keepCircleShadows) && "object" === typeof NT && null !== NT && Object.values(NT).every((TT => "string" === typeof TT))
    }

    function BT(TT, wT) {
      return {
        apiVersion: wT.apiVersion,
        name: TT.name,
        author: TT.ownerName,
        description: TT.description || null,
        keepCircleShadows: !0 === wT.keepCircleShadows
      }
    }
    const FT = "Bloxdhub",
      RT = "https://bloxdhub.com/shaders";

    function ST(TT) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(TT)}`
    }
    const AT = "Screenshot generation failed.",
      DT = "Its screenshots couldn't be generated:";

    function MT(TT) {
      var wT;
      return TT === AT || null !== (wT = null === TT || void 0 === TT ? void 0 : TT.startsWith(DT)) && void 0 !== wT && wT
    }

    function uT(TT, wT) {
      return `shaderPacks/${TT}/${wT}.json`
    }

    function fT(TT, wT, NT, dT) {
      return null === wT.renderId ? kT(TT, wT.baselineVersion, NT, dT) : `${TT}/${function(TT,wT,NT,dT){return`shaderPacks/${TT}/${wT}/${NT}-${dT}.webp`}(wT.packId,wT.renderId,NT,dT)}`
    }

    function kT(TT, wT, NT, dT) {
      return `${TT}/${function(TT,wT,NT){return`shaderPacks/baseline/${TT}/${wT}-${NT}.webp`}(wT,NT,dT)}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);