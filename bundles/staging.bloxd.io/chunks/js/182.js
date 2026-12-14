export const id = 182;
export const ids = [182];
export const modules = {
  42828: (pp, op, gp) => {
    gp.d(op, {
      e: () => bp,
      installListedShaderPack: () => lp
    });
    var Zp = gp(9230),
      Tp = gp(5610),
      zp = gp(1531),
      Op = gp(9287),
      Dp = gp(5607),
      ap = gp(5604),
      Bp = gp(9314),
      Ip = gp(9303);
    async function lp(pp) {
      const op = await (0, Op.loadPageShaderPackCompiler)();
      if (null === op) return {
        kind: "failed",
        reason: "compiler"
      };
      const gp = await bp(pp, op);
      return "failed" === gp.kind ? gp : await (0, Bp.saveShaderPack)(gp.stored, op) ? ((0, ap.g)(), gp) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function bp(pp, op) {
      const gp = await async function(pp) {
        let {
          packId: op,
          sourceHash: gp
        } = pp;
        try {
          const pp = await fetch(`${zp.clientSideServerUrls.s3Url}/${(0,Zp.M)(op,gp)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!pp.ok) return console.error(`Failed to download shader pack ${op} (${pp.status})`), null;
          const Tp = await pp.json();
          return "object" !== typeof Tp || null === Tp ? (console.error(`Shader pack ${op}'s source isn't an object`), null) : Tp
        } catch (Tp) {
          return console.error(`Failed to download shader pack ${op}`, Tp), null
        }
      }(pp);
      if (null === gp) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: Op,
        keepCircleShadows: ap
      } = gp;
      if (!(0, Dp.e)(Op)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const lp = (0, Tp.A)(gp.files);
      if ("string" === typeof lp) return console.error(`A listed shader pack breaks the pack rules: ${lp}`), {
        kind: "failed",
        reason: "invalid"
      };
      const bp = await (0, Ip.f)(op, lp);
      if (!1 === (null === bp || void 0 === bp ? void 0 : bp.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const jp = {
        manifest: (0, Zp.m)(pp, {
          apiVersion: Op,
          keepCircleShadows: ap
        }),
        files: lp
      };
      return {
        kind: "loaded",
        stored: (0, Bp.toStoredShaderPack)(jp, bp, {
          packId: pp.packId,
          sourceHash: pp.sourceHash
        })
      }
    }
  },
  9303: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      e: () => jp,
      f: () => lp
    });
    var Zp = gp(5583),
      Tp = gp(9309),
      zp = gp(9314),
      Op = gp(5635),
      Dp = gp(834);
    const ap = 100,
      Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
        Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
      return Zp ? {
        forWarnings: Zp,
        errors: gp,
        warnings: []
      } : {
        forWarnings: Zp,
        errors: pp.errors,
        warnings: gp
      }
    }

    function lp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
      return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
    }
    async function bp(pp, op, gp, Tp) {
      if (op.errors.length > 0) return qp(pp, op.errors, op);
      const zp = await
      function(pp) {
        return (0, Dp.c)(pp, "validate the shader pack")
      }(Tp);
      if (!zp) return null;
      if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
      const Op = await async function(pp) {
        try {
          return await pp.requestDevice()
        } catch (op) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", op), null
        }
      }(zp);
      if (!Op) return null;
      let ap = !1;
      Op.lost.then((() => {
        ap = !0
      }));
      try {
        const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
          op.pushErrorScope("validation");
          const Zp = op.createShaderModule({
              code: gp.code
            }),
            Tp = op.popErrorScope(),
            {
              messages: zp
            } = await Zp.getCompilationInfo(),
            Op = zp.filter((pp => "error" === pp.type)).map((op => pp.mapValidationMessage(gp, op))),
            Dp = await Tp;
          Dp && 0 === Op.length && Op.push({
            file: null,
            line: 0,
            message: Dp.message,
            variants: [gp.key]
          });
          return Op
        }(pp, Op, op))));
        return ap ? null : qp(pp, pp.wW(gp.flat()), op)
      } catch (Bp) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Bp), null
      } finally {
        Op.destroy()
      }
    }
    async function jp(pp, op) {
      var gp, Zp;
      let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
      if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
      const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
      if (!Bp) return pp;
      const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
        lp = {
          ...pp,
          validation: Ip ? Bp : {
            ...Bp,
            fromRecheck: !0
          }
        };
      return await (0, zp.replaceShaderPack)(pp, lp, op) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), lp
    }

    function qp(pp, op, gp) {
      return {
        headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
        ok: 0 === op.length,
        errors: op.slice(0, ap),
        moreErrors: Math.max(0, op.length - ap),
        offInStrict: gp.offInStrict,
        warnings: gp.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);