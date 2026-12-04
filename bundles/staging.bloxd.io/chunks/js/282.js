export const id = 282;
export const ids = [282];
export const modules = {
  42257: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      reportShaderPackCouldntRun: () => GF,
      reportShaderPackFailedInGame: () => kF,
      reportShaderPackSession: () => QF
    });
    var KF = IF(727),
      sF = IF(867),
      AF = IF(1749),
      uF = IF(2065),
      iF = IF(1756),
      bF = IF(39494),
      oF = IF(1048),
      rF = IF(4430);

    function GF(FF) {
      (0, uF.reportClientError)("matchmake_failed", FF, KF.j[KF.j.SHADER_PACK])
    }

    function kF() {
      GF("shaderPack:failedToCompile"), rF.shaderPackPage.loadActive().then((async FF => {
        if (null !== FF && void 0 !== FF && FF.presetCopy) {
          const {
            turnOffFailedPreset: cF
          } = await IF.e(157).then((() => IF(8456)));
          await cF(FF.presetCopy)
        }
      })).catch((FF => {
        console.error("Failed to turn off the shader pack preset", FF)
      }))
    }
    async function QF(FF, cF) {
      var IF;
      const KF = null === (IF = await rF.shaderPackPage.preload()) || void 0 === IF ? void 0 : IF.listing,
        uF = (0, bF.c)();
      KF && null !== uF && await iF.d.reportShaderPackSession(FF, {
        packId: KF.packId,
        sourceHash: KF.sourceHash,
        game: (0, AF.d)(cF, sF.v, "other"),
        playSessionId: uF,
        visitSessionId: (0, oF.getVisitSessionId)()
      })
    }
  },
  39494: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => kF,
      f: () => rF,
      j: () => QF,
      k: () => GF
    });
    var KF = IF(450),
      sF = IF(1046),
      AF = IF(1056),
      uF = IF(49);
    const iF = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      bF = "playSessionGameNameWithVariation",
      oF = "wasMatchmakePlayer";

    function rF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      (0, AF.e)(FF, iF)
    }

    function GF() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).setItem(oF, !0)
    }

    function kF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i;
      return (0, AF.c)(FF, iF)
    }

    function QF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF.i;
      const IF = (0, AF.c)(cF, iF),
        rF = function(FF) {
          const cF = FF.getItem(bF);
          return "string" !== typeof cF ? null : cF
        }(cF),
        GF = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).getItem(oF)
        }(cF);
      let kF;
      return kF = null !== IF && null !== rF && (0, AF.d)(cF, iF) && function(FF, cF, IF) {
          const sF = (0, KF.hc)(FF),
            AF = (0, KF.hc)(cF),
            uF = (0, KF.bc)(FF),
            iF = (0, KF.bc)(cF);
          return !(sF !== AF || !IF) || sF === AF && uF === iF
        }(rF, FF, GF) ? IF : (0, sF.e)(), (0, AF.i)(cF, iF, kF), cF.setItem(bF, FF),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF.i).removeItem(oF)
        }(cF), kF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);