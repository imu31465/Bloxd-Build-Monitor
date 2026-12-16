export const id = 192;
export const ids = [192];
export const modules = {
  38153: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      compilePagePack: () => Kw,
      prefetchCompiler: () => ow,
      reconcileHint: () => Lw
    });
    var Fw = Uw(9641),
      Dw = Uw(9664),
      uw = Uw(5770),
      jw = Uw(9657),
      pw = Uw(9659);

    function ow() {
      (0, Fw.loadPageShaderPackCompiler)()
    }
    async function Lw() {
      const ww = await (0, Fw.loadPageShaderPackCompiler)();
      await (ww ? (0, Dw.reconcileStoredShaderPackHint)(ww) : (0, Dw.forgetShaderPackActiveHint)())
    }
    async function Kw(ww) {
      var Pw;
      const Uw = await (0, Fw.loadPageShaderPackCompiler)();
      if (!Uw) return {
        status: "none"
      };
      const ow = await (0, pw.withCurrentPreset)(ww, Uw);
      let Lw = null;
      const Kw = () => Lw ??= Uw.fC((0, Dw.storedShaderPackFiles)(ow), (0, uw.shaderPackTextures)()),
        tw = await (0, jw.i)(ow, Uw, Kw),
        ew = (0, Dw.storedPackOutcome)(tw, Uw);
      if ("none" === ew.kind || void 0 !== (null === (Pw = ww.validation) || void 0 === Pw ? void 0 : Pw.failedInGame)) return {
        status: "none"
      };
      const Qw = Kw();
      if ("blocked" === ew.kind) return {
        status: "blocked",
        messageKey: ew.messageKey,
        variants: 0 === Qw.errors.length ? Qw.variants : null
      };
      if (Qw.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Qw.errors), {
        status: "none"
      };
      const {
        name: hw,
        keepCircleShadows: Ew
      } = tw.manifest, Zw = (0, pw.shippedPresetOf)(tw);
      return {
        status: "active",
        pack: {
          name: hw,
          variants: Qw.variants,
          keepCircleShadows: !0 === Ew,
          ...Zw && {
            preset: Zw,
            presetCopy: tw
          }
        }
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
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);