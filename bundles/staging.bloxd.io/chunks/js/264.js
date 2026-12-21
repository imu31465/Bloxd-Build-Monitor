export const id = 264;
export const ids = [264];
export const modules = {
  42379: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ik,
      f: () => Bk,
      i: () => Dk,
      k: () => bk
    });
    var rk = jk(42387),
      Yk = jk(42392);
    const Qk = "Plugin|SeasonPass|RewardsCredited",
      wk = 40;
    const Tk = "Plugin|CreatorPurchases";
    var ck = jk(13260),
      yk = jk(42400),
      Uk = jk(4494),
      Ak = jk(2604),
      Ck = jk(1802),
      Ek = jk(3414),
      Gk = jk(29);
    let Lk = null;

    function Dk(kk) {
      Lk = kk
    }

    function bk() {
      const kk = Lk;
      return Lk = null, kk
    }

    function Bk(kk) {
      return "refetchCode" === kk || kk === rk.e || kk === rk.b || "devDownloadJson" === kk || kk.startsWith("Plugin")
    }

    function Ik(kk, Rk) {
      if ("refetchCode" !== kk)
        if (kk !== rk.e)
          if (kk !== rk.b)
            if ("Plugin|WorldBuilder|WorldLinked" !== kk)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== kk)
                if (kk !== Yk.f && kk !== Yk.g && kk !== Yk.c)
                  if (kk !== yk.g)
                    if (kk !== Qk) {
                      if (kk === Tk) {
                        if (null === (0, Ck.e)().websocketUrl) return;
                        let rk = !1;
                        return (0, Ek.b)((() => {
                          rk = !0
                        })), void Promise.all([jk.e(104), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(176)]).then((() => jk(55676))).then((kk => {
                          let {
                            onCreatorPurchaseGameMessage: jk
                          } = kk;
                          rk || jk(Rk)
                        })).catch((jk => {
                          console.error(`Game message ${kk} failed`, jk);
                          const Yk = Rk;
                          rk || "prompt" !== Yk.cpMsg || Ak.gameBridge.send("answerCreatorPurchase", {
                            lU: Yk.cpPromptId,
                            accepted: !1,
                            SU: 0
                          })
                        }))
                      }
                      if (kk !== ck.j) Promise.all([jk.e(158), jk.e(155), jk.e(150)]).then((() => jk(55683))).then((jk => {
                        let {
                          runClientGameMessage: rk
                        } = jk;
                        rk(kk, Rk)
                      })).catch((Rk => {
                        console.error(`Game message ${kk} failed`, Rk)
                      }));
                      else {
                        const rk = (0, ck.e)(Rk);
                        if (null === rk) return;
                        jk.e(262).then((() => jk(13252))).then((kk => {
                          let {
                            openRankBenefitPopup: Rk
                          } = kk;
                          Rk(rk)
                        })).catch((Rk => {
                          console.error(`Game message ${kk} failed`, Rk)
                        }))
                      }
                    } else {
                      const rk = function(kk) {
                        if (!Array.isArray(kk)) return null;
                        const Rk = kk.filter((kk => "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.name) && "number" === typeof(null === kk || void 0 === kk ? void 0 : kk.amount))).slice(0, wk).map((kk => {
                          let {
                            name: Rk,
                            amount: jk
                          } = kk;
                          return {
                            name: Rk,
                            amount: jk
                          }
                        }));
                        return Rk.length > 0 ? Rk : null
                      }(Rk);
                      if (null === rk) return;
                      jk.e(377).then((() => jk(55672))).then((kk => {
                        let {
                          openSeasonPassRewardsCreditedPopup: Rk
                        } = kk;
                        Rk(rk)
                      })).catch((Rk => {
                        console.error(`Game message ${kk} failed`, Rk)
                      }))
                    }
      else(0, Uk.b)() && Promise.all([jk.e(275), jk.e(320), jk.e(303)]).then((() => jk(44349))).then((kk => {
        let {
          achievementClientState: jk
        } = kk;
        jk.applyServerMessage(Rk)
      })).catch((kk => {
        console.error("Achievements message failed", kk)
      }));
      else jk.e(376).then((() => jk(55665))).then((jk => {
        let {
          handleLobbyPromoMessage: rk
        } = jk;
        rk(kk, Rk)
      })).catch((Rk => {
        console.error(`Game message ${kk} failed`, Rk)
      }));
      else Gk.l.EA("showPetUi", Rk);
      else Gk.l.EA("WorldLinkedSchematic", Rk);
      else Gk.l.EA("codeBlockRun", Rk);
      else Gk.l.EA("worldCodeCallbackActivity", Rk);
      else Gk.l.EA("refetchCode")
    }
  },
  42392: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Yk,
      g: () => Qk,
      k: () => Tk,
      n: () => ck
    });
    var rk = jk(791);
    const Yk = "Plugin|LobbyPromo|Offer",
      Qk = "Plugin|LobbyPromo|Open",
      wk = "Plugin|LobbyPromo|Close",
      Tk = "lobbyPromoShown";

    function ck(kk) {
      if (null === kk || "object" !== typeof kk) return null;
      const Rk = kk.pack;
      return (0, rk.E)(Rk) ? {
        pack: Rk
      } : null
    }
  },
  42400: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      g: () => rk,
      k: () => Tk
    });
    const rk = "Plugin|Achievements",
      Yk = 8,
      Qk = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function wk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function Tk(kk) {
      return wk(kk) && Qk.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  13260: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      g: () => wk,
      j: () => rk
    });
    const rk = "Plugin|RankBenefits|Popup",
      Yk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Qk = 32,
      wk = 4e3,
      Tk = 200;

    function ck(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const {
        benefit: Rk,
        titleKey: jk,
        textKey: rk,
        params: wk,
        lapsed: ck,
        textKeyNoPurchase: yk,
        details: Uk,
        noteKey: Ak,
        onlyWhereSold: Ck,
        limitLine: Ek
      } = kk;
      if (Gk = Rk, !Yk.includes(Gk) || "string" !== typeof jk || "string" !== typeof rk || "boolean" !== typeof ck) return null;
      var Gk;
      const Lk = {};
      if ("object" === typeof wk && null !== wk)
        for (const [Yk, Qk] of Object.entries(wk)) "string" !== typeof Qk && "number" !== typeof Qk || (Lk[Yk] = Qk);
      const Dk = Array.isArray(Uk) ? Uk.filter((kk => "string" === typeof kk)).slice(0, Qk) : [];
      return {
        benefit: Rk,
        titleKey: jk,
        textKey: rk,
        params: Lk,
        lapsed: ck,
        ..."string" === typeof yk ? {
          textKeyNoPurchase: yk
        } : {},
        ...Dk.length > 0 ? {
          details: Dk
        } : {},
        ..."string" === typeof Ak ? {
          noteKey: Ak
        } : {},
        ...!0 === Ck ? {
          onlyWhereSold: Ck
        } : {},
        ..."string" === typeof Ek && "" !== Ek ? {
          limitLine: Ek.slice(0, Tk)
        } : {}
      }
    }
  },
  42387: (kk, Rk, jk) => {
    function rk(kk) {
      return "error" === kk || "notStarted" === kk
    }
    jk.d(Rk, {
      b: () => ck,
      e: () => Tk,
      i: () => Qk,
      l: () => wk,
      m: () => rk,
      o: () => Yk
    });
    const Yk = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      Qk = "init";
    const wk = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      Tk = "worldCodeCallbackActivity",
      ck = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);