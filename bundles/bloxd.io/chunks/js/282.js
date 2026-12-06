export const id = 282;
export const ids = [282];
export const modules = {
  42410: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      reportShaderPackCouldntRun: () => xs,
      reportShaderPackFailedInGame: () => Ds,
      reportShaderPackSession: () => qs
    });
    var ks = ts(692),
      os = ts(818),
      Es = ts(1813),
      Ps = ts(2126),
      Os = ts(1824),
      zs = ts(39560),
      hs = ts(1016),
      ps = ts(4537);

    function xs(ss) {
      (0, Ps.reportClientError)("matchmake_failed", ss, ks.j[ks.j.SHADER_PACK])
    }

    function Ds() {
      xs("shaderPack:failedToCompile"), ps.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: Cs
          } = await ts.e(157).then((() => ts(8587)));
          await Cs(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function qs(ss, Cs) {
      var ts;
      const ks = null === (ts = await ps.shaderPackPage.preload()) || void 0 === ts ? void 0 : ts.listing,
        Ps = (0, zs.e)();
      ks && null !== Ps && await Os.e.reportShaderPackSession(ss, {
        packId: ks.packId,
        sourceHash: ks.sourceHash,
        game: (0, Es.c)(Cs, os.D, "other"),
        playSessionId: Ps,
        visitSessionId: (0, hs.getVisitSessionId)()
      })
    }
  },
  39560: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      g: () => ps,
      i: () => qs,
      k: () => xs
    });
    var ks = ts(404),
      os = ts(1007),
      Es = ts(1020),
      Ps = ts(21);
    const Os = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      zs = "playSessionGameNameWithVariation",
      hs = "wasMatchmakePlayer";

    function ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      (0, Es.j)(ss, Os)
    }

    function xs() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).setItem(hs, !0)
    }

    function Ds() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m;
      return (0, Es.e)(ss, Os)
    }

    function qs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.m;
      const ts = (0, Es.e)(Cs, Os),
        ps = function(ss) {
          const Cs = ss.getItem(zs);
          return "string" !== typeof Cs ? null : Cs
        }(Cs),
        xs = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).getItem(hs)
        }(Cs);
      let Ds;
      return Ds = null !== ts && null !== ps && (0, Es.i)(Cs, Os) && function(ss, Cs, ts) {
          const os = (0, ks.mc)(ss),
            Es = (0, ks.mc)(Cs),
            Ps = (0, ks.ic)(ss),
            Os = (0, ks.ic)(Cs);
          return !(os !== Es || !ts) || os === Es && Ps === Os
        }(ps, ss, xs) ? ts : (0, os.i)(), (0, Es.n)(Cs, Os, Ds), Cs.setItem(zs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ps.m).removeItem(hs)
        }(Cs), Ds
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);