export const id = 411;
export const ids = [411];
export const modules = {
  67511: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      WorldCodeAiOutOfUsage: () => nI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(2008),
      wI = iI(2845),
      MI = iI(1674),
      uI = iI(1477),
      xI = iI(1908),
      kI = iI(56449),
      eI = iI(56445),
      PI = iI(2066),
      DI = iI(1488),
      LI = iI(4752);
    const XI = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(II, JI) {
        const iI = await DI.userContextManager.getCurrentUserContext(),
          pI = this.unanswered.get(iI.whamm),
          rI = (null === pI || void 0 === pI ? void 0 : pI.gems) === II && pI.usagePointsPerGem === JI ? pI : {
            purchaseId: crypto.randomUUID(),
            gems: II,
            usagePointsPerGem: JI
          };
        let mI;
        this.unanswered.set(iI.whamm, rI);
        try {
          mI = await PI.e.makeSocialApiRequest("/social/super-bot-xd/top-up", iI, rI, {
            retries: 2
          })
        } catch (EI) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", EI), mI = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== mI.outcome && "unreachable" !== mI.outcome && this.unanswered.get(iI.whamm) === rI && this.unanswered.delete(iI.whamm), mI.outcome) {
          case "toppedUp": {
            LI.premiumCurrencyWalletStore.refresh();
            const II = await kI.R.refresh({
              fresh: !0
            });
            return {
              ...mI,
              usageLeft: null === II ? null : (0, kI.P)(II)
            }
          }
          case "notEnoughGems":
            await LI.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await kI.R.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            LI.premiumCurrencyWalletStore.refresh(), kI.R.refresh()
        }
        return mI
      }
    };
    var HI = iI(56474),
      qI = iI(2346),
      hI = iI(4334),
      ZI = iI(1453);
    const KI = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function yI(II) {
      let {
        title: JI,
        typedGems: iI,
        usagePointsPerGem: rI,
        topUp: wI,
        extraButtons: MI,
        onToppedUp: uI,
        onNotEnoughGems: xI
      } = II;
      const {
        t: kI
      } = (0, EI.D)(), PI = (0, LI.usePremiumCurrencyBalance)(), DI = (0, pI.useRef)(null), [XI, HI] = (0, pI.useState)(null === iI ? null : String(iI)), yI = null !== XI && void 0 !== XI ? XI : String(function(II) {
        return Math.max(eI.h, Math.min(100, null !== II && void 0 !== II ? II : 100))
      }(PI));
      (0, pI.useEffect)((() => {
        null === XI && null !== PI && null !== DI.current && (DI.current.value = yI, HI(yI))
      }), [XI, PI, yI]);
      const [cI, nI] = (0, pI.useState)(!1), [CI, FI] = (0, pI.useState)(null), NI = function(II) {
        return /^\d+$/.test(II.trim()) ? Number(II.trim()) : 0
      }(yI), AI = NI < eI.h, VI = async () => {
        if (AI || null === rI || cI) return;
        nI(!0), FI(null), HI(yI);
        const II = await wI.buy(NI, rI);
        switch (nI(!1), II.outcome) {
          case "toppedUp":
            return void uI(II.usageLeft);
          case "notEnoughGems":
            return void xI(NI);
          default:
            FI(II.outcome)
        }
      };
      return (0, ZI.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, ZI.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, ZI.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: JI
          }), (0, ZI.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [kI("superBotXdTopUp:youHave"), " ", (0, ZI.jsx)(hI.b, {
              className: "WorldCodeAiGemAmount",
              amount: PI
            })]
          })]
        }), (0, ZI.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, ZI.jsx)(hI.f, {
            className: "WorldCodeAiTopUpGem"
          }), (0, ZI.jsx)(qI.e, {
            domRef: DI,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: yI,
            ariaLabel: kI("superBotXdTopUp:gemsToSpend"),
            onValueChange: II => {
              HI(II), FI(null)
            },
            onEnter: () => {
              VI()
            }
          }), null !== rI && (0, ZI.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: kI("superBotXdTopUp:usagePreview", {
              usage: (bI = NI * rI, (Math.round(100 * bI) / 100).toLocaleString())
            })
          })]
        }), (0, ZI.jsx)("div", {
          className: mI()("WorldCodeAiTopUpRule", AI && "WorldCodeAiTopUpRule-warning"),
          children: kI("superBotXdTopUp:rule", {
            min: eI.h
          })
        }), null === rI && (0, ZI.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: kI("superBotXdTopUp:notSold")
        }), null !== CI && null !== rI && (0, ZI.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: kI(KI[CI])
        }), (0, ZI.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [MI, (0, ZI.jsx)(gI.p, {
            className: "WorldCodeAiTopUpBuy",
            disabled: AI || null === rI,
            loading: cI,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              VI()
            },
            children: (0, ZI.jsxs)("span", {
              className: mI()("WorldCodeAiTopUpBuyLabel", cI && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [kI("superBotXdTopUp:topUp"), (0, ZI.jsx)("span", {
                children: "\xb7"
              }), (0, ZI.jsx)(hI.b, {
                amount: NI
              })]
            })
          })]
        })]
      });
      var bI
    }
    var cI = iI(56491);
    iI(67515);

    function nI(II) {
      var JI, iI;
      let {
        kind: rI,
        typedGems: eI,
        onGetHyperRank: PI,
        onNotEnoughGems: DI,
        onUseBotXd: LI,
        onAskChatGpt: qI,
        onAsk: hI
      } = II;
      const {
        t: KI
      } = (0, EI.D)(), nI = (0, kI.S)(), {
        status: CI,
        canBuySuperRank: FI
      } = nI, NI = null !== (JI = null === (iI = (0, HI.p)()) || void 0 === iI ? void 0 : iI.availability) && void 0 !== JI ? JI : "unavailable", AI = "ok" === NI, VI = null !== qI && cI.i[NI], bI = (0, uI.w)(), [WI, GI] = (0, pI.useState)(null);
      if (null !== WI) return (0, ZI.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, ZI.jsx)(MI.b, {
          children: KI("superBotXdTopUp:topUpTitle")
        }), (0, ZI.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, ZI.jsx)(xI.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, ZI.jsx)("span", {
            children: null === WI.usageLeft ? KI("superBotXdTopUp:doneNoCount") : KI("superBotXdTopUp:done", {
              left: WI.usageLeft
            })
          })]
        }), (0, ZI.jsx)(gI.p, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: hI,
          children: KI("superBotXdTopUp:ask")
        })]
      });
      const jI = (0, kI.L)(CI, nI),
        oI = (II, JI) => (0, ZI.jsx)(yI, {
          title: II,
          typedGems: eI,
          usagePointsPerGem: jI ? CI.usagePointsPerGem : null,
          topUp: XI,
          onToppedUp: II => {
            GI({
              usageLeft: II
            })
          },
          onNotEnoughGems: DI,
          extraButtons: JI && fI
        }),
        fI = (AI || VI) && (0, ZI.jsxs)(ZI.Fragment, {
          children: [AI && (0, ZI.jsx)(gI.k, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: LI,
            children: KI("superBotXdTopUp:useBotXd")
          }), VI && (0, ZI.jsx)(gI.k, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: qI,
            children: KI("superBotXdTopUp:askChatGpt")
          })]
        }),
        sI = (0, ZI.jsxs)(gI.w, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: PI,
          children: [(0, ZI.jsx)(wI.c, {}), " ", KI("homePage:getHyperRank")]
        }),
        tI = "outOfUsage" === rI && !1 === (null === CI || void 0 === CI ? void 0 : CI.isSuper) && !0 === FI,
        SI = tI && jI,
        TI = null !== CI && void 0 !== CI && CI.isSuper ? (0, kI.K)(CI.resetsAt, Date.now()) : null;
      return (0, ZI.jsxs)("div", {
        className: mI()("WorldCodeAiOutOfUsage", SI && !bI && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, ZI.jsx)(MI.b, {
          children: KI("topUp" === rI ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), tI && (0, ZI.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: KI("noUsageLeft" === CI.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), tI && bI && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [sI, (0, ZI.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: KI("superBotXdTopUp:hyperRankPitch")
            })]
          }), SI && (0, ZI.jsxs)(ZI.Fragment, {
            children: [(0, ZI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: KI("superBotXdTopUp:or")
            }), oI(KI("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), tI && !bI && (0, ZI.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, ZI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, ZI.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, ZI.jsx)(wI.c, {}), " ", KI("homePage:hyperRank")]
            }), (0, ZI.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: KI("superBotXdTopUp:hyperRankPitch")
            }), (0, ZI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: sI
            })]
          }), SI && (0, ZI.jsxs)(ZI.Fragment, {
            children: [(0, ZI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: KI("superBotXdTopUp:or")
            }), (0, ZI.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: oI(KI("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), tI && fI && (0, ZI.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: fI
        }), "topUp" === rI && oI(KI("superBotXdTopUp:superGems"), !1), !tI && "outOfUsage" === rI && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, ZI.jsx)(xI.d, {
              name: "hourglass"
            }), (0, ZI.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, ZI.jsx)("b", {
                children: KI(null !== CI && void 0 !== CI && CI.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== TI && (0, ZI.jsx)("span", {
                children: TI
              })]
            })]
          }), oI(KI("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67515: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);