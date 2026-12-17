export const id = 408;
export const ids = [408];
export const modules = {
  67183: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      WorldCodeAiOutOfUsage: () => AO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1940),
      kO = MO(2768),
      aO = MO(1602),
      QO = MO(1407),
      LO = MO(1844),
      gO = MO(55798),
      zO = MO(55793),
      EO = MO(1989),
      PO = MO(1415),
      xO = MO(4571);
    const XO = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(OO, DO) {
        const MO = await PO.userContextManager.getCurrentUserContext(),
          TO = this.unanswered.get(MO.whamm),
          SO = (null === TO || void 0 === TO ? void 0 : TO.gems) === OO && TO.usagePointsPerGem === DO ? TO : {
            purchaseId: crypto.randomUUID(),
            gems: OO,
            usagePointsPerGem: DO
          };
        let HO;
        this.unanswered.set(MO.whamm, SO);
        try {
          HO = await EO.d.makeSocialApiRequest("/social/super-bot-xd/top-up", MO, SO, {
            retries: 2
          })
        } catch (IO) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", IO), HO = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== HO.outcome && "unreachable" !== HO.outcome && this.unanswered.get(MO.whamm) === SO && this.unanswered.delete(MO.whamm), HO.outcome) {
          case "toppedUp": {
            xO.premiumCurrencyWalletStore.refresh();
            const OO = await gO.U.refresh({
              fresh: !0
            });
            return {
              ...HO,
              usageLeft: null === OO ? null : (0, gO.R)(OO)
            }
          }
          case "notEnoughGems":
            await xO.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await gO.U.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            xO.premiumCurrencyWalletStore.refresh(), gO.U.refresh()
        }
        return HO
      }
    };
    var pO = MO(55821),
      wO = MO(2236),
      CO = MO(4203),
      ZO = MO(1386);
    const KO = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function UO(OO) {
      let {
        title: DO,
        typedGems: MO,
        usagePointsPerGem: SO,
        topUp: kO,
        extraButtons: aO,
        onToppedUp: QO,
        onNotEnoughGems: LO
      } = OO;
      const {
        t: gO
      } = (0, IO.E)(), EO = (0, xO.usePremiumCurrencyBalance)(), PO = (0, TO.useRef)(null), [XO, pO] = (0, TO.useState)(null === MO ? null : String(MO)), UO = null !== XO && void 0 !== XO ? XO : String(function(OO) {
        return Math.max(zO.j, Math.min(100, null !== OO && void 0 !== OO ? OO : 100))
      }(EO));
      (0, TO.useEffect)((() => {
        null === XO && null !== EO && null !== PO.current && (PO.current.value = UO, pO(UO))
      }), [XO, EO, UO]);
      const [sO, AO] = (0, TO.useState)(!1), [RO, jO] = (0, TO.useState)(null), eO = function(OO) {
        return /^\d+$/.test(OO.trim()) ? Number(OO.trim()) : 0
      }(UO), yO = eO < zO.j, iO = async () => {
        if (yO || null === SO || sO) return;
        AO(!0), jO(null), pO(UO);
        const OO = await kO.buy(eO, SO);
        switch (AO(!1), OO.outcome) {
          case "toppedUp":
            return void QO(OO.usageLeft);
          case "notEnoughGems":
            return void LO(eO);
          default:
            jO(OO.outcome)
        }
      };
      return (0, ZO.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, ZO.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, ZO.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: DO
          }), (0, ZO.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [gO("superBotXdTopUp:youHave"), " ", (0, ZO.jsx)(CO.j, {
              className: "WorldCodeAiGemAmount",
              amount: EO
            })]
          })]
        }), (0, ZO.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, ZO.jsx)(CO.k, {
            className: "WorldCodeAiTopUpGem"
          }), (0, ZO.jsx)(wO.b, {
            domRef: PO,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: UO,
            ariaLabel: gO("superBotXdTopUp:gemsToSpend"),
            onValueChange: OO => {
              pO(OO), jO(null)
            },
            onEnter: () => {
              iO()
            }
          }), null !== SO && (0, ZO.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: gO("superBotXdTopUp:usagePreview", {
              usage: (YO = eO * SO, (Math.round(100 * YO) / 100).toLocaleString())
            })
          })]
        }), (0, ZO.jsx)("div", {
          className: HO()("WorldCodeAiTopUpRule", yO && "WorldCodeAiTopUpRule-warning"),
          children: gO("superBotXdTopUp:rule", {
            min: zO.j
          })
        }), null === SO && (0, ZO.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: gO("superBotXdTopUp:notSold")
        }), null !== RO && null !== SO && (0, ZO.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: gO(KO[RO])
        }), (0, ZO.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [aO, (0, ZO.jsx)(uO.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: yO || null === SO,
            loading: sO,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              iO()
            },
            children: (0, ZO.jsxs)("span", {
              className: HO()("WorldCodeAiTopUpBuyLabel", sO && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [gO("superBotXdTopUp:topUp"), (0, ZO.jsx)("span", {
                children: "\xb7"
              }), (0, ZO.jsx)(CO.j, {
                amount: eO
              })]
            })
          })]
        })]
      });
      var YO
    }
    var sO = MO(55856);
    MO(67189);

    function AO(OO) {
      var DO, MO;
      let {
        kind: SO,
        typedGems: zO,
        onGetHyperRank: EO,
        onNotEnoughGems: PO,
        onUseBotXd: xO,
        onAskChatGpt: wO,
        onAsk: CO
      } = OO;
      const {
        t: KO
      } = (0, IO.E)(), AO = (0, gO.W)(), {
        status: RO,
        canBuySuperRank: jO
      } = AO, eO = null !== (DO = null === (MO = (0, pO.t)()) || void 0 === MO ? void 0 : MO.availability) && void 0 !== DO ? DO : "unavailable", yO = "ok" === eO, iO = null !== wO && sO.j[eO], YO = (0, QO.z)(), [WO, fO] = (0, TO.useState)(null);
      if (null !== WO) return (0, ZO.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, ZO.jsx)(aO.b, {
          children: KO("superBotXdTopUp:topUpTitle")
        }), (0, ZO.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, ZO.jsx)(LO.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, ZO.jsx)("span", {
            children: null === WO.usageLeft ? KO("superBotXdTopUp:doneNoCount") : KO("superBotXdTopUp:done", {
              left: WO.usageLeft
            })
          })]
        }), (0, ZO.jsx)(uO.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: CO,
          children: KO("superBotXdTopUp:ask")
        })]
      });
      const NO = (0, gO.Q)(RO, AO),
        lO = (OO, DO) => (0, ZO.jsx)(UO, {
          title: OO,
          typedGems: zO,
          usagePointsPerGem: NO ? RO.usagePointsPerGem : null,
          topUp: XO,
          onToppedUp: OO => {
            fO({
              usageLeft: OO
            })
          },
          onNotEnoughGems: PO,
          extraButtons: DO && dO
        }),
        dO = (yO || iO) && (0, ZO.jsxs)(ZO.Fragment, {
          children: [yO && (0, ZO.jsx)(uO.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: xO,
            children: KO("superBotXdTopUp:useBotXd")
          }), iO && (0, ZO.jsx)(uO.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: wO,
            children: KO("superBotXdTopUp:askChatGpt")
          })]
        }),
        qO = (0, ZO.jsxs)(uO.t, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: EO,
          children: [(0, ZO.jsx)(kO.e, {}), " ", KO("homePage:getHyperRank")]
        }),
        hO = "outOfUsage" === SO && !1 === (null === RO || void 0 === RO ? void 0 : RO.isSuper) && !0 === jO,
        rO = hO && NO,
        cO = null !== RO && void 0 !== RO && RO.isSuper ? (0, gO.M)(RO.resetsAt, Date.now()) : null;
      return (0, ZO.jsxs)("div", {
        className: HO()("WorldCodeAiOutOfUsage", rO && !YO && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, ZO.jsx)(aO.b, {
          children: KO("topUp" === SO ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), hO && (0, ZO.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: KO("noUsageLeft" === RO.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), hO && YO && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [qO, (0, ZO.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: KO("superBotXdTopUp:hyperRankPitch")
            })]
          }), rO && (0, ZO.jsxs)(ZO.Fragment, {
            children: [(0, ZO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: KO("superBotXdTopUp:or")
            }), lO(KO("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), hO && !YO && (0, ZO.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, ZO.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, ZO.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, ZO.jsx)(kO.e, {}), " ", KO("homePage:hyperRank")]
            }), (0, ZO.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: KO("superBotXdTopUp:hyperRankPitch")
            }), (0, ZO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: qO
            })]
          }), rO && (0, ZO.jsxs)(ZO.Fragment, {
            children: [(0, ZO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: KO("superBotXdTopUp:or")
            }), (0, ZO.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: lO(KO("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), hO && dO && (0, ZO.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: dO
        }), "topUp" === SO && lO(KO("superBotXdTopUp:superGems"), !1), !hO && "outOfUsage" === SO && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, ZO.jsx)(LO.b, {
              name: "hourglass"
            }), (0, ZO.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, ZO.jsx)("b", {
                children: KO(null !== RO && void 0 !== RO && RO.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== cO && (0, ZO.jsx)("span", {
                children: cO
              })]
            })]
          }), lO(KO("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67189: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);