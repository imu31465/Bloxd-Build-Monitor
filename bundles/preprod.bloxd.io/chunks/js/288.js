export const id = 288;
export const ids = [288];
export const modules = {
  43299: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      reportShaderPackCouldntRun: () => gP,
      reportShaderPackFailedInGame: () => jP,
      reportShaderPackSession: () => vP
    });
    var AP = RP(756),
      fP = RP(886),
      sP = RP(1830),
      SP = RP(2216),
      GP = RP(1843),
      lP = RP(40175),
      wP = RP(1070),
      IP = RP(4989);

    function gP(PP) {
      (0, SP.reportClientError)("matchmake_failed", PP, AP.p[AP.p.SHADER_PACK])
    }

    function jP() {
      gP("shaderPack:failedToCompile"), IP.shaderPackPage.loadActive().then((async PP => {
        if (null !== PP && void 0 !== PP && PP.presetCopy) {
          const {
            turnOffFailedPreset: JP
          } = await RP.e(163).then((() => RP(8749)));
          await JP(PP.presetCopy)
        }
      })).catch((PP => {
        console.error("Failed to turn off the shader pack preset", PP)
      }))
    }
    async function vP(PP, JP) {
      var RP;
      const AP = null === (RP = await IP.shaderPackPage.preload()) || void 0 === RP ? void 0 : RP.listing,
        SP = (0, lP.e)();
      AP && null !== SP && await GP.e.reportShaderPackSession(PP, {
        packId: AP.packId,
        sourceHash: AP.sourceHash,
        game: (0, sP.g)(JP, fP.v, "other"),
        playSessionId: SP,
        visitSessionId: (0, wP.getVisitSessionId)()
      })
    }
  },
  40175: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      i: () => IP,
      m: () => vP,
      o: () => gP
    });
    var AP = RP(457),
      fP = RP(1066),
      sP = RP(1075),
      SP = RP(36);
    const GP = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      lP = "playSessionGameNameWithVariation",
      wP = "wasMatchmakePlayer";

    function IP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      (0, sP.h)(PP, GP)
    }

    function gP() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).setItem(wP, !0)
    }

    function jP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j;
      return (0, sP.e)(PP, GP)
    }

    function vP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.j;
      const RP = (0, sP.e)(JP, GP),
        IP = function(PP) {
          const JP = PP.getItem(lP);
          return "string" !== typeof JP ? null : JP
        }(JP),
        gP = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).getItem(wP)
        }(JP);
      let jP;
      return jP = null !== RP && null !== IP && (0, sP.f)(JP, GP) && function(PP, JP, RP) {
          const fP = (0, AP.ec)(PP),
            sP = (0, AP.ec)(JP),
            SP = (0, AP.ac)(PP),
            GP = (0, AP.ac)(JP);
          return !(fP !== sP || !RP) || fP === sP && SP === GP
        }(IP, PP, gP) ? RP : (0, fP.d)(), (0, sP.k)(JP, GP, jP), JP.setItem(lP, PP),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).removeItem(wP)
        }(JP), jP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);