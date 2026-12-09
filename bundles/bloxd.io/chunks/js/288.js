export const id = 288;
export const ids = [288];
export const modules = {
  43241: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      reportShaderPackCouldntRun: () => Ke,
      reportShaderPackFailedInGame: () => ie,
      reportShaderPackSession: () => Ae
    });
    var le = je(713),
      Me = je(856),
      ae = je(1832),
      Re = je(2174),
      ne = je(1837),
      Ye = je(40175),
      re = je(1039),
      oe = je(4973);

    function Ke(ee) {
      (0, Re.reportClientError)("matchmake_failed", ee, le.p[le.p.SHADER_PACK])
    }

    function ie() {
      Ke("shaderPack:failedToCompile"), oe.shaderPackPage.loadActive().then((async ee => {
        if (null !== ee && void 0 !== ee && ee.presetCopy) {
          const {
            turnOffFailedPreset: Qe
          } = await je.e(163).then((() => je(8691)));
          await Qe(ee.presetCopy)
        }
      })).catch((ee => {
        console.error("Failed to turn off the shader pack preset", ee)
      }))
    }
    async function Ae(ee, Qe) {
      var je;
      const le = null === (je = await oe.shaderPackPage.preload()) || void 0 === je ? void 0 : je.listing,
        Re = (0, Ye.b)();
      le && null !== Re && await ne.b.reportShaderPackSession(ee, {
        packId: le.packId,
        sourceHash: le.sourceHash,
        game: (0, ae.e)(Qe, Me.s, "other"),
        playSessionId: Re,
        visitSessionId: (0, re.getVisitSessionId)()
      })
    }
  },
  40175: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie,
      c: () => oe,
      g: () => Ae,
      h: () => Ke
    });
    var le = je(450),
      Me = je(1033),
      ae = je(1045),
      Re = je(42);
    const ne = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Ye = "playSessionGameNameWithVariation",
      re = "wasMatchmakePlayer";

    function oe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      (0, ae.i)(ee, ne)
    }

    function Ke() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).setItem(re, !0)
    }

    function ie() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k;
      return (0, ae.b)(ee, ne)
    }

    function Ae(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re.k;
      const je = (0, ae.b)(Qe, ne),
        oe = function(ee) {
          const Qe = ee.getItem(Ye);
          return "string" !== typeof Qe ? null : Qe
        }(Qe),
        Ke = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).getItem(re)
        }(Qe);
      let ie;
      return ie = null !== je && null !== oe && (0, ae.e)(Qe, ne) && function(ee, Qe, je) {
          const Me = (0, le.dc)(ee),
            ae = (0, le.dc)(Qe),
            Re = (0, le.Zb)(ee),
            ne = (0, le.Zb)(Qe);
          return !(Me !== ae || !je) || Me === ae && Re === ne
        }(oe, ee, Ke) ? je : (0, Me.g)(), (0, ae.k)(Qe, ne, ie), Qe.setItem(Ye, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Re.k).removeItem(re)
        }(Qe), ie
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);