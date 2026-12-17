export const id = 265;
export const ids = [265];
export const modules = {
  42227: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => pO,
      i: () => XO,
      l: () => PO,
      m: () => xO
    });
    var TO = MO(42234);
    const SO = "Plugin|SeasonPass|RewardsCredited",
      HO = 40;
    const IO = "Plugin|CreatorPurchases";
    var uO = MO(13275),
      kO = MO(42236),
      aO = MO(4418),
      QO = MO(2601),
      LO = MO(1779),
      gO = MO(3372),
      zO = MO(18);
    let EO = null;

    function PO(OO) {
      EO = OO
    }

    function xO() {
      const OO = EO;
      return EO = null, OO
    }

    function XO(OO) {
      return "refetchCode" === OO || OO === TO.e || OO === TO.c || "devDownloadJson" === OO || OO.startsWith("Plugin")
    }

    function pO(OO, DO) {
      if ("refetchCode" !== OO)
        if (OO !== TO.e)
          if (OO !== TO.c)
            if ("Plugin|WorldBuilder|WorldLinked" !== OO)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== OO)
                if (OO !== kO.h)
                  if (OO !== SO) {
                    if (OO === IO) {
                      if (null === (0, LO.b)().websocketUrl) return;
                      let TO = !1;
                      return (0, gO.c)((() => {
                        TO = !0
                      })), void Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(176)]).then((() => MO(55871))).then((OO => {
                        let {
                          onCreatorPurchaseGameMessage: MO
                        } = OO;
                        TO || MO(DO)
                      })).catch((MO => {
                        console.error(`Game message ${OO} failed`, MO);
                        const SO = DO;
                        TO || "prompt" !== SO.cpMsg || QO.gameBridge.send("answerCreatorPurchase", {
                          rI: SO.cpPromptId,
                          accepted: !1,
                          cI: 0
                        })
                      }))
                    }
                    if (OO !== uO.f) Promise.all([MO.e(158), MO.e(155), MO.e(150)]).then((() => MO(55878))).then((MO => {
                      let {
                        runClientGameMessage: TO
                      } = MO;
                      TO(OO, DO)
                    })).catch((DO => {
                      console.error(`Game message ${OO} failed`, DO)
                    }));
                    else {
                      const TO = (0, uO.b)(DO);
                      if (null === TO) return;
                      MO.e(264).then((() => MO(13267))).then((OO => {
                        let {
                          openRankBenefitPopup: DO
                        } = OO;
                        DO(TO)
                      })).catch((DO => {
                        console.error(`Game message ${OO} failed`, DO)
                      }))
                    }
                  } else {
                    const TO = function(OO) {
                      if (!Array.isArray(OO)) return null;
                      const DO = OO.filter((OO => "string" === typeof(null === OO || void 0 === OO ? void 0 : OO.name) && "number" === typeof(null === OO || void 0 === OO ? void 0 : OO.amount))).slice(0, HO).map((OO => {
                        let {
                          name: DO,
                          amount: MO
                        } = OO;
                        return {
                          name: DO,
                          amount: MO
                        }
                      }));
                      return DO.length > 0 ? DO : null
                    }(DO);
                    if (null === TO) return;
                    MO.e(374).then((() => MO(55865))).then((OO => {
                      let {
                        openSeasonPassRewardsCreditedPopup: DO
                      } = OO;
                      DO(TO)
                    })).catch((DO => {
                      console.error(`Game message ${OO} failed`, DO)
                    }))
                  }
      else(0, aO.e)() && Promise.all([MO.e(275), MO.e(320), MO.e(302)]).then((() => MO(44265))).then((OO => {
        let {
          achievementClientState: MO
        } = OO;
        MO.applyServerMessage(DO)
      })).catch((OO => {
        console.error("Achievements message failed", OO)
      }));
      else zO.k.kL("showPetUi", DO);
      else zO.k.kL("WorldLinkedSchematic", DO);
      else zO.k.kL("codeBlockRun", DO);
      else zO.k.kL("worldCodeCallbackActivity", DO);
      else zO.k.kL("refetchCode")
    }
  },
  42236: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      h: () => TO,
      k: () => uO
    });
    const TO = "Plugin|Achievements",
      SO = 8,
      HO = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function IO(OO) {
      return "object" === typeof OO && null !== OO && !Array.isArray(OO)
    }

    function uO(OO) {
      return IO(OO) && HO.includes(OO.achKind) ? OO : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13275: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      d: () => IO,
      f: () => TO
    });
    const TO = "Plugin|RankBenefits|Popup",
      SO = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      HO = 32,
      IO = 4e3,
      uO = 200;

    function kO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const {
        benefit: DO,
        titleKey: MO,
        textKey: TO,
        params: IO,
        lapsed: kO,
        textKeyNoPurchase: aO,
        details: QO,
        noteKey: LO,
        onlyWhereSold: gO,
        limitLine: zO
      } = OO;
      if (EO = DO, !SO.includes(EO) || "string" !== typeof MO || "string" !== typeof TO || "boolean" !== typeof kO) return null;
      var EO;
      const PO = {};
      if ("object" === typeof IO && null !== IO)
        for (const [SO, HO] of Object.entries(IO)) "string" !== typeof HO && "number" !== typeof HO || (PO[SO] = HO);
      const xO = Array.isArray(QO) ? QO.filter((OO => "string" === typeof OO)).slice(0, HO) : [];
      return {
        benefit: DO,
        titleKey: MO,
        textKey: TO,
        params: PO,
        lapsed: kO,
        ..."string" === typeof aO ? {
          textKeyNoPurchase: aO
        } : {},
        ...xO.length > 0 ? {
          details: xO
        } : {},
        ..."string" === typeof LO ? {
          noteKey: LO
        } : {},
        ...!0 === gO ? {
          onlyWhereSold: gO
        } : {},
        ..."string" === typeof zO && "" !== zO ? {
          limitLine: zO.slice(0, uO)
        } : {}
      }
    }
  },
  42234: (OO, DO, MO) => {
    function TO(OO) {
      return "error" === OO || "notStarted" === OO
    }
    MO.d(DO, {
      c: () => kO,
      e: () => uO,
      i: () => HO,
      l: () => IO,
      n: () => TO,
      q: () => SO
    });
    const SO = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      HO = "init";
    const IO = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      uO = "worldCodeCallbackActivity",
      kO = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);