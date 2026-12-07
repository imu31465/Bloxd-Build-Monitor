export const id = 714;
export const ids = [714];
export const modules = {
  68076: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      WorldCodeAiOutOfUsage: () => zb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1477),
      rb = Qb(1811),
      fb = Qb(2572),
      mb = Qb(1395),
      Ab = Qb(1729),
      Fb = Qb(57059),
      wb = Qb(57057),
      Xb = Qb(1868),
      Gb = Qb(1403),
      Tb = Qb(4155);
    const kb = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(bb, Lb) {
        const Qb = await Gb.userContextManager.getCurrentUserContext(),
          Yb = this.unanswered.get(Qb.whamm),
          Vb = (null === Yb || void 0 === Yb ? void 0 : Yb.gems) === bb && Yb.usagePointsPerGem === Lb ? Yb : {
            purchaseId: crypto.randomUUID(),
            gems: bb,
            usagePointsPerGem: Lb
          };
        let Hb;
        this.unanswered.set(Qb.whamm, Vb);
        try {
          Hb = await Xb.c.makeSocialApiRequest("/social/super-bot-xd/top-up", Qb, Vb, {
            retries: 2
          })
        } catch (Sb) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Sb), Hb = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== Hb.outcome && "unreachable" !== Hb.outcome && this.unanswered.get(Qb.whamm) === Vb && this.unanswered.delete(Qb.whamm), Hb.outcome) {
          case "toppedUp": {
            Tb.premiumCurrencyWalletStore.refresh();
            const bb = await Fb.R.refresh({
              fresh: !0
            });
            return {
              ...Hb,
              usageLeft: null === bb ? null : (0, Fb.Q)(bb)
            }
          }
          case "notEnoughGems":
            await Tb.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Fb.R.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Tb.premiumCurrencyWalletStore.refresh(), Fb.R.refresh()
        }
        return Hb
      }
    };
    var ib = Qb(57086),
      ab = Qb(2100),
      lb = Qb(3785),
      Nb = Qb(1569);
    const sb = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function xb(bb) {
      let {
        title: Lb,
        typedGems: Qb,
        usagePointsPerGem: Vb,
        topUp: fb,
        extraButton: mb,
        onToppedUp: Ab,
        onNotEnoughGems: Fb
      } = bb;
      const {
        t: Xb
      } = (0, Sb.F)(), Gb = (0, Tb.usePremiumCurrencyBalance)(), kb = (0, Yb.useRef)(null), [ib, xb] = (0, Yb.useState)(null === Qb ? null : String(Qb)), zb = null !== ib && void 0 !== ib ? ib : String(function(bb) {
        return Math.max(wb.h, Math.min(100, null !== bb && void 0 !== bb ? bb : 100))
      }(Gb));
      (0, Yb.useEffect)((() => {
        null === ib && null !== Gb && null !== kb.current && (kb.current.value = zb, xb(zb))
      }), [ib, Gb, zb]);
      const [Pb, gb] = (0, Yb.useState)(!1), [Jb, eb] = (0, Yb.useState)(null), Kb = function(bb) {
        return /^\d+$/.test(bb.trim()) ? Number(bb.trim()) : 0
      }(zb), pb = Kb < wb.h, Mb = async () => {
        if (pb || null === Vb || Pb) return;
        gb(!0), eb(null), xb(zb);
        const bb = await fb.buy(Kb, Vb);
        switch (gb(!1), bb.outcome) {
          case "toppedUp":
            return void Ab(bb.usageLeft);
          case "notEnoughGems":
            return void Fb(Kb);
          default:
            eb(bb.outcome)
        }
      };
      return (0, Nb.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Nb.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Nb.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Lb
          }), (0, Nb.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Xb("superBotXdTopUp:youHave"), " ", (0, Nb.jsx)(lb.d, {
              className: "WorldCodeAiGemAmount",
              amount: Gb
            })]
          })]
        }), (0, Nb.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Nb.jsx)(lb.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Nb.jsx)(ab.d, {
            domRef: kb,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: zb,
            ariaLabel: Xb("superBotXdTopUp:gemsToSpend"),
            onValueChange: bb => {
              xb(bb), eb(null)
            },
            onEnter: () => {
              Mb()
            }
          }), null !== Vb && (0, Nb.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Xb("superBotXdTopUp:usagePreview", {
              usage: (ob = Kb * Vb, (Math.round(100 * ob) / 100).toLocaleString())
            })
          })]
        }), (0, Nb.jsx)("div", {
          className: Hb()("WorldCodeAiTopUpRule", pb && "WorldCodeAiTopUpRule-warning"),
          children: Xb("superBotXdTopUp:rule", {
            min: wb.h
          })
        }), null === Vb && (0, Nb.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Xb("superBotXdTopUp:notSold")
        }), null !== Jb && null !== Vb && (0, Nb.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Xb(sb[Jb])
        }), (0, Nb.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [mb, (0, Nb.jsx)(rb.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: pb || null === Vb,
            loading: Pb,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Mb()
            },
            children: (0, Nb.jsxs)("span", {
              className: Hb()("WorldCodeAiTopUpBuyLabel", Pb && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Xb("superBotXdTopUp:topUp"), (0, Nb.jsx)("span", {
                children: "\xb7"
              }), (0, Nb.jsx)(lb.d, {
                amount: Kb
              })]
            })
          })]
        })]
      });
      var ob
    }
    Qb(68084);

    function zb(bb) {
      var Lb;
      let {
        kind: Qb,
        typedGems: Vb,
        onGetHyperRank: wb,
        onNotEnoughGems: Xb,
        onUseBotXd: Gb,
        onAsk: Tb
      } = bb;
      const {
        t: ab
      } = (0, Sb.F)(), lb = (0, Fb.S)(), {
        status: sb,
        canBuySuperRank: zb
      } = lb, Pb = "ok" === (null === (Lb = (0, ib.v)()) || void 0 === Lb ? void 0 : Lb.availability), gb = (0, mb.k)(), [Jb, eb] = (0, Yb.useState)(null);
      if (null !== Jb) return (0, Nb.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Nb.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Nb.jsx)(Ab.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Nb.jsx)("span", {
            children: null === Jb.usageLeft ? ab("superBotXdTopUp:doneNoCount") : ab("superBotXdTopUp:done", {
              left: Jb.usageLeft
            })
          })]
        }), (0, Nb.jsx)(rb.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Tb,
          children: ab("superBotXdTopUp:ask")
        })]
      });
      const Kb = (0, Fb.P)(sb, lb),
        pb = (bb, Lb) => (0, Nb.jsx)(xb, {
          title: bb,
          typedGems: Vb,
          usagePointsPerGem: Kb ? sb.usagePointsPerGem : null,
          topUp: kb,
          onToppedUp: bb => {
            eb({
              usageLeft: bb
            })
          },
          onNotEnoughGems: Xb,
          extraButton: Lb && Mb
        }),
        Mb = Pb && (0, Nb.jsx)(rb.f, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: Gb,
          children: ab("superBotXdTopUp:useBotXd")
        }),
        ob = (0, Nb.jsxs)(rb.w, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: wb,
          children: [(0, Nb.jsx)(fb.c, {}), " ", ab("homePage:getHyperRank")]
        }),
        jb = "outOfUsage" === Qb && !1 === (null === sb || void 0 === sb ? void 0 : sb.isSuper) && !0 === zb,
        Ib = jb && Kb,
        Eb = null !== sb && void 0 !== sb && sb.isSuper ? (0, Fb.M)(sb.resetsAt, Date.now()) : null;
      return (0, Nb.jsxs)("div", {
        className: Hb()("WorldCodeAiOutOfUsage", Ib && !gb && "WorldCodeAiOutOfUsage-columns"),
        children: [jb && (0, Nb.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: ab("noUsageLeft" === sb.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), jb && gb && (0, Nb.jsxs)(Nb.Fragment, {
          children: [(0, Nb.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [ob, (0, Nb.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ab("superBotXdTopUp:hyperRankPitch")
            })]
          }), Ib && (0, Nb.jsxs)(Nb.Fragment, {
            children: [(0, Nb.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: ab("superBotXdTopUp:or")
            }), pb(ab("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), jb && !gb && (0, Nb.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Nb.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Nb.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Nb.jsx)(fb.c, {}), " ", ab("homePage:hyperRank")]
            }), (0, Nb.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: ab("superBotXdTopUp:hyperRankPitch")
            }), (0, Nb.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: ob
            })]
          }), Ib && (0, Nb.jsxs)(Nb.Fragment, {
            children: [(0, Nb.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: ab("superBotXdTopUp:or")
            }), (0, Nb.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: pb(ab("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), jb && Pb && (0, Nb.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: Mb
        }), "topUp" === Qb && pb(ab("superBotXdTopUp:topUpTitle"), !1), !jb && "outOfUsage" === Qb && (0, Nb.jsxs)(Nb.Fragment, {
          children: [(0, Nb.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: ab("superBotXdTopUp:outOfUsageTitle")
          }), (0, Nb.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Nb.jsx)(Ab.b, {
              name: "hourglass"
            }), (0, Nb.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Nb.jsx)("b", {
                children: ab(null !== sb && void 0 !== sb && sb.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Eb && (0, Nb.jsx)("span", {
                children: Eb
              })]
            })]
          }), pb(ab("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  68084: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);