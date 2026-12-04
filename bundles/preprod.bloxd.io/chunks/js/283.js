export const id = 283;
export const ids = [283];
export const modules = {
  42548: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      reportShaderPackCouldntRun: () => Ns,
      reportShaderPackFailedInGame: () => Ks,
      reportShaderPackSession: () => ws
    });
    var fs = xs(724),
      Bs = xs(849),
      Gs = xs(1820),
      Ys = xs(2156),
      Xs = xs(1831),
      rs = xs(39642),
      Es = xs(1034),
      qs = xs(4495);

    function Ns(ss) {
      (0, Ys.reportClientError)("matchmake_failed", ss, fs.i[fs.i.SHADER_PACK])
    }

    function Ks() {
      Ns("shaderPack:failedToCompile"), qs.shaderPackPage.loadActive().then((async ss => {
        if (null !== ss && void 0 !== ss && ss.presetCopy) {
          const {
            turnOffFailedPreset: ds
          } = await xs.e(157).then((() => xs(8421)));
          await ds(ss.presetCopy)
        }
      })).catch((ss => {
        console.error("Failed to turn off the shader pack preset", ss)
      }))
    }
    async function ws(ss, ds) {
      var xs;
      const fs = null === (xs = await qs.shaderPackPage.preload()) || void 0 === xs ? void 0 : xs.listing,
        Ys = (0, rs.c)();
      fs && null !== Ys && await Xs.b.reportShaderPackSession(ss, {
        packId: fs.packId,
        sourceHash: fs.sourceHash,
        game: (0, Gs.f)(ds, Bs.C, "other"),
        playSessionId: Ys,
        visitSessionId: (0, Es.getVisitSessionId)()
      })
    }
  },
  39642: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      e: () => qs,
      f: () => ws,
      g: () => Ns
    });
    var fs = xs(456),
      Bs = xs(1026),
      Gs = xs(1037),
      Ys = xs(31);
    const Xs = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      rs = "playSessionGameNameWithVariation",
      Es = "wasMatchmakePlayer";

    function qs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      (0, Gs.k)(ss, Xs)
    }

    function Ns() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).setItem(Es, !0)
    }

    function Ks() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
      return (0, Gs.d)(ss, Xs)
    }

    function ws(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.m;
      const xs = (0, Gs.d)(ds, Xs),
        qs = function(ss) {
          const ds = ss.getItem(rs);
          return "string" !== typeof ds ? null : ds
        }(ds),
        Ns = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).getItem(Es)
        }(ds);
      let Ks;
      return Ks = null !== xs && null !== qs && (0, Gs.h)(ds, Xs) && function(ss, ds, xs) {
          const Bs = (0, fs.rc)(ss),
            Gs = (0, fs.rc)(ds),
            Ys = (0, fs.mc)(ss),
            Xs = (0, fs.mc)(ds);
          return !(Bs !== Gs || !xs) || Bs === Gs && Ys === Xs
        }(qs, ss, Ns) ? xs : (0, Bs.f)(), (0, Gs.m)(ds, Xs, Ks), ds.setItem(rs, ss),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).removeItem(Es)
        }(ds), Ks
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);