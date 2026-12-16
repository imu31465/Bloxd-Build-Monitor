export const id = 327;
export const ids = [327];
export const modules = {
  44345: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      reportLowDroppedToClassic: () => eI,
      reportShaderPackCouldntRun: () => xI,
      reportShaderPackFailedInGame: () => kI,
      reportShaderPackSession: () => PI
    });
    var pI = iI(765),
      rI = iI(946),
      mI = iI(2054),
      EI = iI(2462),
      gI = iI(2066),
      wI = iI(42197),
      MI = iI(1259),
      uI = iI(5802);

    function xI(II) {
      (0, EI.reportClientError)("matchmake_failed", II, pI.n[pI.n.SHADER_PACK])
    }

    function kI() {
      xI("shaderPack:failedToCompile"), uI.shaderPackPage.loadActivePreset().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: JI
          } = await iI.e(186).then((() => iI(9891)));
          await JI(II.presetCopy)
        }
      })).catch((II => {
        console.error("Failed to turn off the shader pack preset", II)
      }))
    }

    function eI() {
      xI("shaderPack:lowDroppedToClassic")
    }
    async function PI(II, JI) {
      var iI;
      const pI = null === (iI = await uI.shaderPackPage.preload()) || void 0 === iI ? void 0 : iI.listing,
        EI = (0, wI.b)();
      pI && null !== EI && await gI.e.reportShaderPackSession(II, {
        packId: pI.packId,
        sourceHash: pI.sourceHash,
        game: (0, mI.e)(JI, rI.H, "other"),
        playSessionId: EI,
        visitSessionId: (0, MI.getVisitSessionId)()
      })
    }
  },
  42197: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      d: () => uI,
      e: () => eI,
      g: () => xI
    });
    var pI = iI(468),
      rI = iI(1167),
      mI = iI(1265),
      EI = iI(32);
    const gI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      wI = "playSessionGameNameWithVariation",
      MI = "wasMatchmakePlayer";

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
      (0, mI.j)(II, gI)
    }

    function xI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).setItem(MI, !0)
    }

    function kI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
      return (0, mI.d)(II, gI)
    }

    function eI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI.k;
      const iI = (0, mI.d)(JI, gI),
        uI = function(II) {
          const JI = II.getItem(wI);
          return "string" !== typeof JI ? null : JI
        }(JI),
        xI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).getItem(MI)
        }(JI);
      let kI;
      return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
          const rI = (0, pI.Xb)(II),
            mI = (0, pI.Xb)(JI),
            EI = (0, pI.Rb)(II),
            gI = (0, pI.Rb)(JI);
          return !(rI !== mI || !iI) || rI === mI && EI === gI
        }(uI, II, xI) ? iI : (0, rI.e)(), (0, mI.m)(JI, gI, kI), JI.setItem(wI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).removeItem(MI)
        }(JI), kI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);