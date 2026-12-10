export const id = 294;
export const ids = [294];
export const modules = {
  43274: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      reportShaderPackCouldntRun: () => Us,
      reportShaderPackFailedInGame: () => Ps,
      reportShaderPackSession: () => xs
    });
    var us = Gs(676),
      ns = Gs(824),
      cs = Gs(1789),
      Es = Gs(2132),
      Ks = Gs(1798),
      bs = Gs(40365),
      os = Gs(1005),
      Zs = Gs(5141);

    function Us(ss) {
      (0, Es.reportClientError)("matchmake_failed", ss, us.p[us.p.SHADER_PACK])
    }

    function Ps() {
      Us("shaderPack:failedToCompile"), Zs.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: ws
          } = await Gs.e(162).then((() => Gs(8917)));
          await ws(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function xs(ss, ws) {
      var Gs;
      const us = null === (Gs = await Zs.shaderPackPage.preload()) || void 0 === Gs ? void 0 : Gs.listing,
        Es = (0, bs.b)();
      us && null !== Es && await Ks.e.reportShaderPackSession(ss, {
        packId: us.packId,
        sourceHash: us.sourceHash,
        game: (0, cs.i)(ws, ns.y, "other"),
        playSessionId: Es,
        visitSessionId: (0, os.getVisitSessionId)()
      })
    }
  },
  40365: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ps,
      d: () => Zs,
      h: () => xs,
      j: () => Us
    });
    var us = Gs(418),
      ns = Gs(997),
      cs = Gs(1009),
      Es = Gs(41);
    const Ks = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bs = "playSessionGameNameWithVariation",
      os = "wasMatchmakePlayer";

    function Zs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      (0, cs.k)(ss, Ks)
    }

    function Us() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).setItem(os, !0)
    }

    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h;
      return (0, cs.e)(ss, Ks)
    }

    function xs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.h;
      const Gs = (0, cs.e)(ws, Ks),
        Zs = function(ss) {
          const ws = ss.getItem(bs);
          return "string" !== typeof ws ? null : ws
        }(ws),
        Us = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).getItem(os)
        }(ws);
      let Ps;
      return Ps = null !== Gs && null !== Zs && (0, cs.g)(ws, Ks) && function(ss, ws, Gs) {
          const ns = (0, us.ac)(ss),
            cs = (0, us.ac)(ws),
            Es = (0, us.Wb)(ss),
            Ks = (0, us.Wb)(ws);
          return !(ns !== cs || !Gs) || ns === cs && Es === Ks
        }(Zs, ss, Us) ? Gs : (0, ns.e)(), (0, cs.l)(ws, Ks, Ps), ws.setItem(bs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es.h).removeItem(os)
        }(ws), Ps
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);