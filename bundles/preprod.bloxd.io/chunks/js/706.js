export const id = 706;
export const ids = [706];
export const modules = {
  67073: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      WorldCodeAiOutOfUsage: () => fF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1393),
      iF = IF(1714),
      bF = IF(2460),
      oF = IF(1307),
      rF = IF(1625),
      GF = IF(56261),
      kF = IF(56258),
      QF = IF(1756),
      YF = IF(1322),
      zF = IF(4029);
    const BF = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(FF, cF) {
        const IF = await YF.userContextManager.getCurrentUserContext(),
          KF = this.unanswered.get(IF.whamm),
          sF = (null === KF || void 0 === KF ? void 0 : KF.gems) === FF && KF.usagePointsPerGem === cF ? KF : {
            purchaseId: crypto.randomUUID(),
            gems: FF,
            usagePointsPerGem: cF
          };
        let AF;
        this.unanswered.set(IF.whamm, sF);
        try {
          AF = await QF.d.makeSocialApiRequest("/social/super-bot-xd/top-up", IF, sF, {
            retries: 2
          })
        } catch (uF) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", uF), AF = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== AF.outcome && "unreachable" !== AF.outcome && this.unanswered.get(IF.whamm) === sF && this.unanswered.delete(IF.whamm), AF.outcome) {
          case "toppedUp": {
            zF.premiumCurrencyWalletStore.refresh();
            const FF = await GF.I.refresh({
              fresh: !0
            });
            return {
              ...AF,
              usageLeft: null === FF ? null : (0, GF.E)(FF)
            }
          }
          case "notEnoughGems":
            await zF.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await GF.I.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            zF.premiumCurrencyWalletStore.refresh(), GF.I.refresh()
        }
        return AF
      }
    };
    var JF = IF(56290),
      SF = IF(1955),
      VF = IF(3722),
      tF = IF(1490);
    const RF = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function pF(FF) {
      let {
        title: cF,
        typedGems: IF,
        usagePointsPerGem: sF,
        topUp: bF,
        extraButton: oF,
        onToppedUp: rF,
        onNotEnoughGems: GF
      } = FF;
      const {
        t: QF
      } = (0, uF.F)(), YF = (0, zF.usePremiumCurrencyBalance)(), BF = (0, KF.useRef)(null), [JF, pF] = (0, KF.useState)(null === IF ? null : String(IF)), fF = null !== JF && void 0 !== JF ? JF : String(function(FF) {
        return Math.max(kF.k, Math.min(100, null !== FF && void 0 !== FF ? FF : 100))
      }(YF));
      (0, KF.useEffect)((() => {
        null === JF && null !== YF && null !== BF.current && (BF.current.value = fF, pF(fF))
      }), [JF, YF, fF]);
      const [MF, eF] = (0, KF.useState)(!1), [DF, LF] = (0, KF.useState)(null), CF = function(FF) {
        return /^\d+$/.test(FF.trim()) ? Number(FF.trim()) : 0
      }(fF), xF = CF < kF.k, aF = async () => {
        if (xF || null === sF || MF) return;
        eF(!0), LF(null), pF(fF);
        const FF = await bF.buy(CF, sF);
        switch (eF(!1), FF.outcome) {
          case "toppedUp":
            return void rF(FF.usageLeft);
          case "notEnoughGems":
            return void GF(CF);
          default:
            LF(FF.outcome)
        }
      };
      return (0, tF.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, tF.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, tF.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: cF
          }), (0, tF.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [QF("superBotXdTopUp:youHave"), " ", (0, tF.jsx)(VF.e, {
              className: "WorldCodeAiGemAmount",
              amount: YF
            })]
          })]
        }), (0, tF.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, tF.jsx)(VF.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, tF.jsx)(SF.b, {
            domRef: BF,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: fF,
            ariaLabel: QF("superBotXdTopUp:gemsToSpend"),
            onValueChange: FF => {
              pF(FF), LF(null)
            },
            onEnter: () => {
              aF()
            }
          }), null !== sF && (0, tF.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: QF("superBotXdTopUp:usagePreview", {
              usage: (qF = CF * sF, (Math.round(100 * qF) / 100).toLocaleString())
            })
          })]
        }), (0, tF.jsx)("div", {
          className: AF()("WorldCodeAiTopUpRule", xF && "WorldCodeAiTopUpRule-warning"),
          children: QF("superBotXdTopUp:rule", {
            min: kF.k
          })
        }), null === sF && (0, tF.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: QF("superBotXdTopUp:notSold")
        }), null !== DF && null !== sF && (0, tF.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: QF(RF[DF])
        }), (0, tF.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [oF, (0, tF.jsx)(iF.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: xF || null === sF,
            loading: MF,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              aF()
            },
            children: (0, tF.jsxs)("span", {
              className: AF()("WorldCodeAiTopUpBuyLabel", MF && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [QF("superBotXdTopUp:topUp"), (0, tF.jsx)("span", {
                children: "\xb7"
              }), (0, tF.jsx)(VF.e, {
                amount: CF
              })]
            })
          })]
        })]
      });
      var qF
    }
    IF(67079);

    function fF(FF) {
      var cF;
      let {
        kind: IF,
        typedGems: sF,
        onGetHyperRank: kF,
        onNotEnoughGems: QF,
        onUseBotXd: YF,
        onAsk: zF
      } = FF;
      const {
        t: SF
      } = (0, uF.F)(), VF = (0, GF.J)(), {
        status: RF,
        canBuySuperRank: fF
      } = VF, MF = "ok" === (null === (cF = (0, JF.s)()) || void 0 === cF ? void 0 : cF.availability), eF = (0, oF.k)(), [DF, LF] = (0, KF.useState)(null);
      if (null !== DF) return (0, tF.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, tF.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, tF.jsx)(rF.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, tF.jsx)("span", {
            children: null === DF.usageLeft ? SF("superBotXdTopUp:doneNoCount") : SF("superBotXdTopUp:done", {
              left: DF.usageLeft
            })
          })]
        }), (0, tF.jsx)(iF.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: zF,
          children: SF("superBotXdTopUp:ask")
        })]
      });
      const CF = (0, GF.B)(RF, VF),
        xF = (FF, cF) => (0, tF.jsx)(pF, {
          title: FF,
          typedGems: sF,
          usagePointsPerGem: CF ? RF.usagePointsPerGem : null,
          topUp: BF,
          onToppedUp: FF => {
            LF({
              usageLeft: FF
            })
          },
          onNotEnoughGems: QF,
          extraButton: cF && aF
        }),
        aF = MF && (0, tF.jsx)(iF.h, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: YF,
          children: SF("superBotXdTopUp:useBotXd")
        }),
        qF = (0, tF.jsxs)(iF.q, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: kF,
          children: [(0, tF.jsx)(bF.e, {}), " ", SF("homePage:getHyperRank")]
        }),
        PF = "outOfUsage" === IF && !1 === (null === RF || void 0 === RF ? void 0 : RF.isSuper) && !0 === fF,
        TF = PF && CF,
        dF = null !== RF && void 0 !== RF && RF.isSuper ? (0, GF.A)(RF.resetsAt, Date.now()) : null;
      return (0, tF.jsxs)("div", {
        className: AF()("WorldCodeAiOutOfUsage", TF && !eF && "WorldCodeAiOutOfUsage-columns"),
        children: [PF && (0, tF.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: SF("noUsageLeft" === RF.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), PF && eF && (0, tF.jsxs)(tF.Fragment, {
          children: [(0, tF.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [qF, (0, tF.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: SF("superBotXdTopUp:hyperRankPitch")
            })]
          }), TF && (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: SF("superBotXdTopUp:or")
            }), xF(SF("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), PF && !eF && (0, tF.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, tF.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, tF.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, tF.jsx)(bF.e, {}), " ", SF("homePage:hyperRank")]
            }), (0, tF.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: SF("superBotXdTopUp:hyperRankPitch")
            }), (0, tF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: qF
            })]
          }), TF && (0, tF.jsxs)(tF.Fragment, {
            children: [(0, tF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: SF("superBotXdTopUp:or")
            }), (0, tF.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: xF(SF("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), PF && MF && (0, tF.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: aF
        }), "topUp" === IF && xF(SF("superBotXdTopUp:topUpTitle"), !1), !PF && "outOfUsage" === IF && (0, tF.jsxs)(tF.Fragment, {
          children: [(0, tF.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: SF("superBotXdTopUp:outOfUsageTitle")
          }), (0, tF.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, tF.jsx)(rF.b, {
              name: "hourglass"
            }), (0, tF.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, tF.jsx)("b", {
                children: SF(null !== RF && void 0 !== RF && RF.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== dF && (0, tF.jsx)("span", {
                children: dF
              })]
            })]
          }), xF(SF("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67079: () => {}
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);