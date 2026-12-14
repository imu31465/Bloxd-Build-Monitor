export const id = 378;
export const ids = [378];
export const modules = {
  64862: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      WorldCodeAiOutOfUsage: () => UT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(1828),
      GT = NT(2646),
      oT = NT(1535),
      VT = NT(1332),
      hT = NT(1763),
      mT = NT(53672),
      WT = NT(53663),
      BT = NT(1876),
      FT = NT(1345),
      RT = NT(4393);
    const ST = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(TT, wT) {
        const NT = await FT.userContextManager.getCurrentUserContext(),
          dT = this.unanswered.get(NT.whamm),
          yT = (null === dT || void 0 === dT ? void 0 : dT.gems) === TT && dT.usagePointsPerGem === wT ? dT : {
            purchaseId: crypto.randomUUID(),
            gems: TT,
            usagePointsPerGem: wT
          };
        let rT;
        this.unanswered.set(NT.whamm, yT);
        try {
          rT = await BT.e.makeSocialApiRequest("/social/super-bot-xd/top-up", NT, yT, {
            retries: 2
          })
        } catch (xT) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", xT), rT = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== rT.outcome && "unreachable" !== rT.outcome && this.unanswered.get(NT.whamm) === yT && this.unanswered.delete(NT.whamm), rT.outcome) {
          case "toppedUp": {
            RT.premiumCurrencyWalletStore.refresh();
            const TT = await mT._.refresh({
              fresh: !0
            });
            return {
              ...rT,
              usageLeft: null === TT ? null : (0, mT.W)(TT)
            }
          }
          case "notEnoughGems":
            await RT.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await mT._.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            RT.premiumCurrencyWalletStore.refresh(), mT._.refresh()
        }
        return rT
      }
    };
    var AT = NT(53699),
      DT = NT(2139),
      MT = NT(4044),
      uT = NT(1513);
    const fT = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function kT(TT) {
      let {
        title: wT,
        typedGems: NT,
        usagePointsPerGem: yT,
        topUp: GT,
        extraButtons: oT,
        onToppedUp: VT,
        onNotEnoughGems: hT
      } = TT;
      const {
        t: mT
      } = (0, xT.G)(), BT = (0, RT.usePremiumCurrencyBalance)(), FT = (0, dT.useRef)(null), [ST, AT] = (0, dT.useState)(null === NT ? null : String(NT)), kT = null !== ST && void 0 !== ST ? ST : String(function(TT) {
        return Math.max(WT.j, Math.min(100, null !== TT && void 0 !== TT ? TT : 100))
      }(BT));
      (0, dT.useEffect)((() => {
        null === ST && null !== BT && null !== FT.current && (FT.current.value = kT, AT(kT))
      }), [ST, BT, kT]);
      const [XT, UT] = (0, dT.useState)(!1), [lT, bT] = (0, dT.useState)(null), gT = function(TT) {
        return /^\d+$/.test(TT.trim()) ? Number(TT.trim()) : 0
      }(kT), eT = gT < WT.j, LT = async () => {
        if (eT || null === yT || XT) return;
        UT(!0), bT(null), AT(kT);
        const TT = await GT.buy(gT, yT);
        switch (UT(!1), TT.outcome) {
          case "toppedUp":
            return void VT(TT.usageLeft);
          case "notEnoughGems":
            return void hT(gT);
          default:
            bT(TT.outcome)
        }
      };
      return (0, uT.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, uT.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, uT.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: wT
          }), (0, uT.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [mT("superBotXdTopUp:youHave"), " ", (0, uT.jsx)(MT.d, {
              className: "WorldCodeAiGemAmount",
              amount: BT
            })]
          })]
        }), (0, uT.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, uT.jsx)(MT.e, {
            className: "WorldCodeAiTopUpGem"
          }), (0, uT.jsx)(DT.b, {
            domRef: FT,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: kT,
            ariaLabel: mT("superBotXdTopUp:gemsToSpend"),
            onValueChange: TT => {
              AT(TT), bT(null)
            },
            onEnter: () => {
              LT()
            }
          }), null !== yT && (0, uT.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: mT("superBotXdTopUp:usagePreview", {
              usage: (ET = gT * yT, (Math.round(100 * ET) / 100).toLocaleString())
            })
          })]
        }), (0, uT.jsx)("div", {
          className: rT()("WorldCodeAiTopUpRule", eT && "WorldCodeAiTopUpRule-warning"),
          children: mT("superBotXdTopUp:rule", {
            min: WT.j
          })
        }), null === yT && (0, uT.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: mT("superBotXdTopUp:notSold")
        }), null !== lT && null !== yT && (0, uT.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: mT(fT[lT])
        }), (0, uT.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [oT, (0, uT.jsx)(YT.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: eT || null === yT,
            loading: XT,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              LT()
            },
            children: (0, uT.jsxs)("span", {
              className: rT()("WorldCodeAiTopUpBuyLabel", XT && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [mT("superBotXdTopUp:topUp"), (0, uT.jsx)("span", {
                children: "\xb7"
              }), (0, uT.jsx)(MT.d, {
                amount: gT
              })]
            })
          })]
        })]
      });
      var ET
    }
    var XT = NT(53736);
    NT(64867);

    function UT(TT) {
      var wT, NT;
      let {
        kind: yT,
        typedGems: WT,
        onGetHyperRank: BT,
        onNotEnoughGems: FT,
        onUseBotXd: RT,
        onAskChatGpt: DT,
        onAsk: MT
      } = TT;
      const {
        t: fT
      } = (0, xT.G)(), UT = (0, mT.cb)(), {
        status: lT,
        canBuySuperRank: bT
      } = UT, gT = null !== (wT = null === (NT = (0, AT.t)()) || void 0 === NT ? void 0 : NT.availability) && void 0 !== wT ? wT : "unavailable", eT = "ok" === gT, LT = null !== DT && XT.i[gT], ET = (0, VT.l)(), [iT, cT] = (0, dT.useState)(null);
      if (null !== iT) return (0, uT.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, uT.jsx)(oT.b, {
          children: fT("superBotXdTopUp:topUpTitle")
        }), (0, uT.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, uT.jsx)(hT.d, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, uT.jsx)("span", {
            children: null === iT.usageLeft ? fT("superBotXdTopUp:doneNoCount") : fT("superBotXdTopUp:done", {
              left: iT.usageLeft
            })
          })]
        }), (0, uT.jsx)(YT.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: MT,
          children: fT("superBotXdTopUp:ask")
        })]
      });
      const KT = (0, mT.U)(lT, UT),
        jT = (TT, wT) => (0, uT.jsx)(kT, {
          title: TT,
          typedGems: WT,
          usagePointsPerGem: KT ? lT.usagePointsPerGem : null,
          topUp: ST,
          onToppedUp: TT => {
            cT({
              usageLeft: TT
            })
          },
          onNotEnoughGems: FT,
          extraButtons: wT && PT
        }),
        PT = (eT || LT) && (0, uT.jsxs)(uT.Fragment, {
          children: [eT && (0, uT.jsx)(YT.j, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: RT,
            children: fT("superBotXdTopUp:useBotXd")
          }), LT && (0, uT.jsx)(YT.j, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: DT,
            children: fT("superBotXdTopUp:askChatGpt")
          })]
        }),
        qT = (0, uT.jsxs)(YT.s, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: BT,
          children: [(0, uT.jsx)(GT.c, {}), " ", fT("homePage:getHyperRank")]
        }),
        zT = "outOfUsage" === yT && !1 === (null === lT || void 0 === lT ? void 0 : lT.isSuper) && !0 === bT,
        sT = zT && KT,
        aT = null !== lT && void 0 !== lT && lT.isSuper ? (0, mT.S)(lT.resetsAt, Date.now()) : null;
      return (0, uT.jsxs)("div", {
        className: rT()("WorldCodeAiOutOfUsage", sT && !ET && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, uT.jsx)(oT.b, {
          children: fT("topUp" === yT ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), zT && (0, uT.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: fT("noUsageLeft" === lT.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), zT && ET && (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [qT, (0, uT.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: fT("superBotXdTopUp:hyperRankPitch")
            })]
          }), sT && (0, uT.jsxs)(uT.Fragment, {
            children: [(0, uT.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: fT("superBotXdTopUp:or")
            }), jT(fT("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), zT && !ET && (0, uT.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, uT.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, uT.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, uT.jsx)(GT.c, {}), " ", fT("homePage:hyperRank")]
            }), (0, uT.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: fT("superBotXdTopUp:hyperRankPitch")
            }), (0, uT.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: qT
            })]
          }), sT && (0, uT.jsxs)(uT.Fragment, {
            children: [(0, uT.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: fT("superBotXdTopUp:or")
            }), (0, uT.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: jT(fT("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), zT && PT && (0, uT.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: PT
        }), "topUp" === yT && jT(fT("superBotXdTopUp:superGems"), !1), !zT && "outOfUsage" === yT && (0, uT.jsxs)(uT.Fragment, {
          children: [(0, uT.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, uT.jsx)(hT.d, {
              name: "hourglass"
            }), (0, uT.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, uT.jsx)("b", {
                children: fT(null !== lT && void 0 !== lT && lT.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== aT && (0, uT.jsx)("span", {
                children: aT
              })]
            })]
          }), jT(fT("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  64867: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);