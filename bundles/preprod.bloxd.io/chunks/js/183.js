export const id = 183;
export const ids = [183];
export const modules = {
  9314: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      forgetOwnShaderPack: () => vp,
      forgetShaderPackActiveHint: () => mp,
      isOtherApiVersion: () => kp,
      isShaderPackActive: () => Jp,
      loadOwnShaderPack: () => Vp,
      pageShaderPackValidationVersion: () => Mp,
      reconcileStoredShaderPackHint: () => Xp,
      removeShaderPack: () => yp,
      removeShaderPackIf: () => sp,
      replaceShaderPack: () => Rp,
      restoreOwnShaderPack: () => dp,
      saveShaderPack: () => Up,
      saveShaderPackIfNone: () => Sp,
      shaderPackNeedsCheck: () => np,
      storedPackOutcome: () => Lp,
      storedShaderPackFiles: () => qp,
      switchShaderPack: () => rp,
      toStoredShaderPack: () => jp
    });
    var Zp = gp(5610),
      Tp = gp(5607),
      zp = gp(33),
      Op = gp(5583),
      Dp = gp(1150),
      ap = gp(5626),
      Bp = gp(5617),
      Ip = gp(5635);
    const lp = "shaderPackOwn";
    let bp = null;

    function jp(pp, op, gp) {
      return {
        manifest: pp.manifest,
        files: (0, Zp.C)(pp.files),
        validation: op,
        ...gp && {
          listing: gp
        }
      }
    }

    function qp(pp) {
      return Object.keys(pp.files).map((op => ({
        path: op,
        source: pp.files[op]
      })))
    }
    let Cp = Promise.resolve();

    function ip(pp) {
      const op = Cp.then(pp);
      return Cp = op.catch((() => {})), op
    }

    function Up(pp, op) {
      return ip((async () => {
        const gp = await Fp(pp, op);
        return gp && void 0 === pp.preset && await zp.h.removeItem(lp), gp
      }))
    }

    function rp(pp, op) {
      return ip((async () => {
        const gp = await (0, Bp.c)(!0);
        return !(null !== gp && void 0 === gp.preset && !await zp.h.setItem(lp, gp)) && (null === pp ? (await Ap(), !0) : Fp(pp, op))
      }))
    }

    function dp(pp) {
      return ip((async () => {
        var op;
        const gp = null !== (op = await zp.h.getItem(lp)) && void 0 !== op ? op : null;
        return null !== gp && await Fp(gp, pp) ? (await zp.h.removeItem(lp), gp) : null
      }))
    }
    async function Vp() {
      var pp;
      return null !== (pp = await zp.h.getItem(lp)) && void 0 !== pp ? pp : null
    }

    function vp() {
      return ip((async () => {
        await zp.h.removeItem(lp)
      }))
    }

    function Sp(pp, op) {
      return ip((async () => null === await (0, Bp.c)(!0) && Fp(pp, op)))
    }

    function Rp(pp, op, gp) {
      return ip((async () => JSON.stringify(await (0, Bp.c)()) === JSON.stringify(pp) && (null === op ? (await Ap(), !0) : Fp(op, gp))))
    }
    async function Fp(pp, op) {
      const gp = await zp.h.setItem(Bp.b, pp);
      return gp && Wp(pp, op), gp
    }
    async function Ap() {
      await zp.h.removeItem(Bp.b), (0, Dp.f)(null)
    }

    function yp() {
      return ip(Ap)
    }

    function sp(pp) {
      return ip((async () => {
        const op = await (0, Bp.c)(!0);
        return !(null === op || !pp(op)) && (await Ap(), !0)
      }))
    }

    function Jp(pp, op) {
      return "active" === Lp(pp, op).kind
    }

    function Lp(pp, op) {
      var gp;
      if (null === pp) return {
        kind: "none",
        reason: "nothingStored"
      };
      if ((0, Op.c)(pp)) return {
        kind: "active"
      };
      if (kp(pp)) return {
        kind: "none",
        reason: "otherApiVersion"
      };
      if (!1 === (null === (gp = pp.validation) || void 0 === gp ? void 0 : gp.ok) && (pp.validation.failedInGame || !pp.validation.fromRecheck)) return {
        kind: "none",
        reason: "failedWhenLoaded"
      };
      if (null === op) return {
        kind: "none",
        reason: "noCompiler"
      };
      const Zp = np(pp, op);
      return !Zp && pp.validation.ok ? {
        kind: "active"
      } : void 0 !== pp.preset ? {
        kind: "none",
        reason: "presetOff"
      } : {
        kind: "blocked",
        messageKey: Zp ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
      }
    }

    function kp(pp) {
      return !(0, Tp.e)(pp.manifest.apiVersion)
    }

    function Mp(pp) {
      return bp ??= pp.eW((0, Ip.shaderPackTextures)()), bp
    }

    function np(pp, op) {
      var gp;
      return (null === (gp = pp.validation) || void 0 === gp ? void 0 : gp.headerVersion) !== Mp(op)
    }

    function Xp(pp) {
      return ip((async () => {
        const op = await (0, Bp.c)(!0);
        (null !== pp || null !== op && null !== (0, Op.g)(op)) && Wp(op, pp)
      }))
    }

    function mp() {
      return ip((async () => {
        (0, Dp.f)(null)
      }))
    }

    function Wp(pp, op) {
      null !== pp && Jp(pp, op) && !(0, ap.shaderPackPresetTestStopsForcing)(pp) ? (0, Dp.f)(null !== (0, Op.g)(pp) ? "builtIn" : "active") : (0, Dp.f)(null)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);