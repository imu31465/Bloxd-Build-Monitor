export const id = 138;
export const ids = [138];
export const modules = {
  38137: (DD, JD, FD) => {
    FD.d(JD, {
      startHarnessShaderPack: () => jD
    });
    var kD = FD(7637),
      sD = FD(5586),
      UD = FD(5573),
      xD = FD(9478),
      dD = FD(5579),
      uD = FD(5551),
      pD = FD(5606),
      zD = FD(9502);
    async function jD(DD, JD) {
      const {
        stored: FD,
        info: jD
      } = await async function(DD, JD) {
        const FD = await async function(DD) {
          const JD = await fetch(DD);
          if (!JD.ok) throw new Error(`Couldn't fetch the shader pack at ${DD}: HTTP ${JD.status}`);
          const FD = await JD.json();
          if (!(0, kD.k)(FD)) throw new Error(`The shader pack at ${DD} isn't a shader pack listing source`);
          return FD
        }(DD);
        if (!(0, dD.g)(FD.apiVersion)) throw new Error(`The pack is for shader pack API version ${FD.apiVersion}; this build runs version ${dD.b}`);
        const uD = {
            manifest: {
              apiVersion: FD.apiVersion,
              name: FD.name,
              author: FD.author,
              description: null,
              keepCircleShadows: !0 === FD.keepCircleShadows
            },
            files: FD.files,
            validation: null
          },
          jD = {
            url: DD,
            name: FD.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          tD = (0, sD.x)(FD.files);
        if ("string" === typeof tD) return jD.errors = [{
          file: null,
          line: 0,
          message: tD
        }], {
          stored: uD,
          info: jD
        };
        const eD = await (0, xD.loadPageShaderPackCompiler)();
        if (!eD) throw new Error("The shader pack compiler couldn't load");
        const yD = await (0, zD.l)(eD, tD);
        if (!yD) throw new Error("No WebGPU device could validate the shader pack");
        if (jD.errors = [...yD.errors], yD.ok) {
          const DD = eD.rY(tD, (0, pD.shaderPackTextures)());
          jD.features = (0, sD.t)(DD), jD.runsInMode = (0, UD.r)(DD.variants, JD), jD.programsInMode = UD.d.filter((FD => (0, UD.r)(DD.variants.filter((DD => DD.key.program === FD)), JD)))
        }
        return {
          stored: {
            ...uD,
            validation: yD
          },
          info: jD
        }
      }(DD, JD), [tD] = jD.errors;
      if (tD) {
        const DD = null === tD.file ? "" : `${tD.file}:${tD.line}: `,
          JD = jD.errors.length > 1 ? ` (${jD.errors.length-1} more)` : "";
        return {
          info: jD,
          problem: `The shader pack doesn't compile: ${DD}${tD.message}${JD}`
        }
      }
      return jD.runsInMode ? ((0, uD.setHarnessUrlShaderPack)(FD, JD), {
        info: jD,
        problem: null
      }) : {
        info: jD,
        problem: `The shader pack runs nothing in ${JD} mode`
      }
    }
  },
  9502: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => eD,
      l: () => jD
    });
    var kD = FD(5564),
      sD = FD(9509),
      UD = FD(9517),
      xD = FD(5606),
      dD = FD(773);
    const uD = 100,
      pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
        kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
      return kD ? {
        forWarnings: kD,
        errors: FD,
        warnings: []
      } : {
        forWarnings: kD,
        errors: DD.errors,
        warnings: FD
      }
    }

    function jD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
      return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
    }
    async function tD(DD, JD, FD, sD) {
      if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
      const UD = await
      function(DD) {
        return (0, dD.b)(DD, "validate the shader pack")
      }(sD);
      if (!UD) return null;
      if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
      const xD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (JD) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JD), null
        }
      }(UD);
      if (!xD) return null;
      let uD = !1;
      xD.lost.then((() => {
        uD = !0
      }));
      try {
        const FD = await Promise.all(JD.validationModules.map((JD => async function(DD, JD, FD) {
          JD.pushErrorScope("validation");
          const kD = JD.createShaderModule({
              code: FD.code
            }),
            sD = JD.popErrorScope(),
            {
              messages: UD
            } = await kD.getCompilationInfo(),
            xD = UD.filter((DD => "error" === DD.type)).map((JD => DD.mapValidationMessage(FD, JD))),
            dD = await sD;
          dD && 0 === xD.length && xD.push({
            file: null,
            line: 0,
            message: dD.message,
            variants: [FD.key]
          });
          return xD
        }(DD, xD, JD))));
        return uD ? null : yD(DD, DD.fY(FD.flat()), JD)
      } catch (pD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", pD), null
      } finally {
        xD.destroy()
      }
    }
    async function eD(DD, JD) {
      var FD, kD;
      let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JD.rY((0, UD.storedShaderPackFiles)(DD), (0, xD.shaderPackTextures)());
      if (!(0, UD.shaderPackNeedsCheck)(DD, JD) || (0, UD.isOtherApiVersion)(DD) || null !== (FD = DD.validation) && void 0 !== FD && FD.failedInGame) return DD;
      const pD = await tD(JD, uD(), (0, sD.shippedPresetOf)(DD), (0, dD.p)());
      if (!pD) return DD;
      const zD = !1 === (null === (kD = DD.validation) || void 0 === kD ? void 0 : kD.ok) && !DD.validation.fromRecheck,
        jD = {
          ...DD,
          validation: zD ? pD : {
            ...pD,
            fromRecheck: !0
          }
        };
      return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
    }

    function yD(DD, JD, FD) {
      return {
        headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
        ok: 0 === JD.length,
        errors: JD.slice(0, uD),
        moreErrors: Math.max(0, JD.length - uD),
        offInStrict: FD.offInStrict,
        warnings: FD.warnings
      }
    }
  },
  7637: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => UD,
      G: () => dD,
      I: () => xD,
      M: () => kD,
      O: () => tD,
      Q: () => zD,
      S: () => fD,
      W: () => jD,
      X: () => pD,
      c: () => hD,
      f: () => GD,
      j: () => rD,
      k: () => eD,
      m: () => SD,
      n: () => yD,
      q: () => qD,
      t: () => uD,
      w: () => sD,
      z: () => nD
    });
    const kD = ["forest", "desert", "water", "night", "cave"];
    const sD = {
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
      UD = ["popular", "updated", "newest"],
      xD = 3,
      dD = 32,
      uD = 300;

    function pD(DD, JD) {
      return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
    }
    const zD = 64,
      jD = 512,
      tD = 18e5;

    function eD(DD) {
      const JD = DD,
        FD = null === JD || void 0 === JD ? void 0 : JD.files;
      return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof FD && null !== FD && Object.values(FD).every((DD => "string" === typeof DD))
    }

    function yD(DD, JD) {
      return {
        apiVersion: JD.apiVersion,
        name: DD.name,
        author: DD.ownerName,
        description: DD.description || null,
        keepCircleShadows: !0 === JD.keepCircleShadows
      }
    }
    const hD = "Bloxdhub",
      rD = "https://bloxdhub.com/shaders";

    function GD(DD) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
    }
    const BD = "Screenshot generation failed.",
      LD = "Its screenshots couldn't be generated:";

    function SD(DD) {
      var JD;
      return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
    }

    function fD(DD, JD) {
      return `shaderPacks/${DD}/${JD}.json`
    }

    function nD(DD, JD, FD, kD) {
      return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
    }

    function qD(DD, JD, FD, kD) {
      return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);