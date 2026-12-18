export const id = 264;
export const ids = [264];
export const modules = {
  42160: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => de,
      e: () => Xe,
      g: () => ue,
      h: () => He
    });
    var Me = Ne(42166),
      qe = Ne(42172);
    const ye = "Plugin|SeasonPass|RewardsCredited",
      Ye = 40;
    const te = "Plugin|CreatorPurchases";
    var le = Ne(13368),
      se = Ne(42179),
      Qe = Ne(4464),
      xe = Ne(2640),
      Re = Ne(1818),
      Le = Ne(3437),
      me = Ne(29);
    let he = null;

    function ue(ee) {
      he = ee
    }

    function He() {
      const ee = he;
      return he = null, ee
    }

    function Xe(ee) {
      return "refetchCode" === ee || ee === Me.e || ee === Me.c || "devDownloadJson" === ee || ee.startsWith("Plugin")
    }

    function de(ee, Pe) {
      if ("refetchCode" !== ee)
        if (ee !== Me.e)
          if (ee !== Me.c)
            if ("Plugin|WorldBuilder|WorldLinked" !== ee)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== ee)
                if (ee !== qe.g && ee !== qe.j && ee !== qe.e)
                  if (ee !== se.f)
                    if (ee !== ye) {
                      if (ee === te) {
                        if (null === (0, Re.e)().websocketUrl) return;
                        let Me = !1;
                        return (0, Le.e)((() => {
                          Me = !0
                        })), void Promise.all([Ne.e(104), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(176)]).then((() => Ne(55419))).then((ee => {
                          let {
                            onCreatorPurchaseGameMessage: Ne
                          } = ee;
                          Me || Ne(Pe)
                        })).catch((Ne => {
                          console.error(`Game message ${ee} failed`, Ne);
                          const qe = Pe;
                          Me || "prompt" !== qe.cpMsg || xe.gameBridge.send("answerCreatorPurchase", {
                            pQ: qe.cpPromptId,
                            accepted: !1,
                            AQ: 0
                          })
                        }))
                      }
                      if (ee !== le.h) Promise.all([Ne.e(158), Ne.e(155), Ne.e(150)]).then((() => Ne(55427))).then((Ne => {
                        let {
                          runClientGameMessage: Me
                        } = Ne;
                        Me(ee, Pe)
                      })).catch((Pe => {
                        console.error(`Game message ${ee} failed`, Pe)
                      }));
                      else {
                        const Me = (0, le.e)(Pe);
                        if (null === Me) return;
                        Ne.e(262).then((() => Ne(13354))).then((ee => {
                          let {
                            openRankBenefitPopup: Pe
                          } = ee;
                          Pe(Me)
                        })).catch((Pe => {
                          console.error(`Game message ${ee} failed`, Pe)
                        }))
                      }
                    } else {
                      const Me = function(ee) {
                        if (!Array.isArray(ee)) return null;
                        const Pe = ee.filter((ee => "string" === typeof(null === ee || void 0 === ee ? void 0 : ee.name) && "number" === typeof(null === ee || void 0 === ee ? void 0 : ee.amount))).slice(0, Ye).map((ee => {
                          let {
                            name: Pe,
                            amount: Ne
                          } = ee;
                          return {
                            name: Pe,
                            amount: Ne
                          }
                        }));
                        return Pe.length > 0 ? Pe : null
                      }(Pe);
                      if (null === Me) return;
                      Ne.e(377).then((() => Ne(55412))).then((ee => {
                        let {
                          openSeasonPassRewardsCreditedPopup: Pe
                        } = ee;
                        Pe(Me)
                      })).catch((Pe => {
                        console.error(`Game message ${ee} failed`, Pe)
                      }))
                    }
      else(0, Qe.c)() && Promise.all([Ne.e(275), Ne.e(320), Ne.e(303)]).then((() => Ne(44136))).then((ee => {
        let {
          achievementClientState: Ne
        } = ee;
        Ne.applyServerMessage(Pe)
      })).catch((ee => {
        console.error("Achievements message failed", ee)
      }));
      else Ne.e(376).then((() => Ne(55405))).then((Ne => {
        let {
          handleLobbyPromoMessage: Me
        } = Ne;
        Me(ee, Pe)
      })).catch((Pe => {
        console.error(`Game message ${ee} failed`, Pe)
      }));
      else me.l.Dx("showPetUi", Pe);
      else me.l.Dx("WorldLinkedSchematic", Pe);
      else me.l.Dx("codeBlockRun", Pe);
      else me.l.Dx("worldCodeCallbackActivity", Pe);
      else me.l.Dx("refetchCode")
    }
  },
  42172: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => qe,
      j: () => ye,
      m: () => te,
      q: () => le
    });
    var Me = Ne(792);
    const qe = "Plugin|LobbyPromo|Offer",
      ye = "Plugin|LobbyPromo|Open",
      Ye = "Plugin|LobbyPromo|Close",
      te = "lobbyPromoShown";

    function le(ee) {
      if (null === ee || "object" !== typeof ee) return null;
      const Pe = ee.pack;
      return (0, Me.x)(Pe) ? {
        pack: Pe
      } : null
    }
  },
  42179: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      f: () => Me,
      j: () => te
    });
    const Me = "Plugin|Achievements",
      qe = 8,
      ye = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Ye(ee) {
      return "object" === typeof ee && null !== ee && !Array.isArray(ee)
    }

    function te(ee) {
      return Ye(ee) && ye.includes(ee.achKind) ? ee : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13368: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      f: () => Ye,
      h: () => Me
    });
    const Me = "Plugin|RankBenefits|Popup",
      qe = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      ye = 32,
      Ye = 4e3,
      te = 200;

    function le(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const {
        benefit: Pe,
        titleKey: Ne,
        textKey: Me,
        params: Ye,
        lapsed: le,
        textKeyNoPurchase: se,
        details: Qe,
        noteKey: xe,
        onlyWhereSold: Re,
        limitLine: Le
      } = ee;
      if (me = Pe, !qe.includes(me) || "string" !== typeof Ne || "string" !== typeof Me || "boolean" !== typeof le) return null;
      var me;
      const he = {};
      if ("object" === typeof Ye && null !== Ye)
        for (const [qe, ye] of Object.entries(Ye)) "string" !== typeof ye && "number" !== typeof ye || (he[qe] = ye);
      const ue = Array.isArray(Qe) ? Qe.filter((ee => "string" === typeof ee)).slice(0, ye) : [];
      return {
        benefit: Pe,
        titleKey: Ne,
        textKey: Me,
        params: he,
        lapsed: le,
        ..."string" === typeof se ? {
          textKeyNoPurchase: se
        } : {},
        ...ue.length > 0 ? {
          details: ue
        } : {},
        ..."string" === typeof xe ? {
          noteKey: xe
        } : {},
        ...!0 === Re ? {
          onlyWhereSold: Re
        } : {},
        ..."string" === typeof Le && "" !== Le ? {
          limitLine: Le.slice(0, te)
        } : {}
      }
    }
  },
  42166: (ee, Pe, Ne) => {
    function Me(ee) {
      return "error" === ee || "notStarted" === ee
    }
    Ne.d(Pe, {
      c: () => le,
      e: () => te,
      f: () => ye,
      i: () => Ye,
      m: () => Me,
      p: () => qe
    });
    const qe = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      ye = "init";
    const Ye = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      te = "worldCodeCallbackActivity",
      le = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);