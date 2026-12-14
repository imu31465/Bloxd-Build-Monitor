export const id = 310;
export const ids = [310];
export const modules = {
  43042: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      reportShaderPackCouldntRun: () => lp,
      reportShaderPackFailedInGame: () => bp,
      reportShaderPackSession: () => jp
    });
    var Zp = gp(762),
      Tp = gp(923),
      zp = gp(1998),
      Op = gp(2397),
      Dp = gp(2011),
      ap = gp(41241),
      Bp = gp(1265),
      Ip = gp(5574);

    function lp(pp) {
      (0, Op.reportClientError)("matchmake_failed", pp, Zp.o[Zp.o.SHADER_PACK])
    }

    function bp() {
      lp("shaderPack:failedToCompile"), Ip.shaderPackPage.loadActivePreset().then((async pp => {
        if (null !== pp && void 0 !== pp && pp.presetCopy) {
          const {
            turnOffFailedPreset: op
          } = await gp.e(175).then((() => gp(9309)));
          await op(pp.presetCopy)
        }
      })).catch((pp => {
        console.error("Failed to turn off the shader pack preset", pp)
      }))
    }
    async function jp(pp, op) {
      var gp;
      const Zp = null === (gp = await Ip.shaderPackPage.preload()) || void 0 === gp ? void 0 : gp.listing,
        Op = (0, ap.b)();
      Zp && null !== Op && await Dp.d.reportShaderPackSession(pp, {
        packId: Zp.packId,
        sourceHash: Zp.sourceHash,
        game: (0, zp.f)(op, Tp.F, "other"),
        playSessionId: Op,
        visitSessionId: (0, Bp.getVisitSessionId)()
      })
    }
  },
  41241: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      e: () => Ip,
      f: () => jp,
      h: () => lp
    });
    var Zp = gp(441),
      Tp = gp(1184),
      zp = gp(1274),
      Op = gp(33);
    const Dp = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ap = "playSessionGameNameWithVariation",
      Bp = "wasMatchmakePlayer";

    function Ip() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
      (0, zp.h)(pp, Dp)
    }

    function lp() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).setItem(Bp, !0)
    }

    function bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
      return (0, zp.b)(pp, Dp)
    }

    function jp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op.n;
      const gp = (0, zp.b)(op, Dp),
        Ip = function(pp) {
          const op = pp.getItem(ap);
          return "string" !== typeof op ? null : op
        }(op),
        lp = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).getItem(Bp)
        }(op);
      let bp;
      return bp = null !== gp && null !== Ip && (0, zp.e)(op, Dp) && function(pp, op, gp) {
          const Tp = (0, Zp.Ob)(pp),
            zp = (0, Zp.Ob)(op),
            Op = (0, Zp.Lb)(pp),
            Dp = (0, Zp.Lb)(op);
          return !(Tp !== zp || !gp) || Tp === zp && Op === Dp
        }(Ip, pp, lp) ? gp : (0, Tp.g)(), (0, zp.l)(op, Dp, bp), op.setItem(ap, pp),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).removeItem(Bp)
        }(op), bp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);