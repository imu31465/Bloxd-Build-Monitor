export const id = 303;
export const ids = [303];
export const modules = {
  41998: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      reportShaderPackCouldntRun: () => hT,
      reportShaderPackFailedInGame: () => mT,
      reportShaderPackSession: () => WT
    });
    var dT = NT(714),
      yT = NT(869),
      rT = NT(1865),
      xT = NT(2279),
      YT = NT(1876),
      GT = NT(40218),
      oT = NT(1205),
      VT = NT(5364);

    function hT(TT) {
      (0, xT.reportClientError)("matchmake_failed", TT, dT.r[dT.r.SHADER_PACK])
    }

    function mT() {
      hT("shaderPack:failedToCompile"), VT.shaderPackPage.loadActivePreset().then((async TT => {
        if (null !== TT && void 0 !== TT && TT.presetCopy) {
          const {
            turnOffFailedPreset: wT
          } = await NT.e(174).then((() => NT(9064)));
          await wT(TT.presetCopy)
        }
      })).catch((TT => {
        console.error("Failed to turn off the shader pack preset", TT)
      }))
    }
    async function WT(TT, wT) {
      var NT;
      const dT = null === (NT = await VT.shaderPackPage.preload()) || void 0 === NT ? void 0 : NT.listing,
        xT = (0, GT.d)();
      dT && null !== xT && await YT.e.reportShaderPackSession(TT, {
        packId: dT.packId,
        sourceHash: dT.sourceHash,
        game: (0, rT.e)(wT, yT.D, "other"),
        playSessionId: xT,
        visitSessionId: (0, oT.getVisitSessionId)()
      })
    }
  },
  40218: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      g: () => VT,
      k: () => WT,
      l: () => hT
    });
    var dT = NT(433),
      yT = NT(1111),
      rT = NT(1211),
      xT = NT(46);
    const YT = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      GT = "playSessionGameNameWithVariation",
      oT = "wasMatchmakePlayer";

    function VT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
      (0, rT.j)(TT, YT)
    }

    function hT() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).setItem(oT, !0)
    }

    function mT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
      return (0, rT.d)(TT, YT)
    }

    function WT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT.k;
      const NT = (0, rT.d)(wT, YT),
        VT = function(TT) {
          const wT = TT.getItem(GT);
          return "string" !== typeof wT ? null : wT
        }(wT),
        hT = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).getItem(oT)
        }(wT);
      let mT;
      return mT = null !== NT && null !== VT && (0, rT.f)(wT, YT) && function(TT, wT, NT) {
          const yT = (0, dT._b)(TT),
            rT = (0, dT._b)(wT),
            xT = (0, dT.Ub)(TT),
            YT = (0, dT.Ub)(wT);
          return !(yT !== rT || !NT) || yT === rT && xT === YT
        }(VT, TT, hT) ? NT : (0, yT.e)(), (0, rT.k)(wT, YT, mT), wT.setItem(GT, TT),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).removeItem(oT)
        }(wT), mT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);