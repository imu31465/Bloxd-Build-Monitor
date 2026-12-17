export const id = 202;
export const ids = [202];
export const modules = {
  39011: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      compilePagePack: () => qU,
      prefetchCompiler: () => TU,
      reconcileHint: () => wU
    });
    var nU = eU(10387),
      FU = eU(10423),
      OU = eU(5899),
      pU = eU(10410),
      KU = eU(10417);

    function TU() {
      (0, nU.loadPageShaderPackCompiler)()
    }
    async function wU() {
      const UU = await (0, nU.loadPageShaderPackCompiler)();
      await (UU ? (0, FU.reconcileStoredShaderPackHint)(UU) : (0, FU.forgetShaderPackActiveHint)())
    }
    async function qU(UU) {
      var jU;
      const eU = await (0, nU.loadPageShaderPackCompiler)();
      if (!eU) return {
        status: "none"
      };
      const TU = await (0, KU.withCurrentPreset)(UU, eU);
      let wU = null;
      const qU = () => wU ??= eU.IG((0, FU.storedShaderPackFiles)(TU), (0, OU.shaderPackTextures)()),
        uU = await (0, pU.d)(TU, eU, qU),
        AU = (0, FU.storedPackOutcome)(uU, eU);
      if ("none" === AU.kind || void 0 !== (null === (jU = UU.validation) || void 0 === jU ? void 0 : jU.failedInGame)) return {
        status: "none"
      };
      const lU = qU();
      if ("blocked" === AU.kind) return {
        status: "blocked",
        messageKey: AU.messageKey,
        variants: 0 === lU.errors.length ? lU.variants : null
      };
      if (lU.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", lU.errors), {
        status: "none"
      };
      const {
        name: JU,
        keepCircleShadows: WU
      } = uU.manifest, aU = (0, KU.shippedPresetOf)(uU);
      return {
        status: "active",
        pack: {
          name: JU,
          variants: lU.variants,
          keepCircleShadows: !0 === WU,
          ...aU && {
            preset: aU,
            presetCopy: uU
          }
        }
      }
    }
  },
  10410: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      d: () => lU,
      f: () => uU
    });
    var nU = eU(5835),
      FU = eU(10417),
      OU = eU(10423),
      pU = eU(5899),
      KU = eU(823);
    const TU = 100,
      wU = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function qU(UU) {
      var jU;
      const eU = null !== (jU = UU.warnings) && void 0 !== jU ? jU : [],
        nU = UU.errors.length > 0 && 0 === UU.moreErrors && UU.errors.every((UU => null !== UU.file && wU.some((jU => UU.message.includes(jU))) && eU.some((jU => jU.file === UU.file && jU.line === UU.line))));
      return nU ? {
        forWarnings: nU,
        errors: eU,
        warnings: []
      } : {
        forWarnings: nU,
        errors: UU.errors,
        warnings: eU
      }
    }

    function uU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KU.C)();
      return AU(UU, UU.IG(jU, (0, pU.shaderPackTextures)()), eU, nU)
    }
    async function AU(UU, jU, eU, FU) {
      if (jU.errors.length > 0) return JU(UU, jU.errors, jU);
      const OU = await
      function(UU) {
        return (0, KU.d)(UU, "validate the shader pack")
      }(FU);
      if (!OU) return null;
      if (void 0 !== eU && (0, nU.r)(eU)) return JU(UU, [], jU);
      const pU = await async function(UU) {
        try {
          return await UU.requestDevice()
        } catch (jU) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", jU), null
        }
      }(OU);
      if (!pU) return null;
      let TU = !1;
      pU.lost.then((() => {
        TU = !0
      }));
      try {
        const eU = await Promise.all(jU.validationModules.map((jU => async function(UU, jU, eU) {
          jU.pushErrorScope("validation");
          const nU = jU.createShaderModule({
              code: eU.code
            }),
            FU = jU.popErrorScope(),
            {
              messages: OU
            } = await nU.getCompilationInfo(),
            pU = OU.filter((UU => "error" === UU.type)).map((jU => UU.mapValidationMessage(eU, jU))),
            KU = await FU;
          KU && 0 === pU.length && pU.push({
            file: null,
            line: 0,
            message: KU.message,
            variants: [eU.key]
          });
          return pU
        }(UU, pU, jU))));
        return TU ? null : JU(UU, UU.iG(eU.flat()), jU)
      } catch (wU) {
        return console.error("Couldn't validate the shader pack on WebGPU.", wU), null
      } finally {
        pU.destroy()
      }
    }
    async function lU(UU, jU) {
      var eU, nU;
      let TU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => jU.IG((0, OU.storedShaderPackFiles)(UU), (0, pU.shaderPackTextures)());
      if (!(0, OU.shaderPackNeedsCheck)(UU, jU) || (0, OU.isOtherApiVersion)(UU) || null !== (eU = UU.validation) && void 0 !== eU && eU.failedInGame) return UU;
      const wU = await AU(jU, TU(), (0, FU.shippedPresetOf)(UU), (0, KU.C)());
      if (!wU) return UU;
      const qU = !1 === (null === (nU = UU.validation) || void 0 === nU ? void 0 : nU.ok) && !UU.validation.fromRecheck,
        uU = {
          ...UU,
          validation: qU ? wU : {
            ...wU,
            fromRecheck: !0
          }
        };
      return await (0, OU.replaceShaderPack)(UU, uU, jU) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), uU
    }

    function JU(UU, jU, eU) {
      return {
        headerVersion: (0, OU.pageShaderPackValidationVersion)(UU),
        ok: 0 === jU.length,
        errors: jU.slice(0, TU),
        moreErrors: Math.max(0, jU.length - TU),
        offInStrict: eU.offInStrict,
        warnings: eU.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);