export const id = 181;
export const ids = [181];
export const modules = {
  37706: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      compilePagePack: () => Ip,
      prefetchCompiler: () => ap,
      reconcileHint: () => Bp
    });
    var Zp = gp(9287),
      Tp = gp(9314),
      zp = gp(5635),
      Op = gp(9303),
      Dp = gp(9309);

    function ap() {
      (0, Zp.loadPageShaderPackCompiler)()
    }
    async function Bp() {
      const pp = await (0, Zp.loadPageShaderPackCompiler)();
      await (pp ? (0, Tp.reconcileStoredShaderPackHint)(pp) : (0, Tp.forgetShaderPackActiveHint)())
    }
    async function Ip(pp) {
      var op;
      const gp = await (0, Zp.loadPageShaderPackCompiler)();
      if (!gp) return {
        status: "none"
      };
      const ap = await (0, Dp.withCurrentPreset)(pp, gp);
      let Bp = null;
      const Ip = () => Bp ??= gp.FW((0, Tp.storedShaderPackFiles)(ap), (0, zp.shaderPackTextures)()),
        lp = await (0, Op.e)(ap, gp, Ip),
        bp = (0, Tp.storedPackOutcome)(lp, gp);
      if ("none" === bp.kind || void 0 !== (null === (op = pp.validation) || void 0 === op ? void 0 : op.failedInGame)) return {
        status: "none"
      };
      const jp = Ip();
      if ("blocked" === bp.kind) return {
        status: "blocked",
        messageKey: bp.messageKey,
        variants: 0 === jp.errors.length ? jp.variants : null
      };
      if (jp.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", jp.errors), {
        status: "none"
      };
      const {
        name: qp,
        keepCircleShadows: Cp
      } = lp.manifest, ip = (0, Dp.shippedPresetOf)(lp);
      return {
        status: "active",
        pack: {
          name: qp,
          variants: jp.variants,
          keepCircleShadows: !0 === Cp,
          ...ip && {
            preset: ip,
            presetCopy: lp
          }
        }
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