export const id = 310;
export const ids = [310];
export const modules = {
  43276: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      reportShaderPackCouldntRun: () => ZY,
      reportShaderPackFailedInGame: () => fY,
      reportShaderPackSession: () => CY
    });
    var lY = bY(720),
      HY = bY(898),
      vY = bY(1943),
      qY = bY(2345),
      BY = bY(1956),
      VY = bY(41448),
      yY = bY(1263),
      pY = bY(5470);

    function ZY(YY) {
      (0, qY.reportClientError)("matchmake_failed", YY, lY.l[lY.l.SHADER_PACK])
    }

    function fY() {
      ZY("shaderPack:failedToCompile"), pY.shaderPackPage.loadActivePreset().then((async YY => {
        if (null !== YY && void 0 !== YY && YY.presetCopy) {
          const {
            turnOffFailedPreset: QY
          } = await bY.e(175).then((() => bY(9465)));
          await QY(YY.presetCopy)
        }
      })).catch((YY => {
        console.error("Failed to turn off the shader pack preset", YY)
      }))
    }
    async function CY(YY, QY) {
      var bY;
      const lY = null === (bY = await pY.shaderPackPage.preload()) || void 0 === bY ? void 0 : bY.listing,
        qY = (0, VY.c)();
      lY && null !== qY && await BY.c.reportShaderPackSession(YY, {
        packId: lY.packId,
        sourceHash: lY.sourceHash,
        game: (0, vY.g)(QY, HY.B, "other"),
        playSessionId: qY,
        visitSessionId: (0, yY.getVisitSessionId)()
      })
    }
  },
  41448: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => pY,
      i: () => CY,
      m: () => ZY
    });
    var lY = bY(446),
      HY = bY(1171),
      vY = bY(1271),
      qY = bY(29);
    const BY = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      VY = "playSessionGameNameWithVariation",
      yY = "wasMatchmakePlayer";

    function pY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
      (0, vY.i)(YY, BY)
    }

    function ZY() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).setItem(yY, !0)
    }

    function fY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
      return (0, vY.d)(YY, BY)
    }

    function CY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY.m;
      const bY = (0, vY.d)(QY, BY),
        pY = function(YY) {
          const QY = YY.getItem(VY);
          return "string" !== typeof QY ? null : QY
        }(QY),
        ZY = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).getItem(yY)
        }(QY);
      let fY;
      return fY = null !== bY && null !== pY && (0, vY.g)(QY, BY) && function(YY, QY, bY) {
          const HY = (0, lY.Wb)(YY),
            vY = (0, lY.Wb)(QY),
            qY = (0, lY.Pb)(YY),
            BY = (0, lY.Pb)(QY);
          return !(HY !== vY || !bY) || HY === vY && qY === BY
        }(pY, YY, ZY) ? bY : (0, HY.f)(), (0, vY.k)(QY, BY, fY), QY.setItem(VY, YY),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).removeItem(yY)
        }(QY), fY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);