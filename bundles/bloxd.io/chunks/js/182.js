export const id = 182;
export const ids = [182];
export const modules = {
  42735: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      installListedShaderPack: () => hO
    });
    var kO = EO(9106),
      LO = EO(5400),
      zO = EO(1363),
      nO = EO(9164),
      dO = EO(5394),
      BO = EO(5386),
      HO = EO(9204),
      QO = EO(9186);
    async function hO(OO) {
      const yO = await (0, nO.loadPageShaderPackCompiler)();
      if (null === yO) return {
        kind: "failed",
        reason: "compiler"
      };
      const EO = await VO(OO, yO);
      return "failed" === EO.kind ? EO : await (0, HO.saveShaderPack)(EO.stored, yO) ? ((0, BO.h)(), EO) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function VO(OO, yO) {
      const EO = await async function(OO) {
        let {
          packId: yO,
          sourceHash: EO
        } = OO;
        try {
          const OO = await fetch(`${zO.clientSideServerUrls.s3Url}/${(0,kO.R)(yO,EO)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!OO.ok) return console.error(`Failed to download shader pack ${yO} (${OO.status})`), null;
          const LO = await OO.json();
          return "object" !== typeof LO || null === LO ? (console.error(`Shader pack ${yO}'s source isn't an object`), null) : LO
        } catch (LO) {
          return console.error(`Failed to download shader pack ${yO}`, LO), null
        }
      }(OO);
      if (null === EO) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: nO,
        keepCircleShadows: BO
      } = EO;
      if (!(0, dO.i)(nO)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const hO = (0, LO.o)(EO.files);
      if ("string" === typeof hO) return console.error(`A listed shader pack breaks the pack rules: ${hO}`), {
        kind: "failed",
        reason: "invalid"
      };
      const VO = await (0, QO.j)(yO, hO);
      if (!1 === (null === VO || void 0 === VO ? void 0 : VO.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const tO = {
        manifest: (0, kO.s)(OO, {
          apiVersion: nO,
          keepCircleShadows: BO
        }),
        files: hO
      };
      return {
        kind: "loaded",
        stored: (0, HO.toStoredShaderPack)(tO, VO, {
          packId: OO.packId,
          sourceHash: OO.sourceHash
        })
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