export const id = 720;
export const ids = [720];
export const modules = {
  68567: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      WorldCodeAiOutOfUsage: () => iN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1441),
      KN = eN(1797),
      HN = eN(2594),
      FN = eN(1368),
      fN = eN(1709),
      rN = eN(57710),
      dN = eN(57706),
      LN = eN(1862),
      BN = eN(1375),
      jN = eN(4334);
    const TN = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(NN, nN) {
        const eN = await BN.userContextManager.getCurrentUserContext(),
          tN = this.unanswered.get(eN.whamm),
          ON = (null === tN || void 0 === tN ? void 0 : tN.gems) === NN && tN.usagePointsPerGem === nN ? tN : {
            purchaseId: crypto.randomUUID(),
            gems: NN,
            usagePointsPerGem: nN
          };
        let VN;
        this.unanswered.set(eN.whamm, ON);
        try {
          VN = await LN.d.makeSocialApiRequest("/social/super-bot-xd/top-up", eN, ON, {
            retries: 2
          })
        } catch (uN) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", uN), VN = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== VN.outcome && "unreachable" !== VN.outcome && this.unanswered.get(eN.whamm) === ON && this.unanswered.delete(eN.whamm), VN.outcome) {
          case "toppedUp": {
            jN.premiumCurrencyWalletStore.refresh();
            const NN = await rN.N.refresh({
              fresh: !0
            });
            return {
              ...VN,
              usageLeft: null === NN ? null : (0, rN.M)(NN)
            }
          }
          case "notEnoughGems":
            await jN.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await rN.N.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            jN.premiumCurrencyWalletStore.refresh(), rN.N.refresh()
        }
        return VN
      }
    };
    var hN = eN(57730),
      RN = eN(2092),
      XN = eN(3964),
      YN = eN(1521);
    const gN = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function JN(NN) {
      let {
        title: nN,
        typedGems: eN,
        usagePointsPerGem: ON,
        topUp: HN,
        extraButton: FN,
        onToppedUp: fN,
        onNotEnoughGems: rN
      } = NN;
      const {
        t: LN
      } = (0, uN.D)(), BN = (0, jN.usePremiumCurrencyBalance)(), TN = (0, tN.useRef)(null), [hN, JN] = (0, tN.useState)(null === eN ? null : String(eN)), iN = null !== hN && void 0 !== hN ? hN : String(function(NN) {
        return Math.max(dN.j, Math.min(100, null !== NN && void 0 !== NN ? NN : 100))
      }(BN));
      (0, tN.useEffect)((() => {
        null === hN && null !== BN && null !== TN.current && (TN.current.value = iN, JN(iN))
      }), [hN, BN, iN]);
      const [wN, ZN] = (0, tN.useState)(!1), [bN, GN] = (0, tN.useState)(null), sN = function(NN) {
        return /^\d+$/.test(NN.trim()) ? Number(NN.trim()) : 0
      }(iN), cN = sN < dN.j, oN = async () => {
        if (cN || null === ON || wN) return;
        ZN(!0), GN(null), JN(iN);
        const NN = await HN.buy(sN, ON);
        switch (ZN(!1), NN.outcome) {
          case "toppedUp":
            return void fN(NN.usageLeft);
          case "notEnoughGems":
            return void rN(sN);
          default:
            GN(NN.outcome)
        }
      };
      return (0, YN.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, YN.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, YN.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: nN
          }), (0, YN.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [LN("superBotXdTopUp:youHave"), " ", (0, YN.jsx)(XN.e, {
              className: "WorldCodeAiGemAmount",
              amount: BN
            })]
          })]
        }), (0, YN.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, YN.jsx)(XN.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, YN.jsx)(RN.d, {
            domRef: TN,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: iN,
            ariaLabel: LN("superBotXdTopUp:gemsToSpend"),
            onValueChange: NN => {
              JN(NN), GN(null)
            },
            onEnter: () => {
              oN()
            }
          }), null !== ON && (0, YN.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: LN("superBotXdTopUp:usagePreview", {
              usage: (yN = sN * ON, (Math.round(100 * yN) / 100).toLocaleString())
            })
          })]
        }), (0, YN.jsx)("div", {
          className: VN()("WorldCodeAiTopUpRule", cN && "WorldCodeAiTopUpRule-warning"),
          children: LN("superBotXdTopUp:rule", {
            min: dN.j
          })
        }), null === ON && (0, YN.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: LN("superBotXdTopUp:notSold")
        }), null !== bN && null !== ON && (0, YN.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: LN(gN[bN])
        }), (0, YN.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [FN, (0, YN.jsx)(KN.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: cN || null === ON,
            loading: wN,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              oN()
            },
            children: (0, YN.jsxs)("span", {
              className: VN()("WorldCodeAiTopUpBuyLabel", wN && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [LN("superBotXdTopUp:topUp"), (0, YN.jsx)("span", {
                children: "\xb7"
              }), (0, YN.jsx)(XN.e, {
                amount: sN
              })]
            })
          })]
        })]
      });
      var yN
    }
    eN(68574);

    function iN(NN) {
      var nN;
      let {
        kind: eN,
        typedGems: ON,
        onGetHyperRank: dN,
        onNotEnoughGems: LN,
        onUseBotXd: BN,
        onAsk: jN
      } = NN;
      const {
        t: RN
      } = (0, uN.D)(), XN = (0, rN.Q)(), {
        status: gN,
        canBuySuperRank: iN
      } = XN, wN = "ok" === (null === (nN = (0, hN.p)()) || void 0 === nN ? void 0 : nN.availability), ZN = (0, FN.n)(), [bN, GN] = (0, tN.useState)(null);
      if (null !== bN) return (0, YN.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, YN.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, YN.jsx)(fN.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, YN.jsx)("span", {
            children: null === bN.usageLeft ? RN("superBotXdTopUp:doneNoCount") : RN("superBotXdTopUp:done", {
              left: bN.usageLeft
            })
          })]
        }), (0, YN.jsx)(KN.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: jN,
          children: RN("superBotXdTopUp:ask")
        })]
      });
      const sN = (0, rN.I)(gN, XN),
        cN = (NN, nN) => (0, YN.jsx)(JN, {
          title: NN,
          typedGems: ON,
          usagePointsPerGem: sN ? gN.usagePointsPerGem : null,
          topUp: TN,
          onToppedUp: NN => {
            GN({
              usageLeft: NN
            })
          },
          onNotEnoughGems: LN,
          extraButton: nN && oN
        }),
        oN = wN && (0, YN.jsx)(KN.h, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: BN,
          children: RN("superBotXdTopUp:useBotXd")
        }),
        yN = (0, YN.jsxs)(KN.v, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: dN,
          children: [(0, YN.jsx)(HN.e, {}), " ", RN("homePage:getHyperRank")]
        }),
        CN = "outOfUsage" === eN && !1 === (null === gN || void 0 === gN ? void 0 : gN.isSuper) && !0 === iN,
        MN = CN && sN,
        DN = null !== gN && void 0 !== gN && gN.isSuper ? (0, rN.E)(gN.resetsAt, Date.now()) : null;
      return (0, YN.jsxs)("div", {
        className: VN()("WorldCodeAiOutOfUsage", MN && !ZN && "WorldCodeAiOutOfUsage-columns"),
        children: [CN && (0, YN.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: RN("noUsageLeft" === gN.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), CN && ZN && (0, YN.jsxs)(YN.Fragment, {
          children: [(0, YN.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [yN, (0, YN.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: RN("superBotXdTopUp:hyperRankPitch")
            })]
          }), MN && (0, YN.jsxs)(YN.Fragment, {
            children: [(0, YN.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: RN("superBotXdTopUp:or")
            }), cN(RN("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), CN && !ZN && (0, YN.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, YN.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, YN.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, YN.jsx)(HN.e, {}), " ", RN("homePage:hyperRank")]
            }), (0, YN.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: RN("superBotXdTopUp:hyperRankPitch")
            }), (0, YN.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: yN
            })]
          }), MN && (0, YN.jsxs)(YN.Fragment, {
            children: [(0, YN.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: RN("superBotXdTopUp:or")
            }), (0, YN.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: cN(RN("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), CN && wN && (0, YN.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: oN
        }), "topUp" === eN && cN(RN("superBotXdTopUp:topUpTitle"), !1), !CN && "outOfUsage" === eN && (0, YN.jsxs)(YN.Fragment, {
          children: [(0, YN.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: RN("superBotXdTopUp:outOfUsageTitle")
          }), (0, YN.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, YN.jsx)(fN.d, {
              name: "hourglass"
            }), (0, YN.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, YN.jsx)("b", {
                children: RN(null !== gN && void 0 !== gN && gN.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== DN && (0, YN.jsx)("span", {
                children: DN
              })]
            })]
          }), cN(RN("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  68574: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);