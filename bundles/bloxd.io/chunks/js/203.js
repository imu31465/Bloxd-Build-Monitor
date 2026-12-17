export const id = 203;
export const ids = [203];
export const modules = {
  43720: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zO,
      installListedShaderPack: () => gO
    });
    var TO = MO(7822),
      SO = MO(5677),
      HO = MO(1501),
      IO = MO(10060),
      uO = MO(5672),
      kO = MO(5667),
      aO = MO(5711),
      QO = MO(10096),
      LO = MO(10081);
    async function gO(OO) {
      const DO = await (0, IO.loadPageShaderPackCompiler)();
      if (null === DO) return {
        kind: "failed",
        reason: "compiler"
      };
      const MO = await zO(OO, DO);
      return "failed" === MO.kind ? MO : await (0, QO.saveShaderPack)(MO.stored, DO) ? ((0, kO.f)(), (0, aO.noteShaderPackPresetV2Changed)(), MO) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function zO(OO, DO) {
      const MO = await async function(OO) {
        let {
          packId: DO,
          sourceHash: MO
        } = OO;
        try {
          const OO = await fetch(`${HO.clientSideServerUrls.s3Url}/${(0,TO.M)(DO,MO)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!OO.ok) return console.error(`Failed to download shader pack ${DO} (${OO.status})`), null;
          const SO = await OO.json();
          return "object" !== typeof SO || null === SO ? (console.error(`Shader pack ${DO}'s source isn't an object`), null) : SO
        } catch (SO) {
          return console.error(`Failed to download shader pack ${DO}`, SO), null
        }
      }(OO);
      if (null === MO) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: IO,
        keepCircleShadows: kO
      } = MO;
      if (!(0, uO.k)(IO)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const aO = (0, SO.r)(MO.files);
      if ("string" === typeof aO) return console.error(`A listed shader pack breaks the pack rules: ${aO}`), {
        kind: "failed",
        reason: "invalid"
      };
      const gO = await (0, LO.i)(DO, aO);
      if (!1 === (null === gO || void 0 === gO ? void 0 : gO.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const zO = {
        manifest: (0, TO.p)(OO, {
          apiVersion: IO,
          keepCircleShadows: kO
        }),
        files: aO
      };
      return {
        kind: "loaded",
        stored: (0, QO.toStoredShaderPack)(zO, gO, {
          packId: OO.packId,
          sourceHash: OO.sourceHash
        })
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