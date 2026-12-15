export const id = 310;
export const ids = [310];
export const modules = {
  42959: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      reportShaderPackCouldntRun: () => hO,
      reportShaderPackFailedInGame: () => VO,
      reportShaderPackSession: () => tO
    });
    var kO = EO(685),
      LO = EO(803),
      zO = EO(1801),
      nO = EO(2195),
      dO = EO(1812),
      BO = EO(41126),
      HO = EO(1136),
      QO = EO(5341);

    function hO(OO) {
      (0, nO.reportClientError)("matchmake_failed", OO, kO.n[kO.n.SHADER_PACK])
    }

    function VO() {
      hO("shaderPack:failedToCompile"), QO.shaderPackPage.loadActivePreset().then((async OO => {
        if (null !== OO && void 0 !== OO && OO.presetCopy) {
          const {
            turnOffFailedPreset: yO
          } = await EO.e(175).then((() => EO(9195)));
          await yO(OO.presetCopy)
        }
      })).catch((OO => {
        console.error("Failed to turn off the shader pack preset", OO)
      }))
    }
    async function tO(OO, yO) {
      var EO;
      const kO = null === (EO = await QO.shaderPackPage.preload()) || void 0 === EO ? void 0 : EO.listing,
        nO = (0, BO.d)();
      kO && null !== nO && await dO.d.reportShaderPackSession(OO, {
        packId: kO.packId,
        sourceHash: kO.sourceHash,
        game: (0, zO.f)(yO, LO.B, "other"),
        playSessionId: nO,
        visitSessionId: (0, HO.getVisitSessionId)()
      })
    }
  },
  41126: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO,
      h: () => QO,
      k: () => tO,
      n: () => hO
    });
    var kO = EO(404),
      LO = EO(1048),
      zO = EO(1140),
      nO = EO(32);
    const dO = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      BO = "playSessionGameNameWithVariation",
      HO = "wasMatchmakePlayer";

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
      (0, zO.f)(OO, dO)
    }

    function hO() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).setItem(HO, !0)
    }

    function VO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
      return (0, zO.c)(OO, dO)
    }

    function tO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.k;
      const EO = (0, zO.c)(yO, dO),
        QO = function(OO) {
          const yO = OO.getItem(BO);
          return "string" !== typeof yO ? null : yO
        }(yO),
        hO = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).getItem(HO)
        }(yO);
      let VO;
      return VO = null !== EO && null !== QO && (0, zO.d)(yO, dO) && function(OO, yO, EO) {
          const LO = (0, kO.Cb)(OO),
            zO = (0, kO.Cb)(yO),
            nO = (0, kO.Ab)(OO),
            dO = (0, kO.Ab)(yO);
          return !(LO !== zO || !EO) || LO === zO && nO === dO
        }(QO, OO, hO) ? EO : (0, LO.g)(), (0, zO.i)(yO, dO, VO), yO.setItem(BO, OO),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).removeItem(HO)
        }(yO), VO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);