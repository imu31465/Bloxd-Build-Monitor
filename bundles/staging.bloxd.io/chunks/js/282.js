export const id = 282;
export const ids = [282];
export const modules = {
  42345: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      reportShaderPackCouldntRun: () => Xs,
      reportShaderPackFailedInGame: () => ds,
      reportShaderPackSession: () => os
    });
    var Ps = qs(753),
      as = qs(891),
      Ys = qs(1821),
      bs = qs(2168),
      gs = qs(1831),
      vs = qs(39448),
      Fs = qs(1072),
      zs = qs(4441);

    function Xs(ss) {
      (0, bs.reportClientError)("matchmake_failed", ss, Ps.h[Ps.h.SHADER_PACK])
    }

    function ds() {
      Xs("shaderPack:failedToCompile"), zs.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: Ms
          } = await qs.e(157).then((() => qs(8360)));
          await Ms(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function os(ss, Ms) {
      var qs;
      const Ps = null === (qs = await zs.shaderPackPage.preload()) || void 0 === qs ? void 0 : qs.listing,
        bs = (0, vs.b)();
      Ps && null !== bs && await gs.e.reportShaderPackSession(ss, {
        packId: Ps.packId,
        sourceHash: Ps.sourceHash,
        game: (0, Ys.g)(Ms, as.p, "other"),
        playSessionId: bs,
        visitSessionId: (0, Fs.getVisitSessionId)()
      })
    }
  },
  39448: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      e: () => zs,
      h: () => os,
      l: () => Xs
    });
    var Ps = qs(450),
      as = qs(1065),
      Ys = qs(1075),
      bs = qs(36);
    const gs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      vs = "playSessionGameNameWithVariation",
      Fs = "wasMatchmakePlayer";

    function zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      (0, Ys.j)(ss, gs)
    }

    function Xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).setItem(Fs, !0)
    }

    function ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l;
      return (0, Ys.b)(ss, gs)
    }

    function os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs.l;
      const qs = (0, Ys.b)(Ms, gs),
        zs = function(ss) {
          const Ms = ss.getItem(vs);
          return "string" !== typeof Ms ? null : Ms
        }(Ms),
        Xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).getItem(Fs)
        }(Ms);
      let ds;
      return ds = null !== qs && null !== zs && (0, Ys.f)(Ms, gs) && function(ss, Ms, qs) {
          const as = (0, Ps.mc)(ss),
            Ys = (0, Ps.mc)(Ms),
            bs = (0, Ps.hc)(ss),
            gs = (0, Ps.hc)(Ms);
          return !(as !== Ys || !qs) || as === Ys && bs === gs
        }(zs, ss, Xs) ? qs : (0, as.f)(), (0, Ys.n)(Ms, gs, ds), Ms.setItem(vs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bs.l).removeItem(Fs)
        }(Ms), ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);