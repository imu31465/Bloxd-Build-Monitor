export const id = 182;
export const ids = [182];
export const modules = {
  43085: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => fY,
      installListedShaderPack: () => ZY
    });
    var lY = bY(9387),
      HY = bY(5525),
      vY = bY(1521),
      qY = bY(9432),
      BY = bY(5517),
      VY = bY(5508),
      yY = bY(9471),
      pY = bY(9456);
    async function ZY(YY) {
      const QY = await (0, qY.loadPageShaderPackCompiler)();
      if (null === QY) return {
        kind: "failed",
        reason: "compiler"
      };
      const bY = await fY(YY, QY);
      return "failed" === bY.kind ? bY : await (0, yY.saveShaderPack)(bY.stored, QY) ? ((0, VY.g)(), bY) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function fY(YY, QY) {
      const bY = await async function(YY) {
        let {
          packId: QY,
          sourceHash: bY
        } = YY;
        try {
          const YY = await fetch(`${vY.clientSideServerUrls.s3Url}/${(0,lY.T)(QY,bY)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!YY.ok) return console.error(`Failed to download shader pack ${QY} (${YY.status})`), null;
          const HY = await YY.json();
          return "object" !== typeof HY || null === HY ? (console.error(`Shader pack ${QY}'s source isn't an object`), null) : HY
        } catch (HY) {
          return console.error(`Failed to download shader pack ${QY}`, HY), null
        }
      }(YY);
      if (null === bY) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: qY,
        keepCircleShadows: VY
      } = bY;
      if (!(0, BY.h)(qY)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const ZY = (0, HY.s)(bY.files);
      if ("string" === typeof ZY) return console.error(`A listed shader pack breaks the pack rules: ${ZY}`), {
        kind: "failed",
        reason: "invalid"
      };
      const fY = await (0, pY.j)(QY, ZY);
      if (!1 === (null === fY || void 0 === fY ? void 0 : fY.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const CY = {
        manifest: (0, lY.n)(YY, {
          apiVersion: qY,
          keepCircleShadows: VY
        }),
        files: ZY
      };
      return {
        kind: "loaded",
        stored: (0, yY.toStoredShaderPack)(CY, fY, {
          packId: YY.packId,
          sourceHash: YY.sourceHash
        })
      }
    }
  },
  9456: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      f: () => CY,
      j: () => ZY
    });
    var lY = bY(5481),
      HY = bY(9465),
      vY = bY(9471),
      qY = bY(5552),
      BY = bY(789);
    const VY = 100,
      yY = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function pY(YY) {
      var QY;
      const bY = null !== (QY = YY.warnings) && void 0 !== QY ? QY : [],
        lY = YY.errors.length > 0 && 0 === YY.moreErrors && YY.errors.every((YY => null !== YY.file && yY.some((QY => YY.message.includes(QY))) && bY.some((QY => QY.file === YY.file && QY.line === YY.line))));
      return lY ? {
        forWarnings: lY,
        errors: bY,
        warnings: []
      } : {
        forWarnings: lY,
        errors: YY.errors,
        warnings: bY
      }
    }

    function ZY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, BY.w)();
      return fY(YY, YY.rM(QY, (0, qY.shaderPackTextures)()), bY, lY)
    }
    async function fY(YY, QY, bY, HY) {
      if (QY.errors.length > 0) return oY(YY, QY.errors, QY);
      const vY = await
      function(YY) {
        return (0, BY.d)(YY, "validate the shader pack")
      }(HY);
      if (!vY) return null;
      if (void 0 !== bY && (0, lY.n)(bY)) return oY(YY, [], QY);
      const qY = await async function(YY) {
        try {
          return await YY.requestDevice()
        } catch (QY) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", QY), null
        }
      }(vY);
      if (!qY) return null;
      let VY = !1;
      qY.lost.then((() => {
        VY = !0
      }));
      try {
        const bY = await Promise.all(QY.validationModules.map((QY => async function(YY, QY, bY) {
          QY.pushErrorScope("validation");
          const lY = QY.createShaderModule({
              code: bY.code
            }),
            HY = QY.popErrorScope(),
            {
              messages: vY
            } = await lY.getCompilationInfo(),
            qY = vY.filter((YY => "error" === YY.type)).map((QY => YY.mapValidationMessage(bY, QY))),
            BY = await HY;
          BY && 0 === qY.length && qY.push({
            file: null,
            line: 0,
            message: BY.message,
            variants: [bY.key]
          });
          return qY
        }(YY, qY, QY))));
        return VY ? null : oY(YY, YY.gM(bY.flat()), QY)
      } catch (yY) {
        return console.error("Couldn't validate the shader pack on WebGPU.", yY), null
      } finally {
        qY.destroy()
      }
    }
    async function CY(YY, QY) {
      var bY, lY;
      let VY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => QY.rM((0, vY.storedShaderPackFiles)(YY), (0, qY.shaderPackTextures)());
      if (!(0, vY.shaderPackNeedsCheck)(YY, QY) || (0, vY.isOtherApiVersion)(YY) || null !== (bY = YY.validation) && void 0 !== bY && bY.failedInGame) return YY;
      const yY = await fY(QY, VY(), (0, HY.shippedPresetOf)(YY), (0, BY.w)());
      if (!yY) return YY;
      const pY = !1 === (null === (lY = YY.validation) || void 0 === lY ? void 0 : lY.ok) && !YY.validation.fromRecheck,
        ZY = {
          ...YY,
          validation: pY ? yY : {
            ...yY,
            fromRecheck: !0
          }
        };
      return await (0, vY.replaceShaderPack)(YY, ZY, QY) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ZY
    }

    function oY(YY, QY, bY) {
      return {
        headerVersion: (0, vY.pageShaderPackValidationVersion)(YY),
        ok: 0 === QY.length,
        errors: QY.slice(0, VY),
        moreErrors: Math.max(0, QY.length - VY),
        offInStrict: bY.offInStrict,
        warnings: bY.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);