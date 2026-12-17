export const id = 143;
export const ids = [143];
export const modules = {
  38613: (OO, DO, MO) => {
    MO.d(DO, {
      startHarnessShaderPack: () => LO
    });
    var TO = MO(7822),
      SO = MO(5677),
      HO = MO(5660),
      IO = MO(10060),
      uO = MO(5672),
      kO = MO(5637),
      aO = MO(5714),
      QO = MO(10081);
    async function LO(OO, DO) {
      const {
        stored: MO,
        info: LO
      } = await async function(OO, DO) {
        const MO = await async function(OO) {
          const DO = await fetch(OO);
          if (!DO.ok) throw new Error(`Couldn't fetch the shader pack at ${OO}: HTTP ${DO.status}`);
          const MO = await DO.json();
          if (!(0, TO.l)(MO)) throw new Error(`The shader pack at ${OO} isn't a shader pack listing source`);
          return MO
        }(OO);
        if (!(0, uO.k)(MO.apiVersion)) throw new Error(`The pack is for shader pack API version ${MO.apiVersion}; this build runs version ${uO.e}`);
        const kO = {
            manifest: {
              apiVersion: MO.apiVersion,
              name: MO.name,
              author: MO.author,
              description: null,
              keepCircleShadows: !0 === MO.keepCircleShadows
            },
            files: MO.files,
            validation: null
          },
          LO = {
            url: OO,
            name: MO.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          gO = (0, SO.r)(MO.files);
        if ("string" === typeof gO) return LO.errors = [{
          file: null,
          line: 0,
          message: gO
        }], {
          stored: kO,
          info: LO
        };
        const zO = await (0, IO.loadPageShaderPackCompiler)();
        if (!zO) throw new Error("The shader pack compiler couldn't load");
        const EO = await (0, QO.i)(zO, gO);
        if (!EO) throw new Error("No WebGPU device could validate the shader pack");
        if (LO.errors = [...EO.errors], EO.ok) {
          const OO = zO.UW(gO, (0, aO.shaderPackTextures)());
          LO.features = (0, SO.p)(OO), LO.runsInMode = (0, HO.o)(OO.variants, DO), LO.programsInMode = HO.c.filter((MO => (0, HO.o)(OO.variants.filter((OO => OO.key.program === MO)), DO)))
        }
        return {
          stored: {
            ...kO,
            validation: EO
          },
          info: LO
        }
      }(OO, DO), [gO] = LO.errors;
      if (gO) {
        const OO = null === gO.file ? "" : `${gO.file}:${gO.line}: `,
          DO = LO.errors.length > 1 ? ` (${LO.errors.length-1} more)` : "";
        return {
          info: LO,
          problem: `The shader pack doesn't compile: ${OO}${gO.message}${DO}`
        }
      }
      return LO.runsInMode ? ((0, kO.setHarnessUrlShaderPack)(MO, DO), {
        info: LO,
        problem: null
      }) : {
        info: LO,
        problem: `The shader pack runs nothing in ${DO} mode`
      }
    }
  },
  10081: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      g: () => zO,
      i: () => LO
    });
    var TO = MO(5641),
      SO = MO(10088),
      HO = MO(10096),
      IO = MO(5714),
      uO = MO(720);
    const kO = 100,
      aO = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
        TO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && aO.some((DO => OO.message.includes(DO))) && MO.some((DO => DO.file === OO.file && DO.line === OO.line))));
      return TO ? {
        forWarnings: TO,
        errors: MO,
        warnings: []
      } : {
        forWarnings: TO,
        errors: OO.errors,
        warnings: MO
      }
    }

    function LO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
      return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
    }
    async function gO(OO, DO, MO, SO) {
      if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
      const HO = await
      function(OO) {
        return (0, uO.e)(OO, "validate the shader pack")
      }(SO);
      if (!HO) return null;
      if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
      const IO = await async function(OO) {
        try {
          return await OO.requestDevice()
        } catch (DO) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", DO), null
        }
      }(HO);
      if (!IO) return null;
      let kO = !1;
      IO.lost.then((() => {
        kO = !0
      }));
      try {
        const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
          DO.pushErrorScope("validation");
          const TO = DO.createShaderModule({
              code: MO.code
            }),
            SO = DO.popErrorScope(),
            {
              messages: HO
            } = await TO.getCompilationInfo(),
            IO = HO.filter((OO => "error" === OO.type)).map((DO => OO.mapValidationMessage(MO, DO))),
            uO = await SO;
          uO && 0 === IO.length && IO.push({
            file: null,
            line: 0,
            message: uO.message,
            variants: [MO.key]
          });
          return IO
        }(OO, IO, DO))));
        return kO ? null : EO(OO, OO.jW(MO.flat()), DO)
      } catch (aO) {
        return console.error("Couldn't validate the shader pack on WebGPU.", aO), null
      } finally {
        IO.destroy()
      }
    }
    async function zO(OO, DO) {
      var MO, TO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
      if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
      const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
      if (!aO) return OO;
      const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
        LO = {
          ...OO,
          validation: QO ? aO : {
            ...aO,
            fromRecheck: !0
          }
        };
      return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
    }

    function EO(OO, DO, MO) {
      return {
        headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
        ok: 0 === DO.length,
        errors: DO.slice(0, kO),
        moreErrors: Math.max(0, DO.length - kO),
        offInStrict: MO.offInStrict,
        warnings: MO.warnings
      }
    }
  },
  7822: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => KO,
      B: () => HO,
      D: () => uO,
      F: () => IO,
      G: () => TO,
      K: () => gO,
      L: () => QO,
      M: () => ZO,
      N: () => LO,
      O: () => aO,
      e: () => PO,
      i: () => XO,
      j: () => xO,
      l: () => zO,
      n: () => CO,
      p: () => EO,
      s: () => UO,
      w: () => kO,
      y: () => SO
    });
    const TO = ["forest", "desert", "water", "night", "cave"];
    const SO = {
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
      HO = ["popular", "updated", "newest"],
      IO = 3,
      uO = 32,
      kO = 300;

    function aO(OO, DO) {
      return OO.slice(0, DO).replace(/[\uD800-\uDBFF]$/, "")
    }
    const QO = 64,
      LO = 512,
      gO = 18e5;

    function zO(OO) {
      const DO = OO,
        MO = null === DO || void 0 === DO ? void 0 : DO.files;
      return "number" === typeof(null === DO || void 0 === DO ? void 0 : DO.apiVersion) && "string" === typeof DO.name && (null === DO.author || "string" === typeof DO.author) && (void 0 === DO.keepCircleShadows || "boolean" === typeof DO.keepCircleShadows) && "object" === typeof MO && null !== MO && Object.values(MO).every((OO => "string" === typeof OO))
    }

    function EO(OO, DO) {
      return {
        apiVersion: DO.apiVersion,
        name: OO.name,
        author: OO.ownerName,
        description: OO.description || null,
        keepCircleShadows: !0 === DO.keepCircleShadows
      }
    }
    const PO = "Bloxdhub",
      xO = "https://bloxdhub.com/shaders";

    function XO(OO) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(OO)}`
    }
    const pO = "Screenshot generation failed.",
      wO = "Its screenshots couldn't be generated:";

    function CO(OO) {
      var DO;
      return OO === pO || null !== (DO = null === OO || void 0 === OO ? void 0 : OO.startsWith(wO)) && void 0 !== DO && DO
    }

    function ZO(OO, DO) {
      return `shaderPacks/${OO}/${DO}.json`
    }

    function KO(OO, DO, MO, TO) {
      return null === DO.renderId ? UO(OO, DO.baselineVersion, MO, TO) : `${OO}/${function(OO,DO,MO,TO){return`shaderPacks/${OO}/${DO}/${MO}-${TO}.webp`}(DO.packId,DO.renderId,MO,TO)}`
    }

    function UO(OO, DO, MO, TO) {
      return `${OO}/${function(OO,DO,MO){return`shaderPacks/baseline/${OO}/${DO}-${MO}.webp`}(DO,MO,TO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);