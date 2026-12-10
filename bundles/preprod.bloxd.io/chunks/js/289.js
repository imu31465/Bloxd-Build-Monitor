export const id = 289;
export const ids = [289];
export const modules = {
  42062: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      reportShaderPackCouldntRun: () => nr,
      reportShaderPackFailedInGame: () => Sr,
      reportShaderPackSession: () => Er
    });
    var mr = or(684),
      xr = or(852),
      Vr = or(1780),
      Zr = or(2136),
      dr = or(1793),
      Rr = or(40251),
      gr = or(1135),
      Xr = or(5189);

    function nr(rr) {
      (0, Zr.reportClientError)("matchmake_failed", rr, mr.m[mr.m.SHADER_PACK])
    }

    function Sr() {
      nr("shaderPack:failedToCompile"), Xr.shaderPackPage.loadActive().then((async rr => {
        if (null !== rr && void 0 !== rr && rr.presetCopy) {
          const {
            turnOffFailedPreset: Wr
          } = await or.e(170).then((() => or(8864)));
          await Wr(rr.presetCopy)
        }
      })).catch((rr => {
        console.error("Failed to turn off the shader pack preset", rr)
      }))
    }
    async function Er(rr, Wr) {
      var or;
      const mr = null === (or = await Xr.shaderPackPage.preload()) || void 0 === or ? void 0 : or.listing,
        Zr = (0, Rr.e)();
      mr && null !== Zr && await dr.e.reportShaderPackSession(rr, {
        packId: mr.packId,
        sourceHash: mr.sourceHash,
        game: (0, Vr.c)(Wr, xr.v, "other"),
        playSessionId: Zr,
        visitSessionId: (0, gr.getVisitSessionId)()
      })
    }
  },
  40251: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      h: () => Xr,
      j: () => Er,
      l: () => nr
    });
    var mr = or(423),
      xr = or(1076),
      Vr = or(1139),
      Zr = or(37);
    const dr = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Rr = "playSessionGameNameWithVariation",
      gr = "wasMatchmakePlayer";

    function Xr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
      (0, Vr.h)(rr, dr)
    }

    function nr() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).setItem(gr, !0)
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
      return (0, Vr.b)(rr, dr)
    }

    function Er(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.j;
      const or = (0, Vr.b)(Wr, dr),
        Xr = function(rr) {
          const Wr = rr.getItem(Rr);
          return "string" !== typeof Wr ? null : Wr
        }(Wr),
        nr = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).getItem(gr)
        }(Wr);
      let Sr;
      return Sr = null !== or && null !== Xr && (0, Vr.e)(Wr, dr) && function(rr, Wr, or) {
          const xr = (0, mr.Zb)(rr),
            Vr = (0, mr.Zb)(Wr),
            Zr = (0, mr.Ub)(rr),
            dr = (0, mr.Ub)(Wr);
          return !(xr !== Vr || !or) || xr === Vr && Zr === dr
        }(Xr, rr, nr) ? or : (0, xr.h)(), (0, Vr.l)(Wr, dr, Sr), Wr.setItem(Rr, rr),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).removeItem(gr)
        }(Wr), Sr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);