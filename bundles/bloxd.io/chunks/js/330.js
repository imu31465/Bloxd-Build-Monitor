export const id = 330;
export const ids = [330];
export const modules = {
  44277: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      reportLowDroppedToClassic: () => lU,
      reportShaderPackCouldntRun: () => uU,
      reportShaderPackFailedInGame: () => AU,
      reportShaderPackSession: () => JU
    });
    var nU = eU(769),
      FU = eU(926),
      OU = eU(2011),
      pU = eU(2471),
      KU = eU(2020),
      TU = eU(42199),
      wU = eU(1246),
      qU = eU(5825);

    function uU(UU) {
      (0, pU.reportClientError)("matchmake_failed", UU, nU.n[nU.n.SHADER_PACK])
    }

    function AU() {
      uU("shaderPack:failedToCompile"), qU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: jU
          } = await eU.e(196).then((() => eU(10417)));
          await jU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: UU
          } = await Promise.resolve().then((() => eU(5894)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the shader pack preset", UU)
      }))
    }

    function lU() {
      uU("shaderPack:lowDroppedToClassic"), qU.shaderPackPage.loadActivePreset().then((async UU => {
        if (null !== UU && void 0 !== UU && UU.presetCopy) {
          const {
            turnOffFailedPreset: jU
          } = await eU.e(196).then((() => eU(10417)));
          await jU(UU.presetCopy)
        } else if (null !== UU && void 0 !== UU && UU.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: UU
          } = await Promise.resolve().then((() => eU(5894)));
          UU()
        }
      })).catch((UU => {
        console.error("Failed to turn off the Low WebGL2 dropped", UU)
      }))
    }
    async function JU(UU, jU) {
      var eU;
      const nU = null === (eU = await qU.shaderPackPage.preload()) || void 0 === eU ? void 0 : eU.listing,
        pU = (0, TU.c)();
      nU && null !== pU && await KU.e.reportShaderPackSession(UU, {
        packId: nU.packId,
        sourceHash: nU.sourceHash,
        game: (0, OU.e)(jU, FU.z, "other"),
        playSessionId: pU,
        visitSessionId: (0, wU.getVisitSessionId)()
      })
    }
  },
  42199: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => qU,
      j: () => lU,
      l: () => uU
    });
    var nU = eU(474),
      FU = eU(1162),
      OU = eU(1252),
      pU = eU(32);
    const KU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      TU = "playSessionGameNameWithVariation",
      wU = "wasMatchmakePlayer";

    function qU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h;
      (0, OU.g)(UU, KU)
    }

    function uU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).setItem(wU, !0)
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h;
      return (0, OU.e)(UU, KU)
    }

    function lU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.h;
      const eU = (0, OU.e)(jU, KU),
        qU = function(UU) {
          const jU = UU.getItem(TU);
          return "string" !== typeof jU ? null : jU
        }(jU),
        uU = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).getItem(wU)
        }(jU);
      let AU;
      return AU = null !== eU && null !== qU && (0, OU.f)(jU, KU) && function(UU, jU, eU) {
          const FU = (0, nU.Nb)(UU),
            OU = (0, nU.Nb)(jU),
            pU = (0, nU.Ib)(UU),
            KU = (0, nU.Ib)(jU);
          return !(FU !== OU || !eU) || FU === OU && pU === KU
        }(qU, UU, uU) ? eU : (0, FU.d)(), (0, OU.k)(jU, KU, AU), jU.setItem(TU, UU),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).removeItem(wU)
        }(jU), AU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);