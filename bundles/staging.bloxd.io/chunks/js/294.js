export const id = 294;
export const ids = [294];
export const modules = {
  43585: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      reportShaderPackCouldntRun: () => rN,
      reportShaderPackFailedInGame: () => dN,
      reportShaderPackSession: () => LN
    });
    var tN = eN(730),
      ON = eN(880),
      VN = eN(1853),
      uN = eN(2196),
      KN = eN(1862),
      HN = eN(40539),
      FN = eN(1079),
      fN = eN(5279);

    function rN(NN) {
      (0, uN.reportClientError)("matchmake_failed", NN, tN.n[tN.n.SHADER_PACK])
    }

    function dN() {
      rN("shaderPack:failedToCompile"), fN.shaderPackPage.loadActive().then((async NN => {
        if (null !== NN && void 0 !== NN && NN.presetCopy) {
          const {
            turnOffFailedPreset: nN
          } = await eN.e(162).then((() => eN(9138)));
          await nN(NN.presetCopy)
        }
      })).catch((NN => {
        console.error("Failed to turn off the shader pack preset", NN)
      }))
    }
    async function LN(NN, nN) {
      var eN;
      const tN = null === (eN = await fN.shaderPackPage.preload()) || void 0 === eN ? void 0 : eN.listing,
        uN = (0, HN.e)();
      tN && null !== uN && await KN.d.reportShaderPackSession(NN, {
        packId: tN.packId,
        sourceHash: tN.sourceHash,
        game: (0, VN.d)(nN, ON.t, "other"),
        playSessionId: uN,
        visitSessionId: (0, FN.getVisitSessionId)()
      })
    }
  },
  40539: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      i: () => fN,
      j: () => LN,
      l: () => rN
    });
    var tN = eN(448),
      ON = eN(1071),
      VN = eN(1085),
      uN = eN(40);
    const KN = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      HN = "playSessionGameNameWithVariation",
      FN = "wasMatchmakePlayer";

    function fN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      (0, VN.k)(NN, KN)
    }

    function rN() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).setItem(FN, !0)
    }

    function dN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i;
      return (0, VN.e)(NN, KN)
    }

    function LN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN.i;
      const eN = (0, VN.e)(nN, KN),
        fN = function(NN) {
          const nN = NN.getItem(HN);
          return "string" !== typeof nN ? null : nN
        }(nN),
        rN = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).getItem(FN)
        }(nN);
      let dN;
      return dN = null !== eN && null !== fN && (0, VN.h)(nN, KN) && function(NN, nN, eN) {
          const ON = (0, tN.sc)(NN),
            VN = (0, tN.sc)(nN),
            uN = (0, tN.mc)(NN),
            KN = (0, tN.mc)(nN);
          return !(ON !== VN || !eN) || ON === VN && uN === KN
        }(fN, NN, rN) ? eN : (0, ON.g)(), (0, VN.n)(nN, KN, dN), nN.setItem(HN, NN),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uN.i).removeItem(FN)
        }(nN), dN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);