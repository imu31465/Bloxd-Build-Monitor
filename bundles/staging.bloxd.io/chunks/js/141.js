export const id = 141;
export const ids = [141];
export const modules = {
  38167: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      startHarnessShaderPack: () => tw
    });
    var Fw = Uw(7877),
      Dw = Uw(5739),
      uw = Uw(5715),
      jw = Uw(9641),
      pw = Uw(5732),
      ow = Uw(5685),
      Lw = Uw(5770),
      Kw = Uw(9657);
    async function tw(ww, Pw) {
      const {
        stored: Uw,
        info: tw
      } = await async function(ww, Pw) {
        const Uw = await async function(ww) {
          const Pw = await fetch(ww);
          if (!Pw.ok) throw new Error(`Couldn't fetch the shader pack at ${ww}: HTTP ${Pw.status}`);
          const Uw = await Pw.json();
          if (!(0, Fw.o)(Uw)) throw new Error(`The shader pack at ${ww} isn't a shader pack listing source`);
          return Uw
        }(ww);
        if (!(0, pw.i)(Uw.apiVersion)) throw new Error(`The pack is for shader pack API version ${Uw.apiVersion}; this build runs version ${pw.d}`);
        const ow = {
            manifest: {
              apiVersion: Uw.apiVersion,
              name: Uw.name,
              author: Uw.author,
              description: null,
              keepCircleShadows: !0 === Uw.keepCircleShadows
            },
            files: Uw.files,
            validation: null
          },
          tw = {
            url: ww,
            name: Uw.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          ew = (0, Dw.q)(Uw.files);
        if ("string" === typeof ew) return tw.errors = [{
          file: null,
          line: 0,
          message: ew
        }], {
          stored: ow,
          info: tw
        };
        const Qw = await (0, jw.loadPageShaderPackCompiler)();
        if (!Qw) throw new Error("The shader pack compiler couldn't load");
        const hw = await (0, Kw.k)(Qw, ew);
        if (!hw) throw new Error("No WebGPU device could validate the shader pack");
        if (tw.errors = [...hw.errors], hw.ok) {
          const ww = Qw.fC(ew, (0, Lw.shaderPackTextures)());
          tw.features = (0, Dw.m)(ww), tw.runsInMode = (0, uw.q)(ww.variants, Pw), tw.programsInMode = uw.b.filter((Uw => (0, uw.q)(ww.variants.filter((ww => ww.key.program === Uw)), Pw)))
        }
        return {
          stored: {
            ...ow,
            validation: hw
          },
          info: tw
        }
      }(ww, Pw), [ew] = tw.errors;
      if (ew) {
        const ww = null === ew.file ? "" : `${ew.file}:${ew.line}: `,
          Pw = tw.errors.length > 1 ? ` (${tw.errors.length-1} more)` : "";
        return {
          info: tw,
          problem: `The shader pack doesn't compile: ${ww}${ew.message}${Pw}`
        }
      }
      return tw.runsInMode ? ((0, ow.setHarnessUrlShaderPack)(Uw, Pw), {
        info: tw,
        problem: null
      }) : {
        info: tw,
        problem: `The shader pack runs nothing in ${Pw} mode`
      }
    }
  },
  9657: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      i: () => Qw,
      k: () => tw
    });
    var Fw = Uw(5696),
      Dw = Uw(9659),
      uw = Uw(9664),
      jw = Uw(5770),
      pw = Uw(836);
    const ow = 100,
      Lw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.warnings) && void 0 !== Pw ? Pw : [],
        Fw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Lw.some((Pw => ww.message.includes(Pw))) && Uw.some((Pw => Pw.file === ww.file && Pw.line === ww.line))));
      return Fw ? {
        forWarnings: Fw,
        errors: Uw,
        warnings: []
      } : {
        forWarnings: Fw,
        errors: ww.errors,
        warnings: Uw
      }
    }

    function tw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pw.A)();
      return ew(ww, ww.fC(Pw, (0, jw.shaderPackTextures)()), Uw, Fw)
    }
    async function ew(ww, Pw, Uw, Dw) {
      if (Pw.errors.length > 0) return hw(ww, Pw.errors, Pw);
      const uw = await
      function(ww) {
        return (0, pw.c)(ww, "validate the shader pack")
      }(Dw);
      if (!uw) return null;
      if (void 0 !== Uw && (0, Fw.n)(Uw)) return hw(ww, [], Pw);
      const jw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (Pw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", Pw), null
        }
      }(uw);
      if (!jw) return null;
      let ow = !1;
      jw.lost.then((() => {
        ow = !0
      }));
      try {
        const Uw = await Promise.all(Pw.validationModules.map((Pw => async function(ww, Pw, Uw) {
          Pw.pushErrorScope("validation");
          const Fw = Pw.createShaderModule({
              code: Uw.code
            }),
            Dw = Pw.popErrorScope(),
            {
              messages: uw
            } = await Fw.getCompilationInfo(),
            jw = uw.filter((ww => "error" === ww.type)).map((Pw => ww.mapValidationMessage(Uw, Pw))),
            pw = await Dw;
          pw && 0 === jw.length && jw.push({
            file: null,
            line: 0,
            message: pw.message,
            variants: [Uw.key]
          });
          return jw
        }(ww, jw, Pw))));
        return ow ? null : hw(ww, ww.zC(Uw.flat()), Pw)
      } catch (Lw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Lw), null
      } finally {
        jw.destroy()
      }
    }
    async function Qw(ww, Pw) {
      var Uw, Fw;
      let ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pw.fC((0, uw.storedShaderPackFiles)(ww), (0, jw.shaderPackTextures)());
      if (!(0, uw.shaderPackNeedsCheck)(ww, Pw) || (0, uw.isOtherApiVersion)(ww) || null !== (Uw = ww.validation) && void 0 !== Uw && Uw.failedInGame) return ww;
      const Lw = await ew(Pw, ow(), (0, Dw.shippedPresetOf)(ww), (0, pw.A)());
      if (!Lw) return ww;
      const Kw = !1 === (null === (Fw = ww.validation) || void 0 === Fw ? void 0 : Fw.ok) && !ww.validation.fromRecheck,
        tw = {
          ...ww,
          validation: Kw ? Lw : {
            ...Lw,
            fromRecheck: !0
          }
        };
      return await (0, uw.replaceShaderPack)(ww, tw, Pw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), tw
    }

    function hw(ww, Pw, Uw) {
      return {
        headerVersion: (0, uw.pageShaderPackValidationVersion)(ww),
        ok: 0 === Pw.length,
        errors: Pw.slice(0, ow),
        moreErrors: Math.max(0, Pw.length - ow),
        offInStrict: Uw.offInStrict,
        warnings: Uw.warnings
      }
    }
  },
  7877: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => uw,
      E: () => pw,
      F: () => jw,
      G: () => Fw,
      H: () => ew,
      J: () => Kw,
      N: () => aw,
      O: () => tw,
      Q: () => Lw,
      e: () => Ew,
      i: () => gw,
      k: () => Zw,
      o: () => Qw,
      r: () => sw,
      s: () => hw,
      t: () => lw,
      u: () => ow,
      y: () => Dw,
      z: () => Aw
    });
    const Fw = ["forest", "desert", "water", "night", "cave"];
    const Dw = {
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
      uw = ["popular", "updated", "newest"],
      jw = 3,
      pw = 32,
      ow = 300;

    function Lw(ww, Pw) {
      return ww.slice(0, Pw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Kw = 64,
      tw = 512,
      ew = 18e5;

    function Qw(ww) {
      const Pw = ww,
        Uw = null === Pw || void 0 === Pw ? void 0 : Pw.files;
      return "number" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.apiVersion) && "string" === typeof Pw.name && (null === Pw.author || "string" === typeof Pw.author) && (void 0 === Pw.keepCircleShadows || "boolean" === typeof Pw.keepCircleShadows) && "object" === typeof Uw && null !== Uw && Object.values(Uw).every((ww => "string" === typeof ww))
    }

    function hw(ww, Pw) {
      return {
        apiVersion: Pw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === Pw.keepCircleShadows
      }
    }
    const Ew = "Bloxdhub",
      Zw = "https://bloxdhub.com/shaders";

    function gw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const Ww = "Screenshot generation failed.",
      nw = "Its screenshots couldn't be generated:";

    function sw(ww) {
      var Pw;
      return ww === Ww || null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.startsWith(nw)) && void 0 !== Pw && Pw
    }

    function aw(ww, Pw) {
      return `shaderPacks/${ww}/${Pw}.json`
    }

    function Aw(ww, Pw, Uw, Fw) {
      return null === Pw.renderId ? lw(ww, Pw.baselineVersion, Uw, Fw) : `${ww}/${function(ww,Pw,Uw,Fw){return`shaderPacks/${ww}/${Pw}/${Uw}-${Fw}.webp`}(Pw.packId,Pw.renderId,Uw,Fw)}`
    }

    function lw(ww, Pw, Uw, Fw) {
      return `${ww}/${function(ww,Pw,Uw){return`shaderPacks/baseline/${ww}/${Pw}-${Uw}.webp`}(Pw,Uw,Fw)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);