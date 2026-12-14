export const id = 180;
export const ids = [180];
export const modules = {
  37102: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      compilePagePack: () => VT,
      prefetchCompiler: () => GT,
      reconcileHint: () => oT
    });
    var dT = NT(9037),
      yT = NT(9068),
      rT = NT(5436),
      xT = NT(9057),
      YT = NT(9064);

    function GT() {
      (0, dT.loadPageShaderPackCompiler)()
    }
    async function oT() {
      const TT = await (0, dT.loadPageShaderPackCompiler)();
      await (TT ? (0, yT.reconcileStoredShaderPackHint)(TT) : (0, yT.forgetShaderPackActiveHint)())
    }
    async function VT(TT) {
      var wT;
      const NT = await (0, dT.loadPageShaderPackCompiler)();
      if (!NT) return {
        status: "none"
      };
      const GT = await (0, YT.withCurrentPreset)(TT, NT);
      let oT = null;
      const VT = () => oT ??= NT.VZ((0, yT.storedShaderPackFiles)(GT), (0, rT.shaderPackTextures)()),
        hT = await (0, xT.d)(GT, NT, VT),
        mT = (0, yT.storedPackOutcome)(hT, NT);
      if ("none" === mT.kind || void 0 !== (null === (wT = TT.validation) || void 0 === wT ? void 0 : wT.failedInGame)) return {
        status: "none"
      };
      const WT = VT();
      if ("blocked" === mT.kind) return {
        status: "blocked",
        messageKey: mT.messageKey,
        variants: 0 === WT.errors.length ? WT.variants : null
      };
      if (WT.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", WT.errors), {
        status: "none"
      };
      const {
        name: BT,
        keepCircleShadows: FT
      } = hT.manifest, RT = (0, YT.shippedPresetOf)(hT);
      return {
        status: "active",
        pack: {
          name: BT,
          variants: WT.variants,
          keepCircleShadows: !0 === FT,
          ...RT && {
            preset: RT,
            presetCopy: hT
          }
        }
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
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);