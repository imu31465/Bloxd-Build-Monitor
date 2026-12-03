export const id = 283;
export const ids = [283];
export const modules = {
  42590: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      reportShaderPackCouldntRun: () => oU,
      reportShaderPackFailedInGame: () => WU,
      reportShaderPackSession: () => KU
    });
    var tU = FU(177),
      aU = FU(209),
      gU = FU(1841),
      pU = FU(2204),
      nU = FU(1849),
      NU = FU(39794),
      dU = FU(763),
      AU = FU(4578);

    function oU(UU) {
      (0, pU.reportClientError)("matchmake_failed", UU, tU.i[tU.i.SHADER_PACK])
    }

    function WU() {
      oU("shaderPack:failedToCompile"), AU.shaderPackPage.loadActive().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: uU
          } = await FU.e(157).then((() => FU(8318)));
          await uU(UU.presetCopy)
        }
      })).catch((UU => {
        console.error("Failed to turn off the shader pack preset", UU)
      }))
    }
    async function KU(UU, uU) {
      var FU;
      const tU = null === (FU = await AU.shaderPackPage.preload()) || void 0 === FU ? void 0 : FU.listing,
        pU = (0, NU.c)();
      tU && null !== pU && await nU.e.reportShaderPackSession(UU, {
        packId: tU.packId,
        sourceHash: tU.sourceHash,
        game: (0, gU.d)(uU, aU.B, "other"),
        playSessionId: pU,
        visitSessionId: (0, dU.getVisitSessionId)()
      })
    }
  },
  39794: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      g: () => AU,
      k: () => KU,
      o: () => oU
    });
    var tU = FU(384),
      aU = FU(761),
      gU = FU(768),
      pU = FU(34);
    const nU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      NU = "playSessionGameNameWithVariation",
      dU = "wasMatchmakePlayer";

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      (0, gU.g)(UU, nU)
    }

    function oU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
    }

    function WU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
      return (0, gU.d)(UU, nU)
    }

    function KU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
      const FU = (0, gU.d)(uU, nU),
        AU = function(UU) {
          const uU = UU.getItem(NU);
          return "string" !== typeof uU ? null : uU
        }(uU),
        oU = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
        }(uU);
      let WU;
      return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
          const aU = (0, tU.Yb)(UU),
            gU = (0, tU.Yb)(uU),
            pU = (0, tU.Ub)(UU),
            nU = (0, tU.Ub)(uU);
          return !(aU !== gU || !FU) || aU === gU && pU === nU
        }(AU, UU, oU) ? FU : (0, aU.h)(), (0, gU.k)(uU, nU, WU), uU.setItem(NU, UU),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).removeItem(dU)
        }(uU), WU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);