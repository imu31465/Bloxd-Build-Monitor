export const id = 720;
export const ids = [720];
export const modules = {
  68263: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      WorldCodeAiOutOfUsage: () => Ds
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1389),
      Ks = Gs(1733),
      bs = Gs(2467),
      os = Gs(1307),
      Zs = Gs(1656),
      Us = Gs(57321),
      Ps = Gs(57319),
      xs = Gs(1798),
      qs = Gs(1315),
      ks = Gs(4230);
    const Qs = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ss, ws) {
        const Gs = await qs.userContextManager.getCurrentUserContext(),
          us = this.unanswered.get(Gs.whamm),
          ns = (null === us || void 0 === us ? void 0 : us.gems) === ss && us.usagePointsPerGem === ws ? us : {
            purchaseId: crypto.randomUUID(),
            gems: ss,
            usagePointsPerGem: ws
          };
        let cs;
        this.unanswered.set(Gs.whamm, ns);
        try {
          cs = await xs.e.makeSocialApiRequest("/social/super-bot-xd/top-up", Gs, ns, {
            retries: 2
          })
        } catch (Es) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Es), cs = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== cs.outcome && "unreachable" !== cs.outcome && this.unanswered.get(Gs.whamm) === ns && this.unanswered.delete(Gs.whamm), cs.outcome) {
          case "toppedUp": {
            ks.premiumCurrencyWalletStore.refresh();
            const ss = await Us.Q.refresh({
              fresh: !0
            });
            return {
              ...cs,
              usageLeft: null === ss ? null : (0, Us.N)(ss)
            }
          }
          case "notEnoughGems":
            await ks.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Us.Q.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            ks.premiumCurrencyWalletStore.refresh(), Us.Q.refresh()
        }
        return cs
      }
    };
    var Ms = Gs(57348),
      ls = Gs(2034),
      Cs = Gs(3850),
      ms = Gs(1481);
    const gs = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function rs(ss) {
      let {
        title: ws,
        typedGems: Gs,
        usagePointsPerGem: ns,
        topUp: bs,
        extraButton: os,
        onToppedUp: Zs,
        onNotEnoughGems: Us
      } = ss;
      const {
        t: xs
      } = (0, Es.B)(), qs = (0, ks.usePremiumCurrencyBalance)(), Qs = (0, us.useRef)(null), [Ms, rs] = (0, us.useState)(null === Gs ? null : String(Gs)), Ds = null !== Ms && void 0 !== Ms ? Ms : String(function(ss) {
        return Math.max(Ps.l, Math.min(100, null !== ss && void 0 !== ss ? ss : 100))
      }(qs));
      (0, us.useEffect)((() => {
        null === Ms && null !== qs && null !== Qs.current && (Qs.current.value = Ds, rs(Ds))
      }), [Ms, qs, Ds]);
      const [ys, Fs] = (0, us.useState)(!1), [zs, Os] = (0, us.useState)(null), Is = function(ss) {
        return /^\d+$/.test(ss.trim()) ? Number(ss.trim()) : 0
      }(Ds), es = Is < Ps.l, Bs = async () => {
        if (es || null === ns || ys) return;
        Fs(!0), Os(null), rs(Ds);
        const ss = await bs.buy(Is, ns);
        switch (Fs(!1), ss.outcome) {
          case "toppedUp":
            return void Zs(ss.usageLeft);
          case "notEnoughGems":
            return void Us(Is);
          default:
            Os(ss.outcome)
        }
      };
      return (0, ms.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, ms.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, ms.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: ws
          }), (0, ms.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [xs("superBotXdTopUp:youHave"), " ", (0, ms.jsx)(Cs.d, {
              className: "WorldCodeAiGemAmount",
              amount: qs
            })]
          })]
        }), (0, ms.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, ms.jsx)(Cs.e, {
            className: "WorldCodeAiTopUpGem"
          }), (0, ms.jsx)(ls.c, {
            domRef: Qs,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Ds,
            ariaLabel: xs("superBotXdTopUp:gemsToSpend"),
            onValueChange: ss => {
              rs(ss), Os(null)
            },
            onEnter: () => {
              Bs()
            }
          }), null !== ns && (0, ms.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: xs("superBotXdTopUp:usagePreview", {
              usage: (Hs = Is * ns, (Math.round(100 * Hs) / 100).toLocaleString())
            })
          })]
        }), (0, ms.jsx)("div", {
          className: cs()("WorldCodeAiTopUpRule", es && "WorldCodeAiTopUpRule-warning"),
          children: xs("superBotXdTopUp:rule", {
            min: Ps.l
          })
        }), null === ns && (0, ms.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: xs("superBotXdTopUp:notSold")
        }), null !== zs && null !== ns && (0, ms.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: xs(gs[zs])
        }), (0, ms.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [os, (0, ms.jsx)(Ks.q, {
            className: "WorldCodeAiTopUpBuy",
            disabled: es || null === ns,
            loading: ys,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Bs()
            },
            children: (0, ms.jsxs)("span", {
              className: cs()("WorldCodeAiTopUpBuyLabel", ys && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [xs("superBotXdTopUp:topUp"), (0, ms.jsx)("span", {
                children: "\xb7"
              }), (0, ms.jsx)(Cs.d, {
                amount: Is
              })]
            })
          })]
        })]
      });
      var Hs
    }
    Gs(68272);

    function Ds(ss) {
      var ws;
      let {
        kind: Gs,
        typedGems: ns,
        onGetHyperRank: Ps,
        onNotEnoughGems: xs,
        onUseBotXd: qs,
        onAsk: ks
      } = ss;
      const {
        t: ls
      } = (0, Es.B)(), Cs = (0, Us.T)(), {
        status: gs,
        canBuySuperRank: Ds
      } = Cs, ys = "ok" === (null === (ws = (0, Ms.w)()) || void 0 === ws ? void 0 : ws.availability), Fs = (0, os.m)(), [zs, Os] = (0, us.useState)(null);
      if (null !== zs) return (0, ms.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, ms.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, ms.jsx)(Zs.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, ms.jsx)("span", {
            children: null === zs.usageLeft ? ls("superBotXdTopUp:doneNoCount") : ls("superBotXdTopUp:done", {
              left: zs.usageLeft
            })
          })]
        }), (0, ms.jsx)(Ks.q, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: ks,
          children: ls("superBotXdTopUp:ask")
        })]
      });
      const Is = (0, Us.M)(gs, Cs),
        es = (ss, ws) => (0, ms.jsx)(rs, {
          title: ss,
          typedGems: ns,
          usagePointsPerGem: Is ? gs.usagePointsPerGem : null,
          topUp: Qs,
          onToppedUp: ss => {
            Os({
              usageLeft: ss
            })
          },
          onNotEnoughGems: xs,
          extraButton: ws && Bs
        }),
        Bs = ys && (0, ms.jsx)(Ks.k, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: qs,
          children: ls("superBotXdTopUp:useBotXd")
        }),
        Hs = (0, ms.jsxs)(Ks.w, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Ps,
          children: [(0, ms.jsx)(bs.d, {}), " ", ls("homePage:getHyperRank")]
        }),
        Ts = "outOfUsage" === Gs && !1 === (null === gs || void 0 === gs ? void 0 : gs.isSuper) && !0 === Ds,
        hs = Ts && Is,
        Ss = null !== gs && void 0 !== gs && gs.isSuper ? (0, Us.K)(gs.resetsAt, Date.now()) : null;
      return (0, ms.jsxs)("div", {
        className: cs()("WorldCodeAiOutOfUsage", hs && !Fs && "WorldCodeAiOutOfUsage-columns"),
        children: [Ts && (0, ms.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: ls("noUsageLeft" === gs.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Ts && Fs && (0, ms.jsxs)(ms.Fragment, {
          children: [(0, ms.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Hs, (0, ms.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ls("superBotXdTopUp:hyperRankPitch")
            })]
          }), hs && (0, ms.jsxs)(ms.Fragment, {
            children: [(0, ms.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: ls("superBotXdTopUp:or")
            }), es(ls("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Ts && !Fs && (0, ms.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, ms.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, ms.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, ms.jsx)(bs.d, {}), " ", ls("homePage:hyperRank")]
            }), (0, ms.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ls("superBotXdTopUp:hyperRankPitch")
            }), (0, ms.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Hs
            })]
          }), hs && (0, ms.jsxs)(ms.Fragment, {
            children: [(0, ms.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: ls("superBotXdTopUp:or")
            }), (0, ms.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: es(ls("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Ts && ys && (0, ms.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: Bs
        }), "topUp" === Gs && es(ls("superBotXdTopUp:topUpTitle"), !1), !Ts && "outOfUsage" === Gs && (0, ms.jsxs)(ms.Fragment, {
          children: [(0, ms.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: ls("superBotXdTopUp:outOfUsageTitle")
          }), (0, ms.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, ms.jsx)(Zs.e, {
              name: "hourglass"
            }), (0, ms.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, ms.jsx)("b", {
                children: ls(null !== gs && void 0 !== gs && gs.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Ss && (0, ms.jsx)("span", {
                children: Ss
              })]
            })]
          }), es(ls("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  68272: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);