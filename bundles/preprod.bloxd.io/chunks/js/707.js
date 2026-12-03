export const id = 707;
export const ids = [707];
export const modules = {
  67339: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      WorldCodeAiOutOfUsage: () => GU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1424),
      nU = FU(1796),
      NU = FU(2557),
      dU = FU(1338),
      AU = FU(1712),
      oU = FU(56513),
      WU = FU(56504),
      KU = FU(1849),
      xU = FU(1345),
      LU = FU(4157);
    const eU = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(UU, uU) {
        const FU = await xU.userContextManager.getCurrentUserContext(),
          tU = this.unanswered.get(FU.whamm),
          aU = (null === tU || void 0 === tU ? void 0 : tU.gems) === UU && tU.usagePointsPerGem === uU ? tU : {
            purchaseId: crypto.randomUUID(),
            gems: UU,
            usagePointsPerGem: uU
          };
        let gU;
        this.unanswered.set(FU.whamm, aU);
        try {
          gU = await KU.e.makeSocialApiRequest("/social/super-bot-xd/top-up", FU, aU, {
            retries: 2
          })
        } catch (pU) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", pU), gU = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== gU.outcome && "unreachable" !== gU.outcome && this.unanswered.get(FU.whamm) === aU && this.unanswered.delete(FU.whamm), gU.outcome) {
          case "toppedUp": {
            LU.premiumCurrencyWalletStore.refresh();
            const UU = await oU.S.refresh({
              fresh: !0
            });
            return {
              ...gU,
              usageLeft: null === UU ? null : (0, oU.P)(UU)
            }
          }
          case "notEnoughGems":
            await LU.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await oU.S.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            LU.premiumCurrencyWalletStore.refresh(), oU.S.refresh()
        }
        return gU
      }
    };
    var bU = FU(56546),
      qU = FU(2075),
      CU = FU(3826),
      vU = FU(1548);
    const iU = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function sU(UU) {
      let {
        title: uU,
        typedGems: FU,
        usagePointsPerGem: aU,
        topUp: NU,
        extraButton: dU,
        onToppedUp: AU,
        onNotEnoughGems: oU
      } = UU;
      const {
        t: KU
      } = (0, pU.C)(), xU = (0, LU.usePremiumCurrencyBalance)(), eU = (0, tU.useRef)(null), [bU, sU] = (0, tU.useState)(null === FU ? null : String(FU)), GU = null !== bU && void 0 !== bU ? bU : String(function(UU) {
        return Math.max(WU.k, Math.min(100, null !== UU && void 0 !== UU ? UU : 100))
      }(xU));
      (0, tU.useEffect)((() => {
        null === bU && null !== xU && null !== eU.current && (eU.current.value = GU, sU(GU))
      }), [bU, xU, GU]);
      const [PU, hU] = (0, tU.useState)(!1), [EU, yU] = (0, tU.useState)(null), cU = function(UU) {
        return /^\d+$/.test(UU.trim()) ? Number(UU.trim()) : 0
      }(GU), zU = cU < WU.k, JU = async () => {
        if (zU || null === aU || PU) return;
        hU(!0), yU(null), sU(GU);
        const UU = await NU.buy(cU, aU);
        switch (hU(!1), UU.outcome) {
          case "toppedUp":
            return void AU(UU.usageLeft);
          case "notEnoughGems":
            return void oU(cU);
          default:
            yU(UU.outcome)
        }
      };
      return (0, vU.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, vU.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, vU.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: uU
          }), (0, vU.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [KU("superBotXdTopUp:youHave"), " ", (0, vU.jsx)(CU.d, {
              className: "WorldCodeAiGemAmount",
              amount: xU
            })]
          })]
        }), (0, vU.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, vU.jsx)(CU.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, vU.jsx)(qU.c, {
            domRef: eU,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: GU,
            ariaLabel: KU("superBotXdTopUp:gemsToSpend"),
            onValueChange: UU => {
              sU(UU), yU(null)
            },
            onEnter: () => {
              JU()
            }
          }), null !== aU && (0, vU.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: KU("superBotXdTopUp:usagePreview", {
              usage: (SU = cU * aU, (Math.round(100 * SU) / 100).toLocaleString())
            })
          })]
        }), (0, vU.jsx)("div", {
          className: gU()("WorldCodeAiTopUpRule", zU && "WorldCodeAiTopUpRule-warning"),
          children: KU("superBotXdTopUp:rule", {
            min: WU.k
          })
        }), null === aU && (0, vU.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: KU("superBotXdTopUp:notSold")
        }), null !== EU && null !== aU && (0, vU.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: KU(iU[EU])
        }), (0, vU.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [dU, (0, vU.jsx)(nU.r, {
            className: "WorldCodeAiTopUpBuy",
            disabled: zU || null === aU,
            loading: PU,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              JU()
            },
            children: (0, vU.jsxs)("span", {
              className: gU()("WorldCodeAiTopUpBuyLabel", PU && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [KU("superBotXdTopUp:topUp"), (0, vU.jsx)("span", {
                children: "\xb7"
              }), (0, vU.jsx)(CU.d, {
                amount: cU
              })]
            })
          })]
        })]
      });
      var SU
    }
    FU(67348);

    function GU(UU) {
      var uU;
      let {
        kind: FU,
        typedGems: aU,
        onGetHyperRank: WU,
        onNotEnoughGems: KU,
        onUseBotXd: xU,
        onAsk: LU
      } = UU;
      const {
        t: qU
      } = (0, pU.C)(), CU = (0, oU.T)(), {
        status: iU,
        canBuySuperRank: GU
      } = CU, PU = "ok" === (null === (uU = (0, bU.r)()) || void 0 === uU ? void 0 : uU.availability), hU = (0, dU.g)(), [EU, yU] = (0, tU.useState)(null);
      if (null !== EU) return (0, vU.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, vU.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, vU.jsx)(AU.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, vU.jsx)("span", {
            children: null === EU.usageLeft ? qU("superBotXdTopUp:doneNoCount") : qU("superBotXdTopUp:done", {
              left: EU.usageLeft
            })
          })]
        }), (0, vU.jsx)(nU.r, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: LU,
          children: qU("superBotXdTopUp:ask")
        })]
      });
      const cU = (0, oU.M)(iU, CU),
        zU = (UU, uU) => (0, vU.jsx)(sU, {
          title: UU,
          typedGems: aU,
          usagePointsPerGem: cU ? iU.usagePointsPerGem : null,
          topUp: eU,
          onToppedUp: UU => {
            yU({
              usageLeft: UU
            })
          },
          onNotEnoughGems: KU,
          extraButton: uU && JU
        }),
        JU = PU && (0, vU.jsx)(nU.j, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: xU,
          children: qU("superBotXdTopUp:useBotXd")
        }),
        SU = (0, vU.jsxs)(nU.z, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: WU,
          children: [(0, vU.jsx)(NU.b, {}), " ", qU("homePage:getHyperRank")]
        }),
        ZU = "outOfUsage" === FU && !1 === (null === iU || void 0 === iU ? void 0 : iU.isSuper) && !0 === GU,
        jU = ZU && cU,
        QU = null !== iU && void 0 !== iU && iU.isSuper ? (0, oU.J)(iU.resetsAt, Date.now()) : null;
      return (0, vU.jsxs)("div", {
        className: gU()("WorldCodeAiOutOfUsage", jU && !hU && "WorldCodeAiOutOfUsage-columns"),
        children: [ZU && (0, vU.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: qU("noUsageLeft" === iU.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), ZU && hU && (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [SU, (0, vU.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: qU("superBotXdTopUp:hyperRankPitch")
            })]
          }), jU && (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: qU("superBotXdTopUp:or")
            }), zU(qU("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), ZU && !hU && (0, vU.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, vU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, vU.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, vU.jsx)(NU.b, {}), " ", qU("homePage:hyperRank")]
            }), (0, vU.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: qU("superBotXdTopUp:hyperRankPitch")
            }), (0, vU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: SU
            })]
          }), jU && (0, vU.jsxs)(vU.Fragment, {
            children: [(0, vU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: qU("superBotXdTopUp:or")
            }), (0, vU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: zU(qU("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), ZU && PU && (0, vU.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: JU
        }), "topUp" === FU && zU(qU("superBotXdTopUp:topUpTitle"), !1), !ZU && "outOfUsage" === FU && (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: qU("superBotXdTopUp:outOfUsageTitle")
          }), (0, vU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, vU.jsx)(AU.c, {
              name: "hourglass"
            }), (0, vU.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, vU.jsx)("b", {
                children: qU(null !== iU && void 0 !== iU && iU.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== QU && (0, vU.jsx)("span", {
                children: QU
              })]
            })]
          }), zU(qU("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67348: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);