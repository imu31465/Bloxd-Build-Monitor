export const id = 172;
export const ids = [172];
export const modules = {
  37926: (YY, QY, bY) => {
    bY.d(QY, {
      startHarnessShaderPack: () => ZY
    });
    var lY = bY(9387),
      HY = bY(5525),
      vY = bY(5501),
      qY = bY(9432),
      BY = bY(5517),
      VY = bY(5470),
      yY = bY(5552),
      pY = bY(9456);
    async function ZY(YY, QY) {
      const {
        stored: bY,
        info: ZY
      } = await async function(YY, QY) {
        const bY = await async function(YY) {
          const QY = await fetch(YY);
          if (!QY.ok) throw new Error(`Couldn't fetch the shader pack at ${YY}: HTTP ${QY.status}`);
          const bY = await QY.json();
          if (!(0, lY.g)(bY)) throw new Error(`The shader pack at ${YY} isn't a shader pack listing source`);
          return bY
        }(YY);
        if (!(0, BY.h)(bY.apiVersion)) throw new Error(`The pack is for shader pack API version ${bY.apiVersion}; this build runs version ${BY.e}`);
        const VY = {
            manifest: {
              apiVersion: bY.apiVersion,
              name: bY.name,
              author: bY.author,
              description: null,
              keepCircleShadows: !0 === bY.keepCircleShadows
            },
            files: bY.files,
            validation: null
          },
          ZY = {
            url: YY,
            name: bY.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          fY = (0, HY.s)(bY.files);
        if ("string" === typeof fY) return ZY.errors = [{
          file: null,
          line: 0,
          message: fY
        }], {
          stored: VY,
          info: ZY
        };
        const CY = await (0, qY.loadPageShaderPackCompiler)();
        if (!CY) throw new Error("The shader pack compiler couldn't load");
        const oY = await (0, pY.j)(CY, fY);
        if (!oY) throw new Error("No WebGPU device could validate the shader pack");
        if (ZY.errors = [...oY.errors], oY.ok) {
          const YY = CY.rM(fY, (0, yY.shaderPackTextures)());
          ZY.features = (0, HY.r)(YY), ZY.runsInMode = (0, vY.k)(YY.variants, QY), ZY.programsInMode = vY.b.filter((bY => (0, vY.k)(YY.variants.filter((YY => YY.key.program === bY)), QY)))
        }
        return {
          stored: {
            ...VY,
            validation: oY
          },
          info: ZY
        }
      }(YY, QY), [fY] = ZY.errors;
      if (fY) {
        const YY = null === fY.file ? "" : `${fY.file}:${fY.line}: `,
          QY = ZY.errors.length > 1 ? ` (${ZY.errors.length-1} more)` : "";
        return {
          info: ZY,
          problem: `The shader pack doesn't compile: ${YY}${fY.message}${QY}`
        }
      }
      return ZY.runsInMode ? ((0, VY.setHarnessUrlShaderPack)(bY, QY), {
        info: ZY,
        problem: null
      }) : {
        info: ZY,
        problem: `The shader pack runs nothing in ${QY} mode`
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
  },
  9387: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => LY,
      E: () => vY,
      F: () => BY,
      H: () => qY,
      I: () => lY,
      M: () => fY,
      P: () => pY,
      T: () => AY,
      V: () => ZY,
      X: () => yY,
      b: () => FY,
      d: () => KY,
      f: () => xY,
      g: () => CY,
      j: () => GY,
      n: () => oY,
      q: () => mY,
      s: () => VY,
      w: () => HY
    });
    const lY = ["forest", "desert", "water", "night", "cave"];
    const HY = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      vY = ["popular", "updated", "newest"],
      qY = 3,
      BY = 32,
      VY = 300;

    function yY(YY, QY) {
      return YY.slice(0, QY).replace(/[\uD800-\uDBFF]$/, "")
    }
    const pY = 64,
      ZY = 512,
      fY = 18e5;

    function CY(YY) {
      const QY = YY,
        bY = null === QY || void 0 === QY ? void 0 : QY.files;
      return "number" === typeof(null === QY || void 0 === QY ? void 0 : QY.apiVersion) && "string" === typeof QY.name && (null === QY.author || "string" === typeof QY.author) && (void 0 === QY.keepCircleShadows || "boolean" === typeof QY.keepCircleShadows) && "object" === typeof bY && null !== bY && Object.values(bY).every((YY => "string" === typeof YY))
    }

    function oY(YY, QY) {
      return {
        apiVersion: QY.apiVersion,
        name: YY.name,
        author: YY.ownerName,
        description: YY.description || null,
        keepCircleShadows: !0 === QY.keepCircleShadows
      }
    }
    const FY = "Bloxdhub",
      xY = "https://bloxdhub.com/shaders";

    function KY(YY) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(YY)}`
    }
    const eY = "Screenshot generation failed.",
      DY = "Its screenshots couldn't be generated:";

    function GY(YY) {
      var QY;
      return YY === eY || null !== (QY = null === YY || void 0 === YY ? void 0 : YY.startsWith(DY)) && void 0 !== QY && QY
    }

    function AY(YY, QY) {
      return `shaderPacks/${YY}/${QY}.json`
    }

    function LY(YY, QY, bY, lY) {
      return null === QY.renderId ? mY(YY, QY.baselineVersion, bY, lY) : `${YY}/${function(YY,QY,bY,lY){return`shaderPacks/${YY}/${QY}/${bY}-${lY}.webp`}(QY.packId,QY.renderId,bY,lY)}`
    }

    function mY(YY, QY, bY, lY) {
      return `${YY}/${function(YY,QY,bY){return`shaderPacks/baseline/${YY}/${QY}-${bY}.webp`}(QY,bY,lY)}`
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);