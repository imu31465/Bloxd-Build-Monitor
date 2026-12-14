export const id = 392;
export const ids = [392];
export const modules = {
  66038: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      WorldCodeAiOutOfUsage: () => Ap
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(1954),
      ap = gp(2784),
      Bp = gp(1655),
      Ip = gp(1432),
      lp = gp(1875),
      bp = gp(54890),
      jp = gp(54884),
      qp = gp(2011),
      Cp = gp(1446),
      ip = gp(4544);
    const Up = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(pp, op) {
        const gp = await Cp.userContextManager.getCurrentUserContext(),
          Zp = this.unanswered.get(gp.whamm),
          Tp = (null === Zp || void 0 === Zp ? void 0 : Zp.gems) === pp && Zp.usagePointsPerGem === op ? Zp : {
            purchaseId: crypto.randomUUID(),
            gems: pp,
            usagePointsPerGem: op
          };
        let zp;
        this.unanswered.set(gp.whamm, Tp);
        try {
          zp = await qp.d.makeSocialApiRequest("/social/super-bot-xd/top-up", gp, Tp, {
            retries: 2
          })
        } catch (Op) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Op), zp = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== zp.outcome && "unreachable" !== zp.outcome && this.unanswered.get(gp.whamm) === Tp && this.unanswered.delete(gp.whamm), zp.outcome) {
          case "toppedUp": {
            ip.premiumCurrencyWalletStore.refresh();
            const pp = await bp.X.refresh({
              fresh: !0
            });
            return {
              ...zp,
              usageLeft: null === pp ? null : (0, bp.T)(pp)
            }
          }
          case "notEnoughGems":
            await ip.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await bp.X.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            ip.premiumCurrencyWalletStore.refresh(), bp.X.refresh()
        }
        return zp
      }
    };
    var rp = gp(54930),
      dp = gp(2279),
      Vp = gp(4208),
      vp = gp(1620);
    const Sp = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Rp(pp) {
      let {
        title: op,
        typedGems: gp,
        usagePointsPerGem: Tp,
        topUp: ap,
        extraButtons: Bp,
        onToppedUp: Ip,
        onNotEnoughGems: lp
      } = pp;
      const {
        t: bp
      } = (0, Op.D)(), qp = (0, ip.usePremiumCurrencyBalance)(), Cp = (0, Zp.useRef)(null), [Up, rp] = (0, Zp.useState)(null === gp ? null : String(gp)), Rp = null !== Up && void 0 !== Up ? Up : String(function(pp) {
        return Math.max(jp.k, Math.min(100, null !== pp && void 0 !== pp ? pp : 100))
      }(qp));
      (0, Zp.useEffect)((() => {
        null === Up && null !== qp && null !== Cp.current && (Cp.current.value = Rp, rp(Rp))
      }), [Up, qp, Rp]);
      const [Fp, Ap] = (0, Zp.useState)(!1), [yp, sp] = (0, Zp.useState)(null), Jp = function(pp) {
        return /^\d+$/.test(pp.trim()) ? Number(pp.trim()) : 0
      }(Rp), Lp = Jp < jp.k, kp = async () => {
        if (Lp || null === Tp || Fp) return;
        Ap(!0), sp(null), rp(Rp);
        const pp = await ap.buy(Jp, Tp);
        switch (Ap(!1), pp.outcome) {
          case "toppedUp":
            return void Ip(pp.usageLeft);
          case "notEnoughGems":
            return void lp(Jp);
          default:
            sp(pp.outcome)
        }
      };
      return (0, vp.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, vp.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, vp.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: op
          }), (0, vp.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [bp("superBotXdTopUp:youHave"), " ", (0, vp.jsx)(Vp.b, {
              className: "WorldCodeAiGemAmount",
              amount: qp
            })]
          })]
        }), (0, vp.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, vp.jsx)(Vp.e, {
            className: "WorldCodeAiTopUpGem"
          }), (0, vp.jsx)(dp.b, {
            domRef: Cp,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Rp,
            ariaLabel: bp("superBotXdTopUp:gemsToSpend"),
            onValueChange: pp => {
              rp(pp), sp(null)
            },
            onEnter: () => {
              kp()
            }
          }), null !== Tp && (0, vp.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: bp("superBotXdTopUp:usagePreview", {
              usage: (Mp = Jp * Tp, (Math.round(100 * Mp) / 100).toLocaleString())
            })
          })]
        }), (0, vp.jsx)("div", {
          className: zp()("WorldCodeAiTopUpRule", Lp && "WorldCodeAiTopUpRule-warning"),
          children: bp("superBotXdTopUp:rule", {
            min: jp.k
          })
        }), null === Tp && (0, vp.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: bp("superBotXdTopUp:notSold")
        }), null !== yp && null !== Tp && (0, vp.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: bp(Sp[yp])
        }), (0, vp.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Bp, (0, vp.jsx)(Dp.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: Lp || null === Tp,
            loading: Fp,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              kp()
            },
            children: (0, vp.jsxs)("span", {
              className: zp()("WorldCodeAiTopUpBuyLabel", Fp && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [bp("superBotXdTopUp:topUp"), (0, vp.jsx)("span", {
                children: "\xb7"
              }), (0, vp.jsx)(Vp.b, {
                amount: Jp
              })]
            })
          })]
        })]
      });
      var Mp
    }
    var Fp = gp(54959);
    gp(66045);

    function Ap(pp) {
      var op, gp;
      let {
        kind: Tp,
        typedGems: jp,
        onGetHyperRank: qp,
        onNotEnoughGems: Cp,
        onUseBotXd: ip,
        onAskChatGpt: dp,
        onAsk: Vp
      } = pp;
      const {
        t: Sp
      } = (0, Op.D)(), Ap = (0, bp.Y)(), {
        status: yp,
        canBuySuperRank: sp
      } = Ap, Jp = null !== (op = null === (gp = (0, rp.r)()) || void 0 === gp ? void 0 : gp.availability) && void 0 !== op ? op : "unavailable", Lp = "ok" === Jp, kp = null !== dp && Fp.i[Jp], Mp = (0, Ip.i)(), [np, Xp] = (0, Zp.useState)(null);
      if (null !== np) return (0, vp.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, vp.jsx)(Bp.b, {
          children: Sp("superBotXdTopUp:topUpTitle")
        }), (0, vp.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, vp.jsx)(lp.e, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, vp.jsx)("span", {
            children: null === np.usageLeft ? Sp("superBotXdTopUp:doneNoCount") : Sp("superBotXdTopUp:done", {
              left: np.usageLeft
            })
          })]
        }), (0, vp.jsx)(Dp.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Vp,
          children: Sp("superBotXdTopUp:ask")
        })]
      });
      const mp = (0, bp.P)(yp, Ap),
        Wp = (pp, op) => (0, vp.jsx)(Rp, {
          title: pp,
          typedGems: jp,
          usagePointsPerGem: mp ? yp.usagePointsPerGem : null,
          topUp: Up,
          onToppedUp: pp => {
            Xp({
              usageLeft: pp
            })
          },
          onNotEnoughGems: Cp,
          extraButtons: op && cp
        }),
        cp = (Lp || kp) && (0, vp.jsxs)(vp.Fragment, {
          children: [Lp && (0, vp.jsx)(Dp.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: ip,
            children: Sp("superBotXdTopUp:useBotXd")
          }), kp && (0, vp.jsx)(Dp.f, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: dp,
            children: Sp("superBotXdTopUp:askChatGpt")
          })]
        }),
        Gp = (0, vp.jsxs)(Dp.w, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: qp,
          children: [(0, vp.jsx)(ap.b, {}), " ", Sp("homePage:getHyperRank")]
        }),
        wp = "outOfUsage" === Tp && !1 === (null === yp || void 0 === yp ? void 0 : yp.isSuper) && !0 === sp,
        Pp = wp && mp,
        Hp = null !== yp && void 0 !== yp && yp.isSuper ? (0, bp.L)(yp.resetsAt, Date.now()) : null;
      return (0, vp.jsxs)("div", {
        className: zp()("WorldCodeAiOutOfUsage", Pp && !Mp && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, vp.jsx)(Bp.b, {
          children: Sp("topUp" === Tp ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), wp && (0, vp.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Sp("noUsageLeft" === yp.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), wp && Mp && (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Gp, (0, vp.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Sp("superBotXdTopUp:hyperRankPitch")
            })]
          }), Pp && (0, vp.jsxs)(vp.Fragment, {
            children: [(0, vp.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Sp("superBotXdTopUp:or")
            }), Wp(Sp("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), wp && !Mp && (0, vp.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, vp.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, vp.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, vp.jsx)(ap.b, {}), " ", Sp("homePage:hyperRank")]
            }), (0, vp.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Sp("superBotXdTopUp:hyperRankPitch")
            }), (0, vp.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Gp
            })]
          }), Pp && (0, vp.jsxs)(vp.Fragment, {
            children: [(0, vp.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Sp("superBotXdTopUp:or")
            }), (0, vp.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Wp(Sp("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), wp && cp && (0, vp.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: cp
        }), "topUp" === Tp && Wp(Sp("superBotXdTopUp:superGems"), !1), !wp && "outOfUsage" === Tp && (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, vp.jsx)(lp.e, {
              name: "hourglass"
            }), (0, vp.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, vp.jsx)("b", {
                children: Sp(null !== yp && void 0 !== yp && yp.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== Hp && (0, vp.jsx)("span", {
                children: Hp
              })]
            })]
          }), Wp(Sp("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66045: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);