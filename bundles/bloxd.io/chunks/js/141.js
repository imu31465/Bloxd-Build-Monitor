export const id = 141;
export const ids = [141];
export const modules = {
  38499: (II, JI, iI) => {
    iI.d(JI, {
      startHarnessShaderPack: () => xI
    });
    var pI = iI(7943),
      rI = iI(5841),
      mI = iI(5819),
      EI = iI(9864),
      gI = iI(5837),
      wI = iI(5802),
      MI = iI(5858),
      uI = iI(9885);
    async function xI(II, JI) {
      const {
        stored: iI,
        info: xI
      } = await async function(II, JI) {
        const iI = await async function(II) {
          const JI = await fetch(II);
          if (!JI.ok) throw new Error(`Couldn't fetch the shader pack at ${II}: HTTP ${JI.status}`);
          const iI = await JI.json();
          if (!(0, pI.h)(iI)) throw new Error(`The shader pack at ${II} isn't a shader pack listing source`);
          return iI
        }(II);
        if (!(0, gI.h)(iI.apiVersion)) throw new Error(`The pack is for shader pack API version ${iI.apiVersion}; this build runs version ${gI.c}`);
        const wI = {
            manifest: {
              apiVersion: iI.apiVersion,
              name: iI.name,
              author: iI.author,
              description: null,
              keepCircleShadows: !0 === iI.keepCircleShadows
            },
            files: iI.files,
            validation: null
          },
          xI = {
            url: II,
            name: iI.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          kI = (0, rI.p)(iI.files);
        if ("string" === typeof kI) return xI.errors = [{
          file: null,
          line: 0,
          message: kI
        }], {
          stored: wI,
          info: xI
        };
        const eI = await (0, EI.loadPageShaderPackCompiler)();
        if (!eI) throw new Error("The shader pack compiler couldn't load");
        const PI = await (0, uI.i)(eI, kI);
        if (!PI) throw new Error("No WebGPU device could validate the shader pack");
        if (xI.errors = [...PI.errors], PI.ok) {
          const II = eI.mG(kI, (0, MI.shaderPackTextures)());
          xI.features = (0, rI.o)(II), xI.runsInMode = (0, mI.s)(II.variants, JI), xI.programsInMode = mI.d.filter((iI => (0, mI.s)(II.variants.filter((II => II.key.program === iI)), JI)))
        }
        return {
          stored: {
            ...wI,
            validation: PI
          },
          info: xI
        }
      }(II, JI), [kI] = xI.errors;
      if (kI) {
        const II = null === kI.file ? "" : `${kI.file}:${kI.line}: `,
          JI = xI.errors.length > 1 ? ` (${xI.errors.length-1} more)` : "";
        return {
          info: xI,
          problem: `The shader pack doesn't compile: ${II}${kI.message}${JI}`
        }
      }
      return xI.runsInMode ? ((0, wI.setHarnessUrlShaderPack)(iI, JI), {
        info: xI,
        problem: null
      }) : {
        info: xI,
        problem: `The shader pack runs nothing in ${JI} mode`
      }
    }
  },
  9885: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      f: () => eI,
      i: () => xI
    });
    var pI = iI(5809),
      rI = iI(9891),
      mI = iI(9895),
      EI = iI(5858),
      gI = iI(828);
    const wI = 100,
      MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
        pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
      return pI ? {
        forWarnings: pI,
        errors: iI,
        warnings: []
      } : {
        forWarnings: pI,
        errors: II.errors,
        warnings: iI
      }
    }

    function xI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
      return kI(II, II.mG(JI, (0, EI.shaderPackTextures)()), iI, pI)
    }
    async function kI(II, JI, iI, rI) {
      if (JI.errors.length > 0) return PI(II, JI.errors, JI);
      const mI = await
      function(II) {
        return (0, gI.b)(II, "validate the shader pack")
      }(rI);
      if (!mI) return null;
      if (void 0 !== iI && (0, pI.n)(iI)) return PI(II, [], JI);
      const EI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (JI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JI), null
        }
      }(mI);
      if (!EI) return null;
      let wI = !1;
      EI.lost.then((() => {
        wI = !0
      }));
      try {
        const iI = await Promise.all(JI.validationModules.map((JI => async function(II, JI, iI) {
          JI.pushErrorScope("validation");
          const pI = JI.createShaderModule({
              code: iI.code
            }),
            rI = JI.popErrorScope(),
            {
              messages: mI
            } = await pI.getCompilationInfo(),
            EI = mI.filter((II => "error" === II.type)).map((JI => II.mapValidationMessage(iI, JI))),
            gI = await rI;
          gI && 0 === EI.length && EI.push({
            file: null,
            line: 0,
            message: gI.message,
            variants: [iI.key]
          });
          return EI
        }(II, EI, JI))));
        return wI ? null : PI(II, II.wG(iI.flat()), JI)
      } catch (MI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", MI), null
      } finally {
        EI.destroy()
      }
    }
    async function eI(II, JI) {
      var iI, pI;
      let wI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JI.mG((0, mI.storedShaderPackFiles)(II), (0, EI.shaderPackTextures)());
      if (!(0, mI.shaderPackNeedsCheck)(II, JI) || (0, mI.isOtherApiVersion)(II) || null !== (iI = II.validation) && void 0 !== iI && iI.failedInGame) return II;
      const MI = await kI(JI, wI(), (0, rI.shippedPresetOf)(II), (0, gI.y)());
      if (!MI) return II;
      const uI = !1 === (null === (pI = II.validation) || void 0 === pI ? void 0 : pI.ok) && !II.validation.fromRecheck,
        xI = {
          ...II,
          validation: uI ? MI : {
            ...MI,
            fromRecheck: !0
          }
        };
      return await (0, mI.replaceShaderPack)(II, xI, JI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xI
    }

    function PI(II, JI, iI) {
      return {
        headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
        ok: 0 === JI.length,
        errors: JI.slice(0, wI),
        moreErrors: Math.max(0, JI.length - wI),
        offInStrict: iI.offInStrict,
        warnings: iI.warnings
      }
    }
  },
  7943: (II, JI, iI) => {
    iI.d(JI, {
      B: () => mI,
      C: () => gI,
      E: () => EI,
      G: () => pI,
      H: () => kI,
      K: () => uI,
      L: () => ZI,
      P: () => xI,
      S: () => MI,
      c: () => DI,
      e: () => XI,
      f: () => LI,
      h: () => eI,
      i: () => hI,
      m: () => PI,
      n: () => yI,
      q: () => wI,
      u: () => rI,
      y: () => KI
    });
    const pI = ["forest", "desert", "water", "night", "cave"];
    const rI = {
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
      mI = ["popular", "updated", "newest"],
      EI = 3,
      gI = 32,
      wI = 300;

    function MI(II, JI) {
      return II.slice(0, JI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const uI = 64,
      xI = 512,
      kI = 18e5;

    function eI(II) {
      const JI = II,
        iI = null === JI || void 0 === JI ? void 0 : JI.files;
      return "number" === typeof(null === JI || void 0 === JI ? void 0 : JI.apiVersion) && "string" === typeof JI.name && (null === JI.author || "string" === typeof JI.author) && (void 0 === JI.keepCircleShadows || "boolean" === typeof JI.keepCircleShadows) && "object" === typeof iI && null !== iI && Object.values(iI).every((II => "string" === typeof II))
    }

    function PI(II, JI) {
      return {
        apiVersion: JI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === JI.keepCircleShadows
      }
    }
    const DI = "Bloxdhub",
      LI = "https://bloxdhub.com/shaders";

    function XI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const HI = "Screenshot generation failed.",
      qI = "Its screenshots couldn't be generated:";

    function hI(II) {
      var JI;
      return II === HI || null !== (JI = null === II || void 0 === II ? void 0 : II.startsWith(qI)) && void 0 !== JI && JI
    }

    function ZI(II, JI) {
      return `shaderPacks/${II}/${JI}.json`
    }

    function KI(II, JI, iI, pI) {
      return null === JI.renderId ? yI(II, JI.baselineVersion, iI, pI) : `${II}/${function(II,JI,iI,pI){return`shaderPacks/${II}/${JI}/${iI}-${pI}.webp`}(JI.packId,JI.renderId,iI,pI)}`
    }

    function yI(II, JI, iI, pI) {
      return `${II}/${function(II,JI,iI){return`shaderPacks/baseline/${II}/${JI}-${iI}.webp`}(JI,iI,pI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);