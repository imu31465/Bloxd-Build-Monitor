export const id = 707;
export const ids = [707];
export const modules = {
  67219: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      WorldCodeAiOutOfUsage: () => Rs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1418),
      Xs = xs(1774),
      rs = xs(2515),
      Es = xs(1325),
      qs = xs(1676),
      Ns = xs(56349),
      Ks = xs(56347),
      ws = xs(1831),
      Ls = xs(1339),
      Vs = xs(4095);
    const Fs = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ss, ds) {
        const xs = await Ls.userContextManager.getCurrentUserContext(),
          fs = this.unanswered.get(xs.whamm),
          Bs = (null === fs || void 0 === fs ? void 0 : fs.gems) === ss && fs.usagePointsPerGem === ds ? fs : {
            purchaseId: crypto.randomUUID(),
            gems: ss,
            usagePointsPerGem: ds
          };
        let Gs;
        this.unanswered.set(xs.whamm, Bs);
        try {
          Gs = await ws.b.makeSocialApiRequest("/social/super-bot-xd/top-up", xs, Bs, {
            retries: 2
          })
        } catch (Ys) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Ys), Gs = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Gs.outcome && "unreachable" !== Gs.outcome && this.unanswered.get(xs.whamm) === Bs && this.unanswered.delete(xs.whamm), Gs.outcome) {
          case "toppedUp": {
            Vs.premiumCurrencyWalletStore.refresh();
            const ss = await Ns.O.refresh({
              fresh: !0
            });
            return {
              ...Gs,
              usageLeft: null === ss ? null : (0, Ns.N)(ss)
            }
          }
          case "notEnoughGems":
            await Vs.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Ns.O.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Vs.premiumCurrencyWalletStore.refresh(), Ns.O.refresh()
        }
        return Gs
      }
    };
    var is = xs(56379),
      Os = xs(2030),
      ps = xs(3808),
      us = xs(1518);
    const gs = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function es(ss) {
      let {
        title: ds,
        typedGems: xs,
        usagePointsPerGem: Bs,
        topUp: rs,
        extraButton: Es,
        onToppedUp: qs,
        onNotEnoughGems: Ns
      } = ss;
      const {
        t: ws
      } = (0, Ys.I)(), Ls = (0, Vs.usePremiumCurrencyBalance)(), Fs = (0, fs.useRef)(null), [is, es] = (0, fs.useState)(null === xs ? null : String(xs)), Rs = null !== is && void 0 !== is ? is : String(function(ss) {
        return Math.max(Ks.i, Math.min(100, null !== ss && void 0 !== ss ? ss : 100))
      }(Ls));
      (0, fs.useEffect)((() => {
        null === is && null !== Ls && null !== Fs.current && (Fs.current.value = Rs, es(Rs))
      }), [is, Ls, Rs]);
      const [Ss, bs] = (0, fs.useState)(!1), [Ws, cs] = (0, fs.useState)(null), Hs = function(ss) {
        return /^\d+$/.test(ss.trim()) ? Number(ss.trim()) : 0
      }(Rs), vs = Hs < Ks.i, Us = async () => {
        if (vs || null === Bs || Ss) return;
        bs(!0), cs(null), es(Rs);
        const ss = await rs.buy(Hs, Bs);
        switch (bs(!1), ss.outcome) {
          case "toppedUp":
            return void qs(ss.usageLeft);
          case "notEnoughGems":
            return void Ns(Hs);
          default:
            cs(ss.outcome)
        }
      };
      return (0, us.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, us.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, us.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: ds
          }), (0, us.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [ws("superBotXdTopUp:youHave"), " ", (0, us.jsx)(ps.c, {
              className: "WorldCodeAiGemAmount",
              amount: Ls
            })]
          })]
        }), (0, us.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, us.jsx)(ps.e, {
            className: "WorldCodeAiTopUpGem"
          }), (0, us.jsx)(Os.e, {
            domRef: Fs,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Rs,
            ariaLabel: ws("superBotXdTopUp:gemsToSpend"),
            onValueChange: ss => {
              es(ss), cs(null)
            },
            onEnter: () => {
              Us()
            }
          }), null !== Bs && (0, us.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: ws("superBotXdTopUp:usagePreview", {
              usage: (Ts = Hs * Bs, (Math.round(100 * Ts) / 100).toLocaleString())
            })
          })]
        }), (0, us.jsx)("div", {
          className: Gs()("WorldCodeAiTopUpRule", vs && "WorldCodeAiTopUpRule-warning"),
          children: ws("superBotXdTopUp:rule", {
            min: Ks.i
          })
        }), null === Bs && (0, us.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: ws("superBotXdTopUp:notSold")
        }), null !== Ws && null !== Bs && (0, us.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: ws(gs[Ws])
        }), (0, us.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Es, (0, us.jsx)(Xs.l, {
            className: "WorldCodeAiTopUpBuy",
            disabled: vs || null === Bs,
            loading: Ss,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Us()
            },
            children: (0, us.jsxs)("span", {
              className: Gs()("WorldCodeAiTopUpBuyLabel", Ss && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [ws("superBotXdTopUp:topUp"), (0, us.jsx)("span", {
                children: "\xb7"
              }), (0, us.jsx)(ps.c, {
                amount: Hs
              })]
            })
          })]
        })]
      });
      var Ts
    }
    xs(67224);

    function Rs(ss) {
      var ds;
      let {
        kind: xs,
        typedGems: Bs,
        onGetHyperRank: Ks,
        onNotEnoughGems: ws,
        onUseBotXd: Ls,
        onAsk: Vs
      } = ss;
      const {
        t: Os
      } = (0, Ys.I)(), ps = (0, Ns.R)(), {
        status: gs,
        canBuySuperRank: Rs
      } = ps, Ss = "ok" === (null === (ds = (0, is.r)()) || void 0 === ds ? void 0 : ds.availability), bs = (0, Es.i)(), [Ws, cs] = (0, fs.useState)(null);
      if (null !== Ws) return (0, us.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, us.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, us.jsx)(qs.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, us.jsx)("span", {
            children: null === Ws.usageLeft ? Os("superBotXdTopUp:doneNoCount") : Os("superBotXdTopUp:done", {
              left: Ws.usageLeft
            })
          })]
        }), (0, us.jsx)(Xs.l, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Vs,
          children: Os("superBotXdTopUp:ask")
        })]
      });
      const Hs = (0, Ns.M)(gs, ps),
        vs = (ss, ds) => (0, us.jsx)(es, {
          title: ss,
          typedGems: Bs,
          usagePointsPerGem: Hs ? gs.usagePointsPerGem : null,
          topUp: Fs,
          onToppedUp: ss => {
            cs({
              usageLeft: ss
            })
          },
          onNotEnoughGems: ws,
          extraButton: ds && Us
        }),
        Us = Ss && (0, us.jsx)(Xs.g, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: Ls,
          children: Os("superBotXdTopUp:useBotXd")
        }),
        Ts = (0, us.jsxs)(Xs.u, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Ks,
          children: [(0, us.jsx)(rs.e, {}), " ", Os("homePage:getHyperRank")]
        }),
        ys = "outOfUsage" === xs && !1 === (null === gs || void 0 === gs ? void 0 : gs.isSuper) && !0 === Rs,
        Zs = ys && Hs,
        Cs = null !== gs && void 0 !== gs && gs.isSuper ? (0, Ns.J)(gs.resetsAt, Date.now()) : null;
      return (0, us.jsxs)("div", {
        className: Gs()("WorldCodeAiOutOfUsage", Zs && !bs && "WorldCodeAiOutOfUsage-columns"),
        children: [ys && (0, us.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Os("noUsageLeft" === gs.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), ys && bs && (0, us.jsxs)(us.Fragment, {
          children: [(0, us.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Ts, (0, us.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Os("superBotXdTopUp:hyperRankPitch")
            })]
          }), Zs && (0, us.jsxs)(us.Fragment, {
            children: [(0, us.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Os("superBotXdTopUp:or")
            }), vs(Os("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), ys && !bs && (0, us.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, us.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, us.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, us.jsx)(rs.e, {}), " ", Os("homePage:hyperRank")]
            }), (0, us.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Os("superBotXdTopUp:hyperRankPitch")
            }), (0, us.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Ts
            })]
          }), Zs && (0, us.jsxs)(us.Fragment, {
            children: [(0, us.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Os("superBotXdTopUp:or")
            }), (0, us.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: vs(Os("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), ys && Ss && (0, us.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: Us
        }), "topUp" === xs && vs(Os("superBotXdTopUp:topUpTitle"), !1), !ys && "outOfUsage" === xs && (0, us.jsxs)(us.Fragment, {
          children: [(0, us.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: Os("superBotXdTopUp:outOfUsageTitle")
          }), (0, us.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, us.jsx)(qs.e, {
              name: "hourglass"
            }), (0, us.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, us.jsx)("b", {
                children: Os(null !== gs && void 0 !== gs && gs.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Cs && (0, us.jsx)("span", {
                children: Cs
              })]
            })]
          }), vs(Os("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67224: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);