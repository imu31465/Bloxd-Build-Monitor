export const id = 283;
export const ids = [283];
export const modules = {
  42451: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      reportShaderPackCouldntRun: () => AI,
      reportShaderPackFailedInGame: () => cI,
      reportShaderPackSession: () => zI
    });
    var WI = sI(197),
      QI = sI(226),
      TI = sI(1881),
      eI = sI(2254),
      gI = sI(1895),
      MI = sI(39601),
      OI = sI(795),
      lI = sI(4503);

    function AI(II) {
      (0, eI.reportClientError)("matchmake_failed", II, WI.k[WI.k.SHADER_PACK])
    }

    function cI() {
      AI("shaderPack:failedToCompile"), lI.shaderPackPage.loadActive().then((async II => {
        if (null !== II && void 0 !== II && II.presetCopy) {
          const {
            turnOffFailedPreset: RI
          } = await sI.e(157).then((() => sI(8421)));
          await RI(II.presetCopy)
        }
      })).catch((II => {
        console.error("Failed to turn off the shader pack preset", II)
      }))
    }
    async function zI(II, RI) {
      var sI;
      const WI = null === (sI = await lI.shaderPackPage.preload()) || void 0 === sI ? void 0 : sI.listing,
        eI = (0, MI.b)();
      WI && null !== eI && await gI.c.reportShaderPackSession(II, {
        packId: WI.packId,
        sourceHash: WI.sourceHash,
        game: (0, TI.d)(RI, QI.B, "other"),
        playSessionId: eI,
        visitSessionId: (0, OI.getVisitSessionId)()
      })
    }
  },
  39601: (II, RI, sI) => {
    sI.d(RI, {
      b: () => cI,
      e: () => lI,
      h: () => zI,
      l: () => AI
    });
    var WI = sI(421),
      QI = sI(786),
      TI = sI(803),
      eI = sI(43);
    const gI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      MI = "playSessionGameNameWithVariation",
      OI = "wasMatchmakePlayer";

    function lI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      (0, TI.h)(II, gI)
    }

    function AI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).setItem(OI, !0)
    }

    function cI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n;
      return (0, TI.b)(II, gI)
    }

    function zI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI.n;
      const sI = (0, TI.b)(RI, gI),
        lI = function(II) {
          const RI = II.getItem(MI);
          return "string" !== typeof RI ? null : RI
        }(RI),
        AI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).getItem(OI)
        }(RI);
      let cI;
      return cI = null !== sI && null !== lI && (0, TI.d)(RI, gI) && function(II, RI, sI) {
          const QI = (0, WI.gc)(II),
            TI = (0, WI.gc)(RI),
            eI = (0, WI.bc)(II),
            gI = (0, WI.bc)(RI);
          return !(QI !== TI || !sI) || QI === TI && eI === gI
        }(lI, II, AI) ? sI : (0, QI.h)(), (0, TI.i)(RI, gI, cI), RI.setItem(MI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eI.n).removeItem(OI)
        }(RI), cI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);