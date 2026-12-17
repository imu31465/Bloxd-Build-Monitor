export const id = 203;
export const ids = [203];
export const modules = {
  44079: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => lU,
      installListedShaderPack: () => AU
    });
    var nU = eU(8079),
      FU = eU(5865),
      OU = eU(1538),
      pU = eU(10387),
      KU = eU(5860),
      TU = eU(5852),
      wU = eU(5894),
      qU = eU(10423),
      uU = eU(10410);
    async function AU(UU) {
      const jU = await (0, pU.loadPageShaderPackCompiler)();
      if (null === jU) return {
        kind: "failed",
        reason: "compiler"
      };
      const eU = await lU(UU, jU);
      return "failed" === eU.kind ? eU : await (0, qU.saveShaderPack)(eU.stored, jU) ? ((0, TU.i)(), (0, wU.noteShaderPackPresetV2Changed)(), eU) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function lU(UU, jU) {
      const eU = await async function(UU) {
        let {
          packId: jU,
          sourceHash: eU
        } = UU;
        try {
          const UU = await fetch(`${OU.clientSideServerUrls.s3Url}/${(0,nU.L)(jU,eU)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!UU.ok) return console.error(`Failed to download shader pack ${jU} (${UU.status})`), null;
          const FU = await UU.json();
          return "object" !== typeof FU || null === FU ? (console.error(`Shader pack ${jU}'s source isn't an object`), null) : FU
        } catch (FU) {
          return console.error(`Failed to download shader pack ${jU}`, FU), null
        }
      }(UU);
      if (null === eU) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: pU,
        keepCircleShadows: TU
      } = eU;
      if (!(0, KU.i)(pU)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const wU = (0, FU.w)(eU.files);
      if ("string" === typeof wU) return console.error(`A listed shader pack breaks the pack rules: ${wU}`), {
        kind: "failed",
        reason: "invalid"
      };
      const AU = await (0, uU.f)(jU, wU);
      if (!1 === (null === AU || void 0 === AU ? void 0 : AU.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const lU = {
        manifest: (0, nU.k)(UU, {
          apiVersion: pU,
          keepCircleShadows: TU
        }),
        files: wU
      };
      return {
        kind: "loaded",
        stored: (0, qU.toStoredShaderPack)(lU, AU, {
          packId: UU.packId,
          sourceHash: UU.sourceHash
        })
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