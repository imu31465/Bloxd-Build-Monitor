export const id = 192;
export const ids = [192];
export const modules = {
  38480: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      compilePagePack: () => uI,
      prefetchCompiler: () => wI,
      reconcileHint: () => MI
    });
    var pI = iI(9864),
      rI = iI(9895),
      mI = iI(5858),
      EI = iI(9885),
      gI = iI(9891);

    function wI() {
      (0, pI.loadPageShaderPackCompiler)()
    }
    async function MI() {
      const II = await (0, pI.loadPageShaderPackCompiler)();
      await (II ? (0, rI.reconcileStoredShaderPackHint)(II) : (0, rI.forgetShaderPackActiveHint)())
    }
    async function uI(II) {
      var JI;
      const iI = await (0, pI.loadPageShaderPackCompiler)();
      if (!iI) return {
        status: "none"
      };
      const wI = await (0, gI.withCurrentPreset)(II, iI);
      let MI = null;
      const uI = () => MI ??= iI.mG((0, rI.storedShaderPackFiles)(wI), (0, mI.shaderPackTextures)()),
        xI = await (0, EI.f)(wI, iI, uI),
        kI = (0, rI.storedPackOutcome)(xI, iI);
      if ("none" === kI.kind || void 0 !== (null === (JI = II.validation) || void 0 === JI ? void 0 : JI.failedInGame)) return {
        status: "none"
      };
      const eI = uI();
      if ("blocked" === kI.kind) return {
        status: "blocked",
        messageKey: kI.messageKey,
        variants: 0 === eI.errors.length ? eI.variants : null
      };
      if (eI.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", eI.errors), {
        status: "none"
      };
      const {
        name: PI,
        keepCircleShadows: DI
      } = xI.manifest, LI = (0, gI.shippedPresetOf)(xI);
      return {
        status: "active",
        pack: {
          name: PI,
          variants: eI.variants,
          keepCircleShadows: !0 === DI,
          ...LI && {
            preset: LI,
            presetCopy: xI
          }
        }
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
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);