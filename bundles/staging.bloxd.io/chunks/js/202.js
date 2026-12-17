export const id = 202;
export const ids = [202];
export const modules = {
  38601: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      compilePagePack: () => QO,
      prefetchCompiler: () => kO,
      reconcileHint: () => aO
    });
    var TO = MO(10060),
      SO = MO(10096),
      HO = MO(5714),
      IO = MO(10081),
      uO = MO(10088);

    function kO() {
      (0, TO.loadPageShaderPackCompiler)()
    }
    async function aO() {
      const OO = await (0, TO.loadPageShaderPackCompiler)();
      await (OO ? (0, SO.reconcileStoredShaderPackHint)(OO) : (0, SO.forgetShaderPackActiveHint)())
    }
    async function QO(OO) {
      var DO;
      const MO = await (0, TO.loadPageShaderPackCompiler)();
      if (!MO) return {
        status: "none"
      };
      const kO = await (0, uO.withCurrentPreset)(OO, MO);
      let aO = null;
      const QO = () => aO ??= MO.UW((0, SO.storedShaderPackFiles)(kO), (0, HO.shaderPackTextures)()),
        LO = await (0, IO.g)(kO, MO, QO),
        gO = (0, SO.storedPackOutcome)(LO, MO);
      if ("none" === gO.kind || void 0 !== (null === (DO = OO.validation) || void 0 === DO ? void 0 : DO.failedInGame)) return {
        status: "none"
      };
      const zO = QO();
      if ("blocked" === gO.kind) return {
        status: "blocked",
        messageKey: gO.messageKey,
        variants: 0 === zO.errors.length ? zO.variants : null
      };
      if (zO.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", zO.errors), {
        status: "none"
      };
      const {
        name: EO,
        keepCircleShadows: PO
      } = LO.manifest, xO = (0, uO.shippedPresetOf)(LO);
      return {
        status: "active",
        pack: {
          name: EO,
          variants: zO.variants,
          keepCircleShadows: !0 === PO,
          ...xO && {
            preset: xO,
            presetCopy: LO
          }
        }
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);