export const id = 269;
export const ids = [269];
export const modules = {
  43027: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      h: () => Jk,
      i: () => Yk,
      k: () => ik,
      m: () => dk,
      p: () => Qk,
      r: () => wk,
      v: () => Kk
    });
    var Xk = Ck(7623);
    let Sk = !1;
    const Tk = new Set;

    function wk(kk) {
      if (kk !== Sk) {
        Sk = kk;
        for (const kk of Tk) kk()
      }
    }

    function ik(kk) {
      return Tk.add(kk), () => {
        Tk.delete(kk)
      }
    }

    function Gk() {
      return Sk
    }
    const Vk = new Set;

    function Yk() {
      for (const kk of Vk) kk()
    }

    function dk(kk) {
      return Vk.add(kk), () => {
        Vk.delete(kk)
      }
    }
    let uk = null;

    function Kk(kk) {
      uk = kk
    }

    function Qk() {
      null !== uk ? uk() : console.warn("Chat button tapped with no chat box mounted")
    }

    function Jk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Sk || (0, Xk.j)(kk)
    }
  },
  42969: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      e: () => Tk
    });
    let Xk = [];

    function Sk(kk) {
      Xk.push(kk)
    }

    function Tk() {
      for (let ek = 0; ek < Xk.length; ek++) try {
        Xk[ek]()
      } catch (kk) {
        console.error("Error in a game reset callback:", kk)
      }
      Xk = []
    }
  },
  43188: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Ak,
      g: () => ck,
      j: () => Pk,
      l: () => xk
    });
    var Xk = Ck(43196),
      Sk = Ck(43198);
    const Tk = "Plugin|SeasonPass|RewardsCredited",
      wk = 40;
    const ik = "Plugin|CreatorPurchases";
    var Gk = Ck(14337),
      Vk = Ck(43201),
      Yk = Ck(4988),
      dk = Ck(2756),
      uk = Ck(1808),
      Kk = Ck(42969),
      Qk = Ck(26);
    let Jk = null;

    function Pk(kk) {
      Jk = kk
    }

    function xk() {
      const kk = Jk;
      return Jk = null, kk
    }

    function ck(kk) {
      return "refetchCode" === kk || kk === Xk.f || kk === Xk.b || "devDownloadJson" === kk || kk.startsWith("Plugin")
    }

    function Ak(kk, ek) {
      if ("refetchCode" !== kk)
        if (kk !== Xk.f)
          if (kk !== Xk.b)
            if ("Plugin|WorldBuilder|WorldLinked" !== kk)
              if ("Plugin|MobAiPlugin|ShowPetUi" !== kk)
                if (kk !== Sk.e && kk !== Sk.g && kk !== Sk.d)
                  if (kk !== Vk.d)
                    if (kk !== Tk) {
                      if (kk === ik) {
                        if (null === (0, uk.c)().websocketUrl) return;
                        let Xk = !1;
                        return (0, Kk.b)((() => {
                          Xk = !0
                        })), void Promise.all([Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(176)]).then((() => Ck(55749))).then((kk => {
                          let {
                            onCreatorPurchaseGameMessage: Ck
                          } = kk;
                          Xk || Ck(ek)
                        })).catch((Ck => {
                          console.error(`Game message ${kk} failed`, Ck);
                          const Sk = ek;
                          Xk || "prompt" !== Sk.cpMsg || dk.gameBridge.send("answerCreatorPurchase", {
                            Ww: Sk.cpPromptId,
                            accepted: !1,
                            Hw: 0
                          })
                        }))
                      }
                      if (kk !== Gk.j) Promise.all([Ck.e(155), Ck.e(148), Ck.e(146)]).then((() => Ck(55753))).then((Ck => {
                        let {
                          runClientGameMessage: Xk
                        } = Ck;
                        Xk(kk, ek)
                      })).catch((ek => {
                        console.error(`Game message ${kk} failed`, ek)
                      }));
                      else {
                        const Xk = (0, Gk.e)(ek);
                        if (null === Xk) return;
                        Ck.e(267).then((() => Ck(14327))).then((kk => {
                          let {
                            openRankBenefitPopup: ek
                          } = kk;
                          ek(Xk)
                        })).catch((ek => {
                          console.error(`Game message ${kk} failed`, ek)
                        }))
                      }
                    } else {
                      const Xk = function(kk) {
                        if (!Array.isArray(kk)) return null;
                        const ek = kk.filter((kk => "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.name) && "number" === typeof(null === kk || void 0 === kk ? void 0 : kk.amount))).slice(0, wk).map((kk => {
                          let {
                            name: ek,
                            amount: Ck
                          } = kk;
                          return {
                            name: ek,
                            amount: Ck
                          }
                        }));
                        return ek.length > 0 ? ek : null
                      }(ek);
                      if (null === Xk) return;
                      Ck.e(371).then((() => Ck(55742))).then((kk => {
                        let {
                          openSeasonPassRewardsCreditedPopup: ek
                        } = kk;
                        ek(Xk)
                      })).catch((ek => {
                        console.error(`Game message ${kk} failed`, ek)
                      }))
                    }
      else(0, Yk.d)() && Promise.all([Ck.e(319), Ck.e(314), Ck.e(296)]).then((() => Ck(45155))).then((kk => {
        let {
          achievementClientState: Ck
        } = kk;
        Ck.applyServerMessage(ek)
      })).catch((kk => {
        console.error("Achievements message failed", kk)
      }));
      else Ck.e(370).then((() => Ck(55736))).then((Ck => {
        let {
          handleLobbyPromoMessage: Xk
        } = Ck;
        Xk(kk, ek)
      })).catch((ek => {
        console.error(`Game message ${kk} failed`, ek)
      }));
      else Qk.k.Xd("showPetUi", ek);
      else Qk.k.Xd("WorldLinkedSchematic", ek);
      else Qk.k.Xd("codeBlockRun", ek);
      else Qk.k.Xd("worldCodeCallbackActivity", ek);
      else Qk.k.Xd("refetchCode")
    }
  },
  43198: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => Sk,
      g: () => Tk,
      k: () => ik,
      m: () => Gk
    });
    var Xk = Ck(758);
    const Sk = "Plugin|LobbyPromo|Offer",
      Tk = "Plugin|LobbyPromo|Open",
      wk = "Plugin|LobbyPromo|Close",
      ik = "lobbyPromoShown";

    function Gk(kk) {
      if (null === kk || "object" !== typeof kk) return null;
      const ek = kk.pack;
      return (0, Xk.C)(ek) ? {
        pack: ek
      } : null
    }
  },
  43201: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      d: () => Xk,
      e: () => ik
    });
    const Xk = "Plugin|Achievements",
      Sk = 8,
      Tk = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function wk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function ik(kk) {
      return wk(kk) && Tk.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  14337: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => wk,
      j: () => Xk
    });
    const Xk = "Plugin|RankBenefits|Popup",
      Sk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Tk = 32,
      wk = 4e3,
      ik = 200;

    function Gk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const {
        benefit: ek,
        titleKey: Ck,
        textKey: Xk,
        params: wk,
        lapsed: Gk,
        textKeyNoPurchase: Vk,
        details: Yk,
        noteKey: dk,
        onlyWhereSold: uk,
        limitLine: Kk
      } = kk;
      if (Qk = ek, !Sk.includes(Qk) || "string" !== typeof Ck || "string" !== typeof Xk || "boolean" !== typeof Gk) return null;
      var Qk;
      const Jk = {};
      if ("object" === typeof wk && null !== wk)
        for (const [Sk, Tk] of Object.entries(wk)) "string" !== typeof Tk && "number" !== typeof Tk || (Jk[Sk] = Tk);
      const Pk = Array.isArray(Yk) ? Yk.filter((kk => "string" === typeof kk)).slice(0, Tk) : [];
      return {
        benefit: ek,
        titleKey: Ck,
        textKey: Xk,
        params: Jk,
        lapsed: Gk,
        ..."string" === typeof Vk ? {
          textKeyNoPurchase: Vk
        } : {},
        ...Pk.length > 0 ? {
          details: Pk
        } : {},
        ..."string" === typeof dk ? {
          noteKey: dk
        } : {},
        ...!0 === uk ? {
          onlyWhereSold: uk
        } : {},
        ..."string" === typeof Kk && "" !== Kk ? {
          limitLine: Kk.slice(0, ik)
        } : {}
      }
    }
  },
  43196: (kk, ek, Ck) => {
    function Xk(kk) {
      return "error" === kk || "notStarted" === kk
    }
    Ck.d(ek, {
      b: () => Gk,
      f: () => ik,
      g: () => Tk,
      k: () => wk,
      l: () => Xk,
      o: () => Sk
    });
    const Sk = {
        logs: "worldCodeLogsInChat",
        errors: "worldCodeErrorsInChat"
      },
      Tk = "init";
    const wk = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
      ik = "worldCodeCallbackActivity",
      Gk = "codeBlockRun"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);