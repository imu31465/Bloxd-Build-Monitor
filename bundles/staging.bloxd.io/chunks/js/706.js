export const id = 706;
export const ids = [706];
export const modules = {
  67325: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      WorldCodeAiOutOfUsage: () => Ws
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1467),
      gs = qs(1785),
      vs = qs(2522),
      Fs = qs(1359),
      zs = qs(1713),
      Xs = qs(56360),
      ds = qs(56358),
      os = qs(1831),
      Bs = qs(1377),
      Os = qs(4068);
    const is = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ss, Ms) {
        const qs = await Bs.userContextManager.getCurrentUserContext(),
          Ps = this.unanswered.get(qs.whamm),
          as = (null === Ps || void 0 === Ps ? void 0 : Ps.gems) === ss && Ps.usagePointsPerGem === Ms ? Ps : {
            purchaseId: crypto.randomUUID(),
            gems: ss,
            usagePointsPerGem: Ms
          };
        let Ys;
        this.unanswered.set(qs.whamm, as);
        try {
          Ys = await os.e.makeSocialApiRequest("/social/super-bot-xd/top-up", qs, as, {
            retries: 2
          })
        } catch (bs) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", bs), Ys = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Ys.outcome && "unreachable" !== Ys.outcome && this.unanswered.get(qs.whamm) === as && this.unanswered.delete(qs.whamm), Ys.outcome) {
          case "toppedUp": {
            Os.premiumCurrencyWalletStore.refresh();
            const ss = await Xs.N.refresh({
              fresh: !0
            });
            return {
              ...Ys,
              usageLeft: null === ss ? null : (0, Xs.M)(ss)
            }
          }
          case "notEnoughGems":
            await Os.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Xs.N.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Os.premiumCurrencyWalletStore.refresh(), Xs.N.refresh()
        }
        return Ys
      }
    };
    var Ds = qs(56388),
      ts = qs(2052),
      Gs = qs(3769),
      Zs = qs(1552);
    const Us = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Qs(ss) {
      let {
        title: Ms,
        typedGems: qs,
        usagePointsPerGem: as,
        topUp: vs,
        extraButton: Fs,
        onToppedUp: zs,
        onNotEnoughGems: Xs
      } = ss;
      const {
        t: os
      } = (0, bs.H)(), Bs = (0, Os.usePremiumCurrencyBalance)(), is = (0, Ps.useRef)(null), [Ds, Qs] = (0, Ps.useState)(null === qs ? null : String(qs)), Ws = null !== Ds && void 0 !== Ds ? Ds : String(function(ss) {
        return Math.max(ds.k, Math.min(100, null !== ss && void 0 !== ss ? ss : 100))
      }(Bs));
      (0, Ps.useEffect)((() => {
        null === Ds && null !== Bs && null !== is.current && (is.current.value = Ws, Qs(Ws))
      }), [Ds, Bs, Ws]);
      const [Es, cs] = (0, Ps.useState)(!1), [Ss, ps] = (0, Ps.useState)(null), Hs = function(ss) {
        return /^\d+$/.test(ss.trim()) ? Number(ss.trim()) : 0
      }(Ws), Ks = Hs < ds.k, ns = async () => {
        if (Ks || null === as || Es) return;
        cs(!0), ps(null), Qs(Ws);
        const ss = await vs.buy(Hs, as);
        switch (cs(!1), ss.outcome) {
          case "toppedUp":
            return void zs(ss.usageLeft);
          case "notEnoughGems":
            return void Xs(Hs);
          default:
            ps(ss.outcome)
        }
      };
      return (0, Zs.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Zs.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Zs.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Ms
          }), (0, Zs.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [os("superBotXdTopUp:youHave"), " ", (0, Zs.jsx)(Gs.e, {
              className: "WorldCodeAiGemAmount",
              amount: Bs
            })]
          })]
        }), (0, Zs.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Zs.jsx)(Gs.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Zs.jsx)(ts.e, {
            domRef: is,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Ws,
            ariaLabel: os("superBotXdTopUp:gemsToSpend"),
            onValueChange: ss => {
              Qs(ss), ps(null)
            },
            onEnter: () => {
              ns()
            }
          }), null !== as && (0, Zs.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: os("superBotXdTopUp:usagePreview", {
              usage: (Is = Hs * as, (Math.round(100 * Is) / 100).toLocaleString())
            })
          })]
        }), (0, Zs.jsx)("div", {
          className: Ys()("WorldCodeAiTopUpRule", Ks && "WorldCodeAiTopUpRule-warning"),
          children: os("superBotXdTopUp:rule", {
            min: ds.k
          })
        }), null === as && (0, Zs.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: os("superBotXdTopUp:notSold")
        }), null !== Ss && null !== as && (0, Zs.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: os(Us[Ss])
        }), (0, Zs.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Fs, (0, Zs.jsx)(gs.j, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Ks || null === as,
            loading: Es,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              ns()
            },
            children: (0, Zs.jsxs)("span", {
              className: Ys()("WorldCodeAiTopUpBuyLabel", Es && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [os("superBotXdTopUp:topUp"), (0, Zs.jsx)("span", {
                children: "\xb7"
              }), (0, Zs.jsx)(Gs.e, {
                amount: Hs
              })]
            })
          })]
        })]
      });
      var Is
    }
    qs(67328);

    function Ws(ss) {
      var Ms;
      let {
        kind: qs,
        typedGems: as,
        onGetHyperRank: ds,
        onNotEnoughGems: os,
        onUseBotXd: Bs,
        onAsk: Os
      } = ss;
      const {
        t: ts
      } = (0, bs.H)(), Gs = (0, Xs.P)(), {
        status: Us,
        canBuySuperRank: Ws
      } = Gs, Es = "ok" === (null === (Ms = (0, Ds.w)()) || void 0 === Ms ? void 0 : Ms.availability), cs = (0, Fs.j)(), [Ss, ps] = (0, Ps.useState)(null);
      if (null !== Ss) return (0, Zs.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Zs.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Zs.jsx)(zs.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Zs.jsx)("span", {
            children: null === Ss.usageLeft ? ts("superBotXdTopUp:doneNoCount") : ts("superBotXdTopUp:done", {
              left: Ss.usageLeft
            })
          })]
        }), (0, Zs.jsx)(gs.j, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Os,
          children: ts("superBotXdTopUp:ask")
        })]
      });
      const Hs = (0, Xs.J)(Us, Gs),
        Ks = (ss, Ms) => (0, Zs.jsx)(Qs, {
          title: ss,
          typedGems: as,
          usagePointsPerGem: Hs ? Us.usagePointsPerGem : null,
          topUp: is,
          onToppedUp: ss => {
            ps({
              usageLeft: ss
            })
          },
          onNotEnoughGems: os,
          extraButton: Ms && ns
        }),
        ns = Es && (0, Zs.jsx)(gs.d, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: Bs,
          children: ts("superBotXdTopUp:useBotXd")
        }),
        Is = (0, Zs.jsxs)(gs.s, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: ds,
          children: [(0, Zs.jsx)(vs.b, {}), " ", ts("homePage:getHyperRank")]
        }),
        ks = "outOfUsage" === qs && !1 === (null === Us || void 0 === Us ? void 0 : Us.isSuper) && !0 === Ws,
        xs = ks && Hs,
        Ls = null !== Us && void 0 !== Us && Us.isSuper ? (0, Xs.G)(Us.resetsAt, Date.now()) : null;
      return (0, Zs.jsxs)("div", {
        className: Ys()("WorldCodeAiOutOfUsage", xs && !cs && "WorldCodeAiOutOfUsage-columns"),
        children: [ks && (0, Zs.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: ts("noUsageLeft" === Us.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), ks && cs && (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Is, (0, Zs.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ts("superBotXdTopUp:hyperRankPitch")
            })]
          }), xs && (0, Zs.jsxs)(Zs.Fragment, {
            children: [(0, Zs.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: ts("superBotXdTopUp:or")
            }), Ks(ts("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), ks && !cs && (0, Zs.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Zs.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Zs.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Zs.jsx)(vs.b, {}), " ", ts("homePage:hyperRank")]
            }), (0, Zs.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ts("superBotXdTopUp:hyperRankPitch")
            }), (0, Zs.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Is
            })]
          }), xs && (0, Zs.jsxs)(Zs.Fragment, {
            children: [(0, Zs.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: ts("superBotXdTopUp:or")
            }), (0, Zs.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Ks(ts("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), ks && Es && (0, Zs.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: ns
        }), "topUp" === qs && Ks(ts("superBotXdTopUp:topUpTitle"), !1), !ks && "outOfUsage" === qs && (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: ts("superBotXdTopUp:outOfUsageTitle")
          }), (0, Zs.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Zs.jsx)(zs.c, {
              name: "hourglass"
            }), (0, Zs.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Zs.jsx)("b", {
                children: ts(null !== Us && void 0 !== Us && Us.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Ls && (0, Zs.jsx)("span", {
                children: Ls
              })]
            })]
          }), Ks(ts("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67328: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);