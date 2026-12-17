export const id = 330;
export const ids = [330];
export const modules = {
  43932: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      reportLowDroppedToClassic: () => zO,
      reportShaderPackCouldntRun: () => LO,
      reportShaderPackFailedInGame: () => gO,
      reportShaderPackSession: () => EO
    });
    var TO = MO(662),
      SO = MO(854),
      HO = MO(1972),
      IO = MO(2386),
      uO = MO(1989),
      kO = MO(41803),
      aO = MO(1173),
      QO = MO(5637);

    function LO(OO) {
      (0, IO.reportClientError)("matchmake_failed", OO, TO.l[TO.l.SHADER_PACK])
    }

    function gO() {
      LO("shaderPack:failedToCompile"), QO.shaderPackPage.loadActivePreset().then((async OO => {
        if (null !== OO && void 0 !== OO && OO.presetCopy) {
          const {
            turnOffFailedPreset: DO
          } = await MO.e(196).then((() => MO(10088)));
          await DO(OO.presetCopy)
        } else if (null !== OO && void 0 !== OO && OO.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: OO
          } = await Promise.resolve().then((() => MO(5711)));
          OO()
        }
      })).catch((OO => {
        console.error("Failed to turn off the shader pack preset", OO)
      }))
    }

    function zO() {
      LO("shaderPack:lowDroppedToClassic"), QO.shaderPackPage.loadActivePreset().then((async OO => {
        if (null !== OO && void 0 !== OO && OO.presetCopy) {
          const {
            turnOffFailedPreset: DO
          } = await MO.e(196).then((() => MO(10088)));
          await DO(OO.presetCopy)
        } else if (null !== OO && void 0 !== OO && OO.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: OO
          } = await Promise.resolve().then((() => MO(5711)));
          OO()
        }
      })).catch((OO => {
        console.error("Failed to turn off the Low WebGL2 dropped", OO)
      }))
    }
    async function EO(OO, DO) {
      var MO;
      const TO = null === (MO = await QO.shaderPackPage.preload()) || void 0 === MO ? void 0 : MO.listing,
        IO = (0, kO.d)();
      TO && null !== IO && await uO.d.reportShaderPackSession(OO, {
        packId: TO.packId,
        sourceHash: TO.sourceHash,
        game: (0, HO.f)(DO, SO.L, "other"),
        playSessionId: IO,
        visitSessionId: (0, aO.getVisitSessionId)()
      })
    }
  },
  41803: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      g: () => QO,
      j: () => zO,
      m: () => LO
    });
    var TO = MO(390),
      SO = MO(1086),
      HO = MO(1178),
      IO = MO(27);
    const uO = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kO = "playSessionGameNameWithVariation",
      aO = "wasMatchmakePlayer";

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
      (0, HO.h)(OO, uO)
    }

    function LO() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).setItem(aO, !0)
    }

    function gO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
      return (0, HO.c)(OO, uO)
    }

    function zO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO.i;
      const MO = (0, HO.c)(DO, uO),
        QO = function(OO) {
          const DO = OO.getItem(kO);
          return "string" !== typeof DO ? null : DO
        }(DO),
        LO = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).getItem(aO)
        }(DO);
      let gO;
      return gO = null !== MO && null !== QO && (0, HO.g)(DO, uO) && function(OO, DO, MO) {
          const SO = (0, TO.Xb)(OO),
            HO = (0, TO.Xb)(DO),
            IO = (0, TO.Rb)(OO),
            uO = (0, TO.Rb)(DO);
          return !(SO !== HO || !MO) || SO === HO && IO === uO
        }(QO, OO, LO) ? MO : (0, SO.d)(), (0, HO.i)(DO, uO, gO), DO.setItem(kO, OO),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).removeItem(aO)
        }(DO), gO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);