export const id = 265;
export const ids = [265];
export const modules = {
  42583: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => fU,
      h: () => zU,
      l: () => WU,
      n: () => aU
    });
    var nU = eU(42588);
    const FU = "Plugin|SeasonPass|RewardsCredited",
      OU = 40;
    const pU = "Plugin|CreatorPurchases";
    var KU = eU(13552),
      TU = eU(42592),
      wU = eU(4542),
      qU = eU(2690),
      uU = eU(1827),
      AU = eU(3502),
      lU = eU(22);
    let JU = null;

    function WU(UU) {
      JU = UU
    }

    function aU() {
      const UU = JU;
      return JU = null, UU
    }

    function zU(UU) {
      return "refetchCode" === UU || UU === nU.g || UU === nU.c || "devDownloadJson" === UU || UU.startsWith("Plugin")
    }

    function fU(UU, jU) {
      if ("refetchCode" !== UU)
        if (UU !== nU.g)
          if (UU !== nU.c)
            if ("Plugin|WorldBuilder|WorldLinked" !== UU)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
                if (UU !== TU.e)
                  if (UU !== FU) {
                    if (UU === pU) {
                      if (null === (0, uU.d)().websocketUrl) return;
                      let nU = !1;
                      return (0, AU.d)((() => {
                        nU = !0
                      })), void Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(176)]).then((() => eU(56113))).then((UU => {
                        let {
                          onCreatorPurchaseGameMessage: eU
                        } = UU;
                        nU || eU(jU)
                      })).catch((eU => {
                        console.error(`Game message ${UU} failed`, eU);
                        const FU = jU;
                        nU || "prompt" !== FU.cpMsg || qU.gameBridge.send("answerCreatorPurchase", {
                          mp: FU.cpPromptId,
                          accepted: !1,
                          kp: 0
                        })
                      }))
                    }
                    if (UU !== KU.k) Promise.all([eU.e(158), eU.e(155), eU.e(150)]).then((() => eU(56118))).then((eU => {
                      let {
                        runClientGameMessage: nU
                      } = eU;
                      nU(UU, jU)
                    })).catch((jU => {
                      console.error(`Game message ${UU} failed`, jU)
                    }));
                    else {
                      const nU = (0, KU.e)(jU);
                      if (null === nU) return;
                      eU.e(264).then((() => eU(13548))).then((UU => {
                        let {
                          openRankBenefitPopup: jU
                        } = UU;
                        jU(nU)
                      })).catch((jU => {
                        console.error(`Game message ${UU} failed`, jU)
                      }))
                    }
                  } else {
                    const nU = function(UU) {
                      if (!Array.isArray(UU)) return null;
                      const jU = UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.amount))).slice(0, OU).map((UU => {
                        let {
                          name: jU,
                          amount: eU
                        } = UU;
                        return {
                          name: jU,
                          amount: eU
                        }
                      }));
                      return jU.length > 0 ? jU : null
                    }(jU);
                    if (null === nU) return;
                    eU.e(374).then((() => eU(56110))).then((UU => {
                      let {
                        openSeasonPassRewardsCreditedPopup: jU
                      } = UU;
                      jU(nU)
                    })).catch((jU => {
                      console.error(`Game message ${UU} failed`, jU)
                    }))
                  }
      else(0, wU.d)() && Promise.all([eU.e(275), eU.e(320), eU.e(302)]).then((() => eU(44560))).then((UU => {
        let {
          achievementClientState: eU
        } = UU;
        eU.applyServerMessage(jU)
      })).catch((UU => {
        console.error("Achievements message failed", UU)
      }));
      else lU.m.Au("showPetUi", jU);
      else lU.m.Au("WorldLinkedSchematic", jU);
      else lU.m.Au("codeBlockRun", jU);
      else lU.m.Au("worldCodeCallbackActivity", jU);
      else lU.m.Au("refetchCode")
    }
  },
  42592: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      e: () => nU,
      h: () => KU
    });
    const nU = "Plugin|Achievements",
      FU = 8,
      OU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function pU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function KU(UU) {
      return pU(UU) && OU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13552: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      h: () => pU,
      k: () => nU
    });
    const nU = "Plugin|RankBenefits|Popup",
      FU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      OU = 32,
      pU = 4e3,
      KU = 200;

    function TU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: jU,
        titleKey: eU,
        textKey: nU,
        params: pU,
        lapsed: TU,
        textKeyNoPurchase: wU,
        details: qU,
        noteKey: uU,
        onlyWhereSold: AU,
        limitLine: lU
      } = UU;
      if (JU = jU, !FU.includes(JU) || "string" !== typeof eU || "string" !== typeof nU || "boolean" !== typeof TU) return null;
      var JU;
      const WU = {};
      if ("object" === typeof pU && null !== pU)
        for (const [FU, OU] of Object.entries(pU)) "string" !== typeof OU && "number" !== typeof OU || (WU[FU] = OU);
      const aU = Array.isArray(qU) ? qU.filter((UU => "string" === typeof UU)).slice(0, OU) : [];
      return {
        benefit: jU,
        titleKey: eU,
        textKey: nU,
        params: WU,
        lapsed: TU,
        ..."string" === typeof wU ? {
          textKeyNoPurchase: wU
        } : {},
        ...aU.length > 0 ? {
          details: aU
        } : {},
        ..."string" === typeof uU ? {
          noteKey: uU
        } : {},
        ...!0 === AU ? {
          onlyWhereSold: AU
        } : {},
        ..."string" === typeof lU && "" !== lU ? {
          limitLine: lU.slice(0, KU)
        } : {}
      }
    }
  },
  42588: (UU, jU, eU) => {
    function nU(UU) {
      return "error" === UU || "notStarted" === UU
    }
    eU.d(jU, {
      c: () => TU,
      g: () => KU,
      j: () => OU,
      m: () => pU,
      n: () => nU,
      q: () => FU
    });
    const FU = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      OU = "init";
    const pU = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      KU = "worldCodeCallbackActivity",
      TU = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);