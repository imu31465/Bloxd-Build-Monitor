export const id = 396;
export const ids = [396];
export const modules = {
  66967: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      WorldCodeAiOutOfUsage: () => nk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(2007),
      Gk = Ck(2959),
      Vk = Ck(1618),
      Yk = Ck(1411),
      dk = Ck(1917),
      uk = Ck(55681),
      Kk = Ck(55677),
      Qk = Ck(2058),
      Jk = Ck(1420),
      Pk = Ck(5246);
    const xk = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(kk, ek) {
        const Ck = await Jk.userContextManager.getCurrentUserContext(),
          Xk = this.unanswered.get(Ck.whamm),
          Sk = (null === Xk || void 0 === Xk ? void 0 : Xk.gems) === kk && Xk.usagePointsPerGem === ek ? Xk : {
            purchaseId: crypto.randomUUID(),
            gems: kk,
            usagePointsPerGem: ek
          };
        let Tk;
        this.unanswered.set(Ck.whamm, Sk);
        try {
          Tk = await Qk.c.makeSocialApiRequest("/social/super-bot-xd/top-up", Ck, Sk, {
            retries: 2
          })
        } catch (wk) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", wk), Tk = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Tk.outcome && "unreachable" !== Tk.outcome && this.unanswered.get(Ck.whamm) === Sk && this.unanswered.delete(Ck.whamm), Tk.outcome) {
          case "toppedUp": {
            Pk.premiumCurrencyWalletStore.refresh();
            const kk = await uk.V.refresh({
              fresh: !0
            });
            return {
              ...Tk,
              usageLeft: null === kk ? null : (0, uk.T)(kk)
            }
          }
          case "notEnoughGems":
            await Pk.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await uk.V.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Pk.premiumCurrencyWalletStore.refresh(), uk.V.refresh()
        }
        return Tk
      }
    };
    var ck = Ck(55714),
      Ak = Ck(2391),
      yk = Ck(4702),
      Uk = Ck(1402);
    const Rk = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function lk(kk) {
      let {
        title: ek,
        typedGems: Ck,
        usagePointsPerGem: Sk,
        topUp: Gk,
        extraButtons: Vk,
        onToppedUp: Yk,
        onNotEnoughGems: dk
      } = kk;
      const {
        t: uk
      } = (0, wk.D)(), Qk = (0, Pk.usePremiumCurrencyBalance)(!0), Jk = (0, Xk.useRef)(null), [xk, ck] = (0, Xk.useState)(null === Ck ? null : String(Ck)), lk = null !== xk && void 0 !== xk ? xk : String(function(kk) {
        return Math.max(Kk.m, Math.min(100, null !== kk && void 0 !== kk ? kk : 100))
      }(Qk));
      (0, Xk.useEffect)((() => {
        null === xk && null !== Qk && null !== Jk.current && (Jk.current.value = lk, ck(lk))
      }), [xk, Qk, lk]);
      const [pk, nk] = (0, Xk.useState)(!1), [fk, Zk] = (0, Xk.useState)(null), ak = function(kk) {
        return /^\d+$/.test(kk.trim()) ? Number(kk.trim()) : 0
      }(lk), qk = ak < Kk.m, bk = async () => {
        if (qk || null === Sk || pk) return;
        nk(!0), Zk(null), ck(lk);
        const kk = await Gk.buy(ak, Sk);
        switch (nk(!1), kk.outcome) {
          case "toppedUp":
            return void Yk(kk.usageLeft);
          case "notEnoughGems":
            return void dk(ak);
          default:
            Zk(kk.outcome)
        }
      };
      return (0, Uk.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Uk.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Uk.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: ek
          }), (0, Uk.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [uk("superBotXdTopUp:youHave"), " ", (0, Uk.jsx)(yk.e, {
              className: "WorldCodeAiGemAmount",
              amount: Qk
            })]
          })]
        }), (0, Uk.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Uk.jsx)(yk.f, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Uk.jsx)(Ak.c, {
            domRef: Jk,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: lk,
            ariaLabel: uk("superBotXdTopUp:gemsToSpend"),
            onValueChange: kk => {
              ck(kk), Zk(null)
            },
            onEnter: () => {
              bk()
            }
          }), null !== Sk && (0, Uk.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: uk("superBotXdTopUp:usagePreview", {
              usage: (rk = ak * Sk, (Math.round(100 * rk) / 100).toLocaleString())
            })
          })]
        }), (0, Uk.jsx)("div", {
          className: Tk()("WorldCodeAiTopUpRule", qk && "WorldCodeAiTopUpRule-warning"),
          children: uk("superBotXdTopUp:rule", {
            min: Kk.m
          })
        }), null === Sk && (0, Uk.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: uk("superBotXdTopUp:notSold")
        }), null !== fk && null !== Sk && (0, Uk.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: uk(Rk[fk])
        }), (0, Uk.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Vk, (0, Uk.jsx)(ik.i, {
            className: "WorldCodeAiTopUpBuy",
            disabled: qk || null === Sk,
            loading: pk,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              bk()
            },
            children: (0, Uk.jsxs)("span", {
              className: Tk()("WorldCodeAiTopUpBuyLabel", pk && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [uk("superBotXdTopUp:topUp"), (0, Uk.jsx)("span", {
                children: "\xb7"
              }), (0, Uk.jsx)(yk.e, {
                amount: ak
              })]
            })
          })]
        })]
      });
      var rk
    }
    var pk = Ck(55729);
    Ck(66976);

    function nk(kk) {
      var ek, Ck;
      let {
        kind: Sk,
        typedGems: Kk,
        onGetHyperRank: Qk,
        onNotEnoughGems: Jk,
        onUseBotXd: Pk,
        onAskChatGpt: Ak,
        onAsk: yk
      } = kk;
      const {
        t: Rk
      } = (0, wk.D)(), nk = (0, uk.W)(), {
        status: fk,
        canBuySuperRank: Zk
      } = nk, ak = null !== (ek = null === (Ck = (0, ck.o)()) || void 0 === Ck ? void 0 : Ck.availability) && void 0 !== ek ? ek : "unavailable", qk = "ok" === ak, bk = null !== Ak && pk.k[ak], rk = (0, Yk.s)(), [Mk, jk] = (0, Xk.useState)(null);
      if (null !== Mk) return (0, Uk.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Uk.jsx)(Vk.c, {
          children: Rk("superBotXdTopUp:topUpTitle")
        }), (0, Uk.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Uk.jsx)(dk.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Uk.jsx)("span", {
            children: null === Mk.usageLeft ? Rk("superBotXdTopUp:doneNoCount") : Rk("superBotXdTopUp:done", {
              left: Mk.usageLeft
            })
          })]
        }), (0, Uk.jsx)(ik.i, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: yk,
          children: Rk("superBotXdTopUp:ask")
        })]
      });
      const Lk = (0, uk.P)(fk, nk),
        zk = (kk, ek) => (0, Uk.jsx)(lk, {
          title: kk,
          typedGems: Kk,
          usagePointsPerGem: Lk ? fk.usagePointsPerGem : null,
          topUp: xk,
          onToppedUp: kk => {
            jk({
              usageLeft: kk
            })
          },
          onNotEnoughGems: Jk,
          extraButtons: ek && hk
        }),
        hk = (qk || bk) && (0, Uk.jsxs)(Uk.Fragment, {
          children: [qk && (0, Uk.jsx)(ik.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Pk,
            children: Rk("superBotXdTopUp:useBotXd")
          }), bk && (0, Uk.jsx)(ik.g, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: Ak,
            children: Rk("superBotXdTopUp:askChatGpt")
          })]
        }),
        Dk = (0, Uk.jsxs)(ik.o, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Qk,
          children: [(0, Uk.jsx)(Gk.d, {}), " ", Rk("homePage:getHyperRank")]
        }),
        Ek = "outOfUsage" === Sk && !1 === (null === fk || void 0 === fk ? void 0 : fk.isSuper) && !0 === Zk,
        sk = Ek && Lk,
        Ik = null !== fk && void 0 !== fk && fk.isSuper ? (0, uk.L)(fk.resetsAt, Date.now()) : null;
      return (0, Uk.jsxs)("div", {
        className: Tk()("WorldCodeAiOutOfUsage", sk && !rk && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Uk.jsx)(Vk.c, {
          children: Rk("topUp" === Sk ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), Ek && (0, Uk.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Rk("noUsageLeft" === fk.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Ek && rk && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Dk, (0, Uk.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Rk("superBotXdTopUp:hyperRankPitch")
            })]
          }), sk && (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Rk("superBotXdTopUp:or")
            }), zk(Rk("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Ek && !rk && (0, Uk.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Uk.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Uk.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Uk.jsx)(Gk.d, {}), " ", Rk("homePage:hyperRank")]
            }), (0, Uk.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Rk("superBotXdTopUp:hyperRankPitch")
            }), (0, Uk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Dk
            })]
          }), sk && (0, Uk.jsxs)(Uk.Fragment, {
            children: [(0, Uk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Rk("superBotXdTopUp:or")
            }), (0, Uk.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: zk(Rk("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Ek && hk && (0, Uk.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: hk
        }), "topUp" === Sk && zk(Rk("superBotXdTopUp:superGems"), !1), !Ek && "outOfUsage" === Sk && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Uk.jsx)(dk.c, {
              name: "hourglass"
            }), (0, Uk.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Uk.jsx)("b", {
                children: Rk(null !== fk && void 0 !== fk && fk.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Ik && (0, Uk.jsx)("span", {
                children: Ik
              })]
            })]
          }), zk(Rk("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66976: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);