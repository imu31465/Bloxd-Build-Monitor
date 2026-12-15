export const id = 321;
export const ids = [321];
export const modules = {
  43968: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      reportShaderPackCouldntRun: () => jD,
      reportShaderPackFailedInGame: () => tD,
      reportShaderPackSession: () => eD
    });
    var kD = FD(708),
      sD = FD(861),
      UD = FD(1915),
      xD = FD(2522),
      dD = FD(1927),
      uD = FD(41849),
      pD = FD(1186),
      zD = FD(5551);

    function jD(DD) {
      (0, xD.reportClientError)("matchmake_failed", DD, kD.g[kD.g.SHADER_PACK])
    }

    function tD() {
      jD("shaderPack:failedToCompile"), zD.shaderPackPage.loadActivePreset().then((async DD => {
        if (null !== DD && void 0 !== DD && DD.presetCopy) {
          const {
            turnOffFailedPreset: JD
          } = await FD.e(181).then((() => FD(9509)));
          await JD(DD.presetCopy)
        }
      })).catch((DD => {
        console.error("Failed to turn off the shader pack preset", DD)
      }))
    }
    async function eD(DD, JD) {
      var FD;
      const kD = null === (FD = await zD.shaderPackPage.preload()) || void 0 === FD ? void 0 : FD.listing,
        xD = (0, uD.e)();
      kD && null !== xD && await dD.b.reportShaderPackSession(DD, {
        packId: kD.packId,
        sourceHash: kD.sourceHash,
        game: (0, UD.e)(JD, sD.D, "other"),
        playSessionId: xD,
        visitSessionId: (0, pD.getVisitSessionId)()
      })
    }
  },
  41849: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD,
      i: () => zD,
      j: () => eD,
      m: () => jD
    });
    var kD = FD(424),
      sD = FD(1098),
      UD = FD(1194),
      xD = FD(27);
    const dD = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      uD = "playSessionGameNameWithVariation",
      pD = "wasMatchmakePlayer";

    function zD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
      (0, UD.h)(DD, dD)
    }

    function jD() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).setItem(pD, !0)
    }

    function tD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
      return (0, UD.b)(DD, dD)
    }

    function eD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD.l;
      const FD = (0, UD.b)(JD, dD),
        zD = function(DD) {
          const JD = DD.getItem(uD);
          return "string" !== typeof JD ? null : JD
        }(JD),
        jD = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).getItem(pD)
        }(JD);
      let tD;
      return tD = null !== FD && null !== zD && (0, UD.e)(JD, dD) && function(DD, JD, FD) {
          const sD = (0, kD.cc)(DD),
            UD = (0, kD.cc)(JD),
            xD = (0, kD.Zb)(DD),
            dD = (0, kD.Zb)(JD);
          return !(sD !== UD || !FD) || sD === UD && xD === dD
        }(zD, DD, jD) ? FD : (0, sD.e)(), (0, UD.k)(JD, dD, tD), JD.setItem(uD, DD),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).removeItem(pD)
        }(JD), tD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);