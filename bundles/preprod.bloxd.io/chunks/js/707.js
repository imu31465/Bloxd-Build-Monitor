export const id = 707;
export const ids = [707];
export const modules = {
  67102: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      WorldCodeAiOutOfUsage: () => HI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1468),
      gI = sI(1829),
      MI = sI(2596),
      OI = sI(1379),
      lI = sI(1747),
      AI = sI(56338),
      cI = sI(56334),
      zI = sI(1895),
      JI = sI(1394),
      qI = sI(4117);
    const XI = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(II, RI) {
        const sI = await JI.userContextManager.getCurrentUserContext(),
          WI = this.unanswered.get(sI.whamm),
          QI = (null === WI || void 0 === WI ? void 0 : WI.gems) === II && WI.usagePointsPerGem === RI ? WI : {
            purchaseId: crypto.randomUUID(),
            gems: II,
            usagePointsPerGem: RI
          };
        let TI;
        this.unanswered.set(sI.whamm, QI);
        try {
          TI = await zI.c.makeSocialApiRequest("/social/super-bot-xd/top-up", sI, QI, {
            retries: 2
          })
        } catch (eI) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", eI), TI = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== TI.outcome && "unreachable" !== TI.outcome && this.unanswered.get(sI.whamm) === QI && this.unanswered.delete(sI.whamm), TI.outcome) {
          case "toppedUp": {
            qI.premiumCurrencyWalletStore.refresh();
            const II = await AI.X.refresh({
              fresh: !0
            });
            return {
              ...TI,
              usageLeft: null === II ? null : (0, AI.T)(II)
            }
          }
          case "notEnoughGems":
            await qI.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await AI.X.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            qI.premiumCurrencyWalletStore.refresh(), AI.X.refresh()
        }
        return TI
      }
    };
    var wI = sI(56366),
      EI = sI(2129),
      kI = sI(3807),
      bI = sI(1575);
    const xI = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function SI(II) {
      let {
        title: RI,
        typedGems: sI,
        usagePointsPerGem: QI,
        topUp: MI,
        extraButton: OI,
        onToppedUp: lI,
        onNotEnoughGems: AI
      } = II;
      const {
        t: zI
      } = (0, eI.H)(), JI = (0, qI.usePremiumCurrencyBalance)(), XI = (0, WI.useRef)(null), [wI, SI] = (0, WI.useState)(null === sI ? null : String(sI)), HI = null !== wI && void 0 !== wI ? wI : String(function(II) {
        return Math.max(cI.l, Math.min(100, null !== II && void 0 !== II ? II : 100))
      }(JI));
      (0, WI.useEffect)((() => {
        null === wI && null !== JI && null !== XI.current && (XI.current.value = HI, SI(HI))
      }), [wI, JI, HI]);
      const [pI, vI] = (0, WI.useState)(!1), [KI, rI] = (0, WI.useState)(null), dI = function(II) {
        return /^\d+$/.test(II.trim()) ? Number(II.trim()) : 0
      }(HI), jI = dI < cI.l, nI = async () => {
        if (jI || null === QI || pI) return;
        vI(!0), rI(null), SI(HI);
        const II = await MI.buy(dI, QI);
        switch (vI(!1), II.outcome) {
          case "toppedUp":
            return void lI(II.usageLeft);
          case "notEnoughGems":
            return void AI(dI);
          default:
            rI(II.outcome)
        }
      };
      return (0, bI.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, bI.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, bI.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: RI
          }), (0, bI.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [zI("superBotXdTopUp:youHave"), " ", (0, bI.jsx)(kI.c, {
              className: "WorldCodeAiGemAmount",
              amount: JI
            })]
          })]
        }), (0, bI.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, bI.jsx)(kI.e, {
            className: "WorldCodeAiTopUpGem"
          }), (0, bI.jsx)(EI.d, {
            domRef: XI,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: HI,
            ariaLabel: zI("superBotXdTopUp:gemsToSpend"),
            onValueChange: II => {
              SI(II), rI(null)
            },
            onEnter: () => {
              nI()
            }
          }), null !== QI && (0, bI.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: zI("superBotXdTopUp:usagePreview", {
              usage: (ZI = dI * QI, (Math.round(100 * ZI) / 100).toLocaleString())
            })
          })]
        }), (0, bI.jsx)("div", {
          className: TI()("WorldCodeAiTopUpRule", jI && "WorldCodeAiTopUpRule-warning"),
          children: zI("superBotXdTopUp:rule", {
            min: cI.l
          })
        }), null === QI && (0, bI.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: zI("superBotXdTopUp:notSold")
        }), null !== KI && null !== QI && (0, bI.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: zI(xI[KI])
        }), (0, bI.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [OI, (0, bI.jsx)(gI.s, {
            className: "WorldCodeAiTopUpBuy",
            disabled: jI || null === QI,
            loading: pI,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              nI()
            },
            children: (0, bI.jsxs)("span", {
              className: TI()("WorldCodeAiTopUpBuyLabel", pI && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [zI("superBotXdTopUp:topUp"), (0, bI.jsx)("span", {
                children: "\xb7"
              }), (0, bI.jsx)(kI.c, {
                amount: dI
              })]
            })
          })]
        })]
      });
      var ZI
    }
    sI(67111);

    function HI(II) {
      var RI;
      let {
        kind: sI,
        typedGems: QI,
        onGetHyperRank: cI,
        onNotEnoughGems: zI,
        onUseBotXd: JI,
        onAsk: qI
      } = II;
      const {
        t: EI
      } = (0, eI.H)(), kI = (0, AI.$)(), {
        status: xI,
        canBuySuperRank: HI
      } = kI, pI = "ok" === (null === (RI = (0, wI.w)()) || void 0 === RI ? void 0 : RI.availability), vI = (0, OI.g)(), [KI, rI] = (0, WI.useState)(null);
      if (null !== KI) return (0, bI.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, bI.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, bI.jsx)(lI.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, bI.jsx)("span", {
            children: null === KI.usageLeft ? EI("superBotXdTopUp:doneNoCount") : EI("superBotXdTopUp:done", {
              left: KI.usageLeft
            })
          })]
        }), (0, bI.jsx)(gI.s, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: qI,
          children: EI("superBotXdTopUp:ask")
        })]
      });
      const dI = (0, AI.P)(xI, kI),
        jI = (II, RI) => (0, bI.jsx)(SI, {
          title: II,
          typedGems: QI,
          usagePointsPerGem: dI ? xI.usagePointsPerGem : null,
          topUp: XI,
          onToppedUp: II => {
            rI({
              usageLeft: II
            })
          },
          onNotEnoughGems: zI,
          extraButton: RI && nI
        }),
        nI = pI && (0, bI.jsx)(gI.k, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: JI,
          children: EI("superBotXdTopUp:useBotXd")
        }),
        ZI = (0, bI.jsxs)(gI.z, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: cI,
          children: [(0, bI.jsx)(MI.e, {}), " ", EI("homePage:getHyperRank")]
        }),
        LI = "outOfUsage" === sI && !1 === (null === xI || void 0 === xI ? void 0 : xI.isSuper) && !0 === HI,
        CI = LI && dI,
        FI = null !== xI && void 0 !== xI && xI.isSuper ? (0, AI.L)(xI.resetsAt, Date.now()) : null;
      return (0, bI.jsxs)("div", {
        className: TI()("WorldCodeAiOutOfUsage", CI && !vI && "WorldCodeAiOutOfUsage-columns"),
        children: [LI && (0, bI.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: EI("noUsageLeft" === xI.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), LI && vI && (0, bI.jsxs)(bI.Fragment, {
          children: [(0, bI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [ZI, (0, bI.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: EI("superBotXdTopUp:hyperRankPitch")
            })]
          }), CI && (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: EI("superBotXdTopUp:or")
            }), jI(EI("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), LI && !vI && (0, bI.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, bI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, bI.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, bI.jsx)(MI.e, {}), " ", EI("homePage:hyperRank")]
            }), (0, bI.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: EI("superBotXdTopUp:hyperRankPitch")
            }), (0, bI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: ZI
            })]
          }), CI && (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: EI("superBotXdTopUp:or")
            }), (0, bI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: jI(EI("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), LI && pI && (0, bI.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: nI
        }), "topUp" === sI && jI(EI("superBotXdTopUp:topUpTitle"), !1), !LI && "outOfUsage" === sI && (0, bI.jsxs)(bI.Fragment, {
          children: [(0, bI.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: EI("superBotXdTopUp:outOfUsageTitle")
          }), (0, bI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, bI.jsx)(lI.b, {
              name: "hourglass"
            }), (0, bI.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, bI.jsx)("b", {
                children: EI(null !== xI && void 0 !== xI && xI.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== FI && (0, bI.jsx)("span", {
                children: FI
              })]
            })]
          }), jI(EI("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67111: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);