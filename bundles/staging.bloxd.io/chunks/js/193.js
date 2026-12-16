export const id = 193;
export const ids = [193];
export const modules = {
  44116: (II, JI, iI) => {
    iI.d(JI, {
      d: () => kI,
      installListedShaderPack: () => xI
    });
    var pI = iI(7943),
      rI = iI(5841),
      mI = iI(1574),
      EI = iI(9864),
      gI = iI(5837),
      wI = iI(5828),
      MI = iI(9895),
      uI = iI(9885);
    async function xI(II) {
      const JI = await (0, EI.loadPageShaderPackCompiler)();
      if (null === JI) return {
        kind: "failed",
        reason: "compiler"
      };
      const iI = await kI(II, JI);
      return "failed" === iI.kind ? iI : await (0, MI.saveShaderPack)(iI.stored, JI) ? ((0, wI.c)(), iI) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function kI(II, JI) {
      const iI = await async function(II) {
        let {
          packId: JI,
          sourceHash: iI
        } = II;
        try {
          const II = await fetch(`${mI.clientSideServerUrls.s3Url}/${(0,pI.L)(JI,iI)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!II.ok) return console.error(`Failed to download shader pack ${JI} (${II.status})`), null;
          const rI = await II.json();
          return "object" !== typeof rI || null === rI ? (console.error(`Shader pack ${JI}'s source isn't an object`), null) : rI
        } catch (rI) {
          return console.error(`Failed to download shader pack ${JI}`, rI), null
        }
      }(II);
      if (null === iI) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: EI,
        keepCircleShadows: wI
      } = iI;
      if (!(0, gI.h)(EI)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const xI = (0, rI.p)(iI.files);
      if ("string" === typeof xI) return console.error(`A listed shader pack breaks the pack rules: ${xI}`), {
        kind: "failed",
        reason: "invalid"
      };
      const kI = await (0, uI.i)(JI, xI);
      if (!1 === (null === kI || void 0 === kI ? void 0 : kI.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const eI = {
        manifest: (0, pI.m)(II, {
          apiVersion: EI,
          keepCircleShadows: wI
        }),
        files: xI
      };
      return {
        kind: "loaded",
        stored: (0, MI.toStoredShaderPack)(eI, kI, {
          packId: II.packId,
          sourceHash: II.sourceHash
        })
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