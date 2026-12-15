export const id = 181;
export const ids = [181];
export const modules = {
  37586: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      compilePagePack: () => QO,
      prefetchCompiler: () => BO,
      reconcileHint: () => HO
    });
    var kO = EO(9164),
      LO = EO(9204),
      zO = EO(5425),
      nO = EO(9186),
      dO = EO(9195);

    function BO() {
      (0, kO.loadPageShaderPackCompiler)()
    }
    async function HO() {
      const OO = await (0, kO.loadPageShaderPackCompiler)();
      await (OO ? (0, LO.reconcileStoredShaderPackHint)(OO) : (0, LO.forgetShaderPackActiveHint)())
    }
    async function QO(OO) {
      var yO;
      const EO = await (0, kO.loadPageShaderPackCompiler)();
      if (!EO) return {
        status: "none"
      };
      const BO = await (0, dO.withCurrentPreset)(OO, EO);
      let HO = null;
      const QO = () => HO ??= EO.Cx((0, LO.storedShaderPackFiles)(BO), (0, zO.shaderPackTextures)()),
        hO = await (0, nO.f)(BO, EO, QO),
        VO = (0, LO.storedPackOutcome)(hO, EO);
      if ("none" === VO.kind || void 0 !== (null === (yO = OO.validation) || void 0 === yO ? void 0 : yO.failedInGame)) return {
        status: "none"
      };
      const tO = QO();
      if ("blocked" === VO.kind) return {
        status: "blocked",
        messageKey: VO.messageKey,
        variants: 0 === tO.errors.length ? tO.variants : null
      };
      if (tO.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", tO.errors), {
        status: "none"
      };
      const {
        name: gO,
        keepCircleShadows: wO
      } = hO.manifest, bO = (0, dO.shippedPresetOf)(hO);
      return {
        status: "active",
        pack: {
          name: gO,
          variants: tO.variants,
          keepCircleShadows: !0 === wO,
          ...bO && {
            preset: bO,
            presetCopy: hO
          }
        }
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);