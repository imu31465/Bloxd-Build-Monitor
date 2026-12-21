export const id = 411;
export const ids = [411];
export const modules = {
  66898: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      WorldCodeAiOutOfUsage: () => Kk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1970),
      ck = jk(2782),
      yk = jk(1642),
      Uk = jk(1445),
      Ak = jk(1867),
      Ck = jk(55608),
      Ek = jk(55603),
      Gk = jk(2015),
      Lk = jk(1463),
      Dk = jk(4655);
    const bk = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(kk, Rk) {
        const jk = await Lk.userContextManager.getCurrentUserContext(),
          rk = this.unanswered.get(jk.whamm),
          Yk = (null === rk || void 0 === rk ? void 0 : rk.gems) === kk && rk.usagePointsPerGem === Rk ? rk : {
            purchaseId: crypto.randomUUID(),
            gems: kk,
            usagePointsPerGem: Rk
          };
        let Qk;
        this.unanswered.set(jk.whamm, Yk);
        try {
          Qk = await Gk.d.makeSocialApiRequest("/social/super-bot-xd/top-up", jk, Yk, {
            retries: 2
          })
        } catch (wk) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", wk), Qk = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Qk.outcome && "unreachable" !== Qk.outcome && this.unanswered.get(jk.whamm) === Yk && this.unanswered.delete(jk.whamm), Qk.outcome) {
          case "toppedUp": {
            Dk.premiumCurrencyWalletStore.refresh();
            const kk = await Ck.T.refresh({
              fresh: !0
            });
            return {
              ...Qk,
              usageLeft: null === kk ? null : (0, Ck.P)(kk)
            }
          }
          case "notEnoughGems":
            await Dk.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Ck.T.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Dk.premiumCurrencyWalletStore.refresh(), Ck.T.refresh()
        }
        return Qk
      }
    };
    var Bk = jk(55635),
      Ik = jk(2307),
      dk = jk(4277),
      lk = jk(1413);
    const Sk = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function qk(kk) {
      let {
        title: Rk,
        typedGems: jk,
        usagePointsPerGem: Yk,
        topUp: ck,
        extraButtons: yk,
        onToppedUp: Uk,
        onNotEnoughGems: Ak
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)(), Gk = (0, Dk.usePremiumCurrencyBalance)(), Lk = (0, rk.useRef)(null), [bk, Bk] = (0, rk.useState)(null === jk ? null : String(jk)), qk = null !== bk && void 0 !== bk ? bk : String(function(kk) {
        return Math.max(Ek.i, Math.min(100, null !== kk && void 0 !== kk ? kk : 100))
      }(Gk));
      (0, rk.useEffect)((() => {
        null === bk && null !== Gk && null !== Lk.current && (Lk.current.value = qk, Bk(qk))
      }), [bk, Gk, qk]);
      const [nk, Kk] = (0, rk.useState)(!1), [ak, pk] = (0, rk.useState)(null), zk = function(kk) {
        return /^\d+$/.test(kk.trim()) ? Number(kk.trim()) : 0
      }(qk), Fk = zk < Ek.i, Hk = async () => {
        if (Fk || null === Yk || nk) return;
        Kk(!0), pk(null), Bk(qk);
        const kk = await ck.buy(zk, Yk);
        switch (Kk(!1), kk.outcome) {
          case "toppedUp":
            return void Uk(kk.usageLeft);
          case "notEnoughGems":
            return void Ak(zk);
          default:
            pk(kk.outcome)
        }
      };
      return (0, lk.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, lk.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, lk.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Rk
          }), (0, lk.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Ck("superBotXdTopUp:youHave"), " ", (0, lk.jsx)(dk.g, {
              className: "WorldCodeAiGemAmount",
              amount: Gk
            })]
          })]
        }), (0, lk.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, lk.jsx)(dk.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, lk.jsx)(Ik.d, {
            domRef: Lk,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: qk,
            ariaLabel: Ck("superBotXdTopUp:gemsToSpend"),
            onValueChange: kk => {
              Bk(kk), pk(null)
            },
            onEnter: () => {
              Hk()
            }
          }), null !== Yk && (0, lk.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Ck("superBotXdTopUp:usagePreview", {
              usage: (Zk = zk * Yk, (Math.round(100 * Zk) / 100).toLocaleString())
            })
          })]
        }), (0, lk.jsx)("div", {
          className: Qk()("WorldCodeAiTopUpRule", Fk && "WorldCodeAiTopUpRule-warning"),
          children: Ck("superBotXdTopUp:rule", {
            min: Ek.i
          })
        }), null === Yk && (0, lk.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Ck("superBotXdTopUp:notSold")
        }), null !== ak && null !== Yk && (0, lk.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Ck(Sk[ak])
        }), (0, lk.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [yk, (0, lk.jsx)(Tk.j, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Fk || null === Yk,
            loading: nk,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Hk()
            },
            children: (0, lk.jsxs)("span", {
              className: Qk()("WorldCodeAiTopUpBuyLabel", nk && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Ck("superBotXdTopUp:topUp"), (0, lk.jsx)("span", {
                children: "\xb7"
              }), (0, lk.jsx)(dk.g, {
                amount: zk
              })]
            })
          })]
        })]
      });
      var Zk
    }
    var nk = jk(55659);
    jk(66903);

    function Kk(kk) {
      var Rk, jk;
      let {
        kind: Yk,
        typedGems: Ek,
        onGetHyperRank: Gk,
        onNotEnoughGems: Lk,
        onUseBotXd: Dk,
        onAskChatGpt: Ik,
        onAsk: dk
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)(), Kk = (0, Ck.W)(), {
        status: ak,
        canBuySuperRank: pk
      } = Kk, zk = null !== (Rk = null === (jk = (0, Bk.u)()) || void 0 === jk ? void 0 : jk.availability) && void 0 !== Rk ? Rk : "unavailable", Fk = "ok" === zk, Hk = null !== Ik && nk.h[zk], Zk = (0, Uk.u)(), [tk, Xk] = (0, rk.useState)(null);
      if (null !== tk) return (0, lk.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, lk.jsx)(yk.c, {
          children: Sk("superBotXdTopUp:topUpTitle")
        }), (0, lk.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, lk.jsx)(Ak.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, lk.jsx)("span", {
            children: null === tk.usageLeft ? Sk("superBotXdTopUp:doneNoCount") : Sk("superBotXdTopUp:done", {
              left: tk.usageLeft
            })
          })]
        }), (0, lk.jsx)(Tk.j, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: dk,
          children: Sk("superBotXdTopUp:ask")
        })]
      });
      const xk = (0, Ck.O)(ak, Kk),
        Jk = (kk, Rk) => (0, lk.jsx)(qk, {
          title: kk,
          typedGems: Ek,
          usagePointsPerGem: xk ? ak.usagePointsPerGem : null,
          topUp: bk,
          onToppedUp: kk => {
            Xk({
              usageLeft: kk
            })
          },
          onNotEnoughGems: Lk,
          extraButtons: Rk && Nk
        }),
        Nk = (Fk || Hk) && (0, lk.jsxs)(lk.Fragment, {
          children: [Fk && (0, lk.jsx)(Tk.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Dk,
            children: Sk("superBotXdTopUp:useBotXd")
          }), Hk && (0, lk.jsx)(Tk.e, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: Ik,
            children: Sk("superBotXdTopUp:askChatGpt")
          })]
        }),
        vk = (0, lk.jsxs)(Tk.t, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Gk,
          children: [(0, lk.jsx)(ck.e, {}), " ", Sk("homePage:getHyperRank")]
        }),
        fk = "outOfUsage" === Yk && !1 === (null === ak || void 0 === ak ? void 0 : ak.isSuper) && !0 === pk,
        ik = fk && xk,
        Vk = null !== ak && void 0 !== ak && ak.isSuper ? (0, Ck.L)(ak.resetsAt, Date.now()) : null;
      return (0, lk.jsxs)("div", {
        className: Qk()("WorldCodeAiOutOfUsage", ik && !Zk && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, lk.jsx)(yk.c, {
          children: Sk("topUp" === Yk ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), fk && (0, lk.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Sk("noUsageLeft" === ak.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), fk && Zk && (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [vk, (0, lk.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Sk("superBotXdTopUp:hyperRankPitch")
            })]
          }), ik && (0, lk.jsxs)(lk.Fragment, {
            children: [(0, lk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Sk("superBotXdTopUp:or")
            }), Jk(Sk("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), fk && !Zk && (0, lk.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, lk.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, lk.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, lk.jsx)(ck.e, {}), " ", Sk("homePage:hyperRank")]
            }), (0, lk.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Sk("superBotXdTopUp:hyperRankPitch")
            }), (0, lk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: vk
            })]
          }), ik && (0, lk.jsxs)(lk.Fragment, {
            children: [(0, lk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Sk("superBotXdTopUp:or")
            }), (0, lk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Jk(Sk("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), fk && Nk && (0, lk.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: Nk
        }), "topUp" === Yk && Jk(Sk("superBotXdTopUp:superGems"), !1), !fk && "outOfUsage" === Yk && (0, lk.jsxs)(lk.Fragment, {
          children: [(0, lk.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, lk.jsx)(Ak.e, {
              name: "hourglass"
            }), (0, lk.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, lk.jsx)("b", {
                children: Sk(null !== ak && void 0 !== ak && ak.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Vk && (0, lk.jsx)("span", {
                children: Vk
              })]
            })]
          }), Jk(Sk("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66903: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);