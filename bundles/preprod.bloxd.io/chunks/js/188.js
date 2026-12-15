export const id = 188;
export const ids = [188];
export const modules = {
  43768: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      installListedShaderPack: () => jD
    });
    var kD = FD(7637),
      sD = FD(5586),
      UD = FD(1455),
      xD = FD(9478),
      dD = FD(5579),
      uD = FD(5576),
      pD = FD(9517),
      zD = FD(9502);
    async function jD(DD) {
      const JD = await (0, xD.loadPageShaderPackCompiler)();
      if (null === JD) return {
        kind: "failed",
        reason: "compiler"
      };
      const FD = await tD(DD, JD);
      return "failed" === FD.kind ? FD : await (0, pD.saveShaderPack)(FD.stored, JD) ? ((0, uD.c)(), FD) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function tD(DD, JD) {
      const FD = await async function(DD) {
        let {
          packId: JD,
          sourceHash: FD
        } = DD;
        try {
          const DD = await fetch(`${UD.clientSideServerUrls.s3Url}/${(0,kD.S)(JD,FD)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!DD.ok) return console.error(`Failed to download shader pack ${JD} (${DD.status})`), null;
          const sD = await DD.json();
          return "object" !== typeof sD || null === sD ? (console.error(`Shader pack ${JD}'s source isn't an object`), null) : sD
        } catch (sD) {
          return console.error(`Failed to download shader pack ${JD}`, sD), null
        }
      }(DD);
      if (null === FD) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: xD,
        keepCircleShadows: uD
      } = FD;
      if (!(0, dD.g)(xD)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const jD = (0, sD.x)(FD.files);
      if ("string" === typeof jD) return console.error(`A listed shader pack breaks the pack rules: ${jD}`), {
        kind: "failed",
        reason: "invalid"
      };
      const tD = await (0, zD.l)(JD, jD);
      if (!1 === (null === tD || void 0 === tD ? void 0 : tD.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const eD = {
        manifest: (0, kD.n)(DD, {
          apiVersion: xD,
          keepCircleShadows: uD
        }),
        files: jD
      };
      return {
        kind: "loaded",
        stored: (0, pD.toStoredShaderPack)(eD, tD, {
          packId: DD.packId,
          sourceHash: DD.sourceHash
        })
      }
    }
  },
  9502: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => eD,
      l: () => jD
    });
    var kD = FD(5564),
      sD = FD(9509),
      UD = FD(9517),
      xD = FD(5606),
      dD = FD(773);
    const uD = 100,
      pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
        kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
      return kD ? {
        forWarnings: kD,
        errors: FD,
        warnings: []
      } : {
        forWarnings: kD,
        errors: DD.errors,
        warnings: FD
      }
    }

    function jD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
      return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
    }
    async function tD(DD, JD, FD, sD) {
      if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
      const UD = await
      function(DD) {
        return (0, dD.b)(DD, "validate the shader pack")
      }(sD);
      if (!UD) return null;
      if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
      const xD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (JD) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", JD), null
        }
      }(UD);
      if (!xD) return null;
      let uD = !1;
      xD.lost.then((() => {
        uD = !0
      }));
      try {
        const FD = await Promise.all(JD.validationModules.map((JD => async function(DD, JD, FD) {
          JD.pushErrorScope("validation");
          const kD = JD.createShaderModule({
              code: FD.code
            }),
            sD = JD.popErrorScope(),
            {
              messages: UD
            } = await kD.getCompilationInfo(),
            xD = UD.filter((DD => "error" === DD.type)).map((JD => DD.mapValidationMessage(FD, JD))),
            dD = await sD;
          dD && 0 === xD.length && xD.push({
            file: null,
            line: 0,
            message: dD.message,
            variants: [FD.key]
          });
          return xD
        }(DD, xD, JD))));
        return uD ? null : yD(DD, DD.fY(FD.flat()), JD)
      } catch (pD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", pD), null
      } finally {
        xD.destroy()
      }
    }
    async function eD(DD, JD) {
      var FD, kD;
      let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JD.rY((0, UD.storedShaderPackFiles)(DD), (0, xD.shaderPackTextures)());
      if (!(0, UD.shaderPackNeedsCheck)(DD, JD) || (0, UD.isOtherApiVersion)(DD) || null !== (FD = DD.validation) && void 0 !== FD && FD.failedInGame) return DD;
      const pD = await tD(JD, uD(), (0, sD.shippedPresetOf)(DD), (0, dD.p)());
      if (!pD) return DD;
      const zD = !1 === (null === (kD = DD.validation) || void 0 === kD ? void 0 : kD.ok) && !DD.validation.fromRecheck,
        jD = {
          ...DD,
          validation: zD ? pD : {
            ...pD,
            fromRecheck: !0
          }
        };
      return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
    }

    function yD(DD, JD, FD) {
      return {
        headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
        ok: 0 === JD.length,
        errors: JD.slice(0, uD),
        moreErrors: Math.max(0, JD.length - uD),
        offInStrict: FD.offInStrict,
        warnings: FD.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);