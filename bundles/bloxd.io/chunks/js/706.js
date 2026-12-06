export const id = 706;
export const ids = [706];
export const modules = {
  67197: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      WorldCodeAiOutOfUsage: () => ns
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1428),
      Os = ts(1766),
      zs = ts(2500),
      hs = ts(1334),
      ps = ts(1679),
      xs = ts(56326),
      Ds = ts(56320),
      qs = ts(1824),
      fs = ts(1350),
      Hs = ts(4117);
    const Ts = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ss, Cs) {
        const ts = await fs.userContextManager.getCurrentUserContext(),
          ks = this.unanswered.get(ts.whamm),
          os = (null === ks || void 0 === ks ? void 0 : ks.gems) === ss && ks.usagePointsPerGem === Cs ? ks : {
            purchaseId: crypto.randomUUID(),
            gems: ss,
            usagePointsPerGem: Cs
          };
        let Es;
        this.unanswered.set(ts.whamm, os);
        try {
          Es = await qs.e.makeSocialApiRequest("/social/super-bot-xd/top-up", ts, os, {
            retries: 2
          })
        } catch (Ps) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Ps), Es = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Es.outcome && "unreachable" !== Es.outcome && this.unanswered.get(ts.whamm) === os && this.unanswered.delete(ts.whamm), Es.outcome) {
          case "toppedUp": {
            Hs.premiumCurrencyWalletStore.refresh();
            const ss = await xs.W.refresh({
              fresh: !0
            });
            return {
              ...Es,
              usageLeft: null === ss ? null : (0, xs.V)(ss)
            }
          }
          case "notEnoughGems":
            await Hs.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await xs.W.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Hs.premiumCurrencyWalletStore.refresh(), xs.W.refresh()
        }
        return Es
      }
    };
    var Ms = ts(56357),
      ws = ts(2025),
      Xs = ts(3790),
      As = ts(1516);
    const Ss = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function us(ss) {
      let {
        title: Cs,
        typedGems: ts,
        usagePointsPerGem: os,
        topUp: zs,
        extraButton: hs,
        onToppedUp: ps,
        onNotEnoughGems: xs
      } = ss;
      const {
        t: qs
      } = (0, Ps.F)(), fs = (0, Hs.usePremiumCurrencyBalance)(), Ts = (0, ks.useRef)(null), [Ms, us] = (0, ks.useState)(null === ts ? null : String(ts)), ns = null !== Ms && void 0 !== Ms ? Ms : String(function(ss) {
        return Math.max(Ds.i, Math.min(100, null !== ss && void 0 !== ss ? ss : 100))
      }(fs));
      (0, ks.useEffect)((() => {
        null === Ms && null !== fs && null !== Ts.current && (Ts.current.value = ns, us(ns))
      }), [Ms, fs, ns]);
      const [vs, ls] = (0, ks.useState)(!1), [Vs, Gs] = (0, ks.useState)(null), as = function(ss) {
        return /^\d+$/.test(ss.trim()) ? Number(ss.trim()) : 0
      }(ns), Fs = as < Ds.i, Bs = async () => {
        if (Fs || null === os || vs) return;
        ls(!0), Gs(null), us(ns);
        const ss = await zs.buy(as, os);
        switch (ls(!1), ss.outcome) {
          case "toppedUp":
            return void ps(ss.usageLeft);
          case "notEnoughGems":
            return void xs(as);
          default:
            Gs(ss.outcome)
        }
      };
      return (0, As.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, As.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, As.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Cs
          }), (0, As.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [qs("superBotXdTopUp:youHave"), " ", (0, As.jsx)(Xs.b, {
              className: "WorldCodeAiGemAmount",
              amount: fs
            })]
          })]
        }), (0, As.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, As.jsx)(Xs.c, {
            className: "WorldCodeAiTopUpGem"
          }), (0, As.jsx)(ws.c, {
            domRef: Ts,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: ns,
            ariaLabel: qs("superBotXdTopUp:gemsToSpend"),
            onValueChange: ss => {
              us(ss), Gs(null)
            },
            onEnter: () => {
              Bs()
            }
          }), null !== os && (0, As.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: qs("superBotXdTopUp:usagePreview", {
              usage: (bs = as * os, (Math.round(100 * bs) / 100).toLocaleString())
            })
          })]
        }), (0, As.jsx)("div", {
          className: Es()("WorldCodeAiTopUpRule", Fs && "WorldCodeAiTopUpRule-warning"),
          children: qs("superBotXdTopUp:rule", {
            min: Ds.i
          })
        }), null === os && (0, As.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: qs("superBotXdTopUp:notSold")
        }), null !== Vs && null !== os && (0, As.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: qs(Ss[Vs])
        }), (0, As.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [hs, (0, As.jsx)(Os.h, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Fs || null === os,
            loading: vs,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Bs()
            },
            children: (0, As.jsxs)("span", {
              className: Es()("WorldCodeAiTopUpBuyLabel", vs && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [qs("superBotXdTopUp:topUp"), (0, As.jsx)("span", {
                children: "\xb7"
              }), (0, As.jsx)(Xs.b, {
                amount: as
              })]
            })
          })]
        })]
      });
      var bs
    }
    ts(67200);

    function ns(ss) {
      var Cs;
      let {
        kind: ts,
        typedGems: os,
        onGetHyperRank: Ds,
        onNotEnoughGems: qs,
        onUseBotXd: fs,
        onAsk: Hs
      } = ss;
      const {
        t: ws
      } = (0, Ps.F)(), Xs = (0, xs._)(), {
        status: Ss,
        canBuySuperRank: ns
      } = Xs, vs = "ok" === (null === (Cs = (0, Ms.s)()) || void 0 === Cs ? void 0 : Cs.availability), ls = (0, hs.k)(), [Vs, Gs] = (0, ks.useState)(null);
      if (null !== Vs) return (0, As.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, As.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, As.jsx)(ps.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, As.jsx)("span", {
            children: null === Vs.usageLeft ? ws("superBotXdTopUp:doneNoCount") : ws("superBotXdTopUp:done", {
              left: Vs.usageLeft
            })
          })]
        }), (0, As.jsx)(Os.h, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Hs,
          children: ws("superBotXdTopUp:ask")
        })]
      });
      const as = (0, xs.R)(Ss, Xs),
        Fs = (ss, Cs) => (0, As.jsx)(us, {
          title: ss,
          typedGems: os,
          usagePointsPerGem: as ? Ss.usagePointsPerGem : null,
          topUp: Ts,
          onToppedUp: ss => {
            Gs({
              usageLeft: ss
            })
          },
          onNotEnoughGems: qs,
          extraButton: Cs && Bs
        }),
        Bs = vs && (0, As.jsx)(Os.d, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: fs,
          children: ws("superBotXdTopUp:useBotXd")
        }),
        bs = (0, As.jsxs)(Os.q, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: Ds,
          children: [(0, As.jsx)(zs.c, {}), " ", ws("homePage:getHyperRank")]
        }),
        cs = "outOfUsage" === ts && !1 === (null === Ss || void 0 === Ss ? void 0 : Ss.isSuper) && !0 === ns,
        Ks = cs && as,
        Rs = null !== Ss && void 0 !== Ss && Ss.isSuper ? (0, xs.O)(Ss.resetsAt, Date.now()) : null;
      return (0, As.jsxs)("div", {
        className: Es()("WorldCodeAiOutOfUsage", Ks && !ls && "WorldCodeAiOutOfUsage-columns"),
        children: [cs && (0, As.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: ws("noUsageLeft" === Ss.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), cs && ls && (0, As.jsxs)(As.Fragment, {
          children: [(0, As.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [bs, (0, As.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ws("superBotXdTopUp:hyperRankPitch")
            })]
          }), Ks && (0, As.jsxs)(As.Fragment, {
            children: [(0, As.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: ws("superBotXdTopUp:or")
            }), Fs(ws("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), cs && !ls && (0, As.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, As.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, As.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, As.jsx)(zs.c, {}), " ", ws("homePage:hyperRank")]
            }), (0, As.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ws("superBotXdTopUp:hyperRankPitch")
            }), (0, As.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: bs
            })]
          }), Ks && (0, As.jsxs)(As.Fragment, {
            children: [(0, As.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: ws("superBotXdTopUp:or")
            }), (0, As.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Fs(ws("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), cs && vs && (0, As.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: Bs
        }), "topUp" === ts && Fs(ws("superBotXdTopUp:topUpTitle"), !1), !cs && "outOfUsage" === ts && (0, As.jsxs)(As.Fragment, {
          children: [(0, As.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: ws("superBotXdTopUp:outOfUsageTitle")
          }), (0, As.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, As.jsx)(ps.c, {
              name: "hourglass"
            }), (0, As.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, As.jsx)("b", {
                children: ws(null !== Ss && void 0 !== Ss && Ss.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Rs && (0, As.jsx)("span", {
                children: Rs
              })]
            })]
          }), Fs(ws("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67200: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);