export const id = 172;
export const ids = [172];
export const modules = {
  37730: (pp, op, gp) => {
    gp.d(op, {
      startHarnessShaderPack: () => lp
    });
    var Zp = gp(9230),
      Tp = gp(5610),
      zp = gp(5600),
      Op = gp(9287),
      Dp = gp(5607),
      ap = gp(5574),
      Bp = gp(5635),
      Ip = gp(9303);
    async function lp(pp, op) {
      const {
        stored: gp,
        info: lp
      } = await async function(pp, op) {
        const gp = await async function(pp) {
          const op = await fetch(pp);
          if (!op.ok) throw new Error(`Couldn't fetch the shader pack at ${pp}: HTTP ${op.status}`);
          const gp = await op.json();
          if (!(0, Zp.i)(gp)) throw new Error(`The shader pack at ${pp} isn't a shader pack listing source`);
          return gp
        }(pp);
        if (!(0, Dp.e)(gp.apiVersion)) throw new Error(`The pack is for shader pack API version ${gp.apiVersion}; this build runs version ${Dp.b}`);
        const ap = {
            manifest: {
              apiVersion: gp.apiVersion,
              name: gp.name,
              author: gp.author,
              description: null,
              keepCircleShadows: !0 === gp.keepCircleShadows
            },
            files: gp.files,
            validation: null
          },
          lp = {
            url: pp,
            name: gp.name,
            features: [],
            errors: [],
            runsInMode: !1,
            programsInMode: []
          },
          bp = (0, Tp.A)(gp.files);
        if ("string" === typeof bp) return lp.errors = [{
          file: null,
          line: 0,
          message: bp
        }], {
          stored: ap,
          info: lp
        };
        const jp = await (0, Op.loadPageShaderPackCompiler)();
        if (!jp) throw new Error("The shader pack compiler couldn't load");
        const qp = await (0, Ip.f)(jp, bp);
        if (!qp) throw new Error("No WebGPU device could validate the shader pack");
        if (lp.errors = [...qp.errors], qp.ok) {
          const pp = jp.FW(bp, (0, Bp.shaderPackTextures)());
          lp.features = (0, Tp.w)(pp), lp.runsInMode = (0, zp.n)(pp.variants, op), lp.programsInMode = zp.c.filter((gp => (0, zp.n)(pp.variants.filter((pp => pp.key.program === gp)), op)))
        }
        return {
          stored: {
            ...ap,
            validation: qp
          },
          info: lp
        }
      }(pp, op), [bp] = lp.errors;
      if (bp) {
        const pp = null === bp.file ? "" : `${bp.file}:${bp.line}: `,
          op = lp.errors.length > 1 ? ` (${lp.errors.length-1} more)` : "";
        return {
          info: lp,
          problem: `The shader pack doesn't compile: ${pp}${bp.message}${op}`
        }
      }
      return lp.runsInMode ? ((0, ap.setHarnessUrlShaderPack)(gp, op), {
        info: lp,
        problem: null
      }) : {
        info: lp,
        problem: `The shader pack runs nothing in ${op} mode`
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
  },
  9230: (pp, op, gp) => {
    gp.d(op, {
      A: () => Dp,
      B: () => Op,
      F: () => Zp,
      I: () => bp,
      L: () => Ip,
      M: () => vp,
      Q: () => lp,
      T: () => Bp,
      b: () => Cp,
      d: () => Up,
      e: () => ip,
      i: () => jp,
      j: () => Vp,
      m: () => qp,
      q: () => Rp,
      r: () => ap,
      t: () => Tp,
      v: () => Sp,
      w: () => zp
    });
    const Zp = ["forest", "desert", "water", "night", "cave"];
    const Tp = {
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
      zp = ["popular", "updated", "newest"],
      Op = 3,
      Dp = 32,
      ap = 300;

    function Bp(pp, op) {
      return pp.slice(0, op).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Ip = 64,
      lp = 512,
      bp = 18e5;

    function jp(pp) {
      const op = pp,
        gp = null === op || void 0 === op ? void 0 : op.files;
      return "number" === typeof(null === op || void 0 === op ? void 0 : op.apiVersion) && "string" === typeof op.name && (null === op.author || "string" === typeof op.author) && (void 0 === op.keepCircleShadows || "boolean" === typeof op.keepCircleShadows) && "object" === typeof gp && null !== gp && Object.values(gp).every((pp => "string" === typeof pp))
    }

    function qp(pp, op) {
      return {
        apiVersion: op.apiVersion,
        name: pp.name,
        author: pp.ownerName,
        description: pp.description || null,
        keepCircleShadows: !0 === op.keepCircleShadows
      }
    }
    const Cp = "Bloxdhub",
      ip = "https://bloxdhub.com/shaders";

    function Up(pp) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
    }
    const rp = "Screenshot generation failed.",
      dp = "Its screenshots couldn't be generated:";

    function Vp(pp) {
      var op;
      return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
    }

    function vp(pp, op) {
      return `shaderPacks/${pp}/${op}.json`
    }

    function Sp(pp, op, gp, Zp) {
      return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
    }

    function Rp(pp, op, gp, Zp) {
      return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);