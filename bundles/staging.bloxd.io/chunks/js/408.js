export const id = 408;
export const ids = [408];
export const modules = {
  67199: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      WorldCodeAiOutOfUsage: () => cU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1979),
      TU = eU(2869),
      wU = eU(1662),
      qU = eU(1466),
      uU = eU(1899),
      AU = eU(56049),
      lU = eU(56047),
      JU = eU(2020),
      WU = eU(1475),
      aU = eU(4702);
    const zU = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(UU, jU) {
        const eU = await WU.userContextManager.getCurrentUserContext(),
          nU = this.unanswered.get(eU.whamm),
          FU = (null === nU || void 0 === nU ? void 0 : nU.gems) === UU && nU.usagePointsPerGem === jU ? nU : {
            purchaseId: crypto.randomUUID(),
            gems: UU,
            usagePointsPerGem: jU
          };
        let OU;
        this.unanswered.set(eU.whamm, FU);
        try {
          OU = await JU.e.makeSocialApiRequest("/social/super-bot-xd/top-up", eU, FU, {
            retries: 2
          })
        } catch (pU) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", pU), OU = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== OU.outcome && "unreachable" !== OU.outcome && this.unanswered.get(eU.whamm) === FU && this.unanswered.delete(eU.whamm), OU.outcome) {
          case "toppedUp": {
            aU.premiumCurrencyWalletStore.refresh();
            const UU = await AU.W.refresh({
              fresh: !0
            });
            return {
              ...OU,
              usageLeft: null === UU ? null : (0, AU.V)(UU)
            }
          }
          case "notEnoughGems":
            await aU.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await AU.W.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            aU.premiumCurrencyWalletStore.refresh(), AU.W.refresh()
        }
        return OU
      }
    };
    var fU = eU(56075),
      tU = eU(2351),
      HU = eU(4297),
      DU = eU(1435);
    const RU = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function LU(UU) {
      let {
        title: jU,
        typedGems: eU,
        usagePointsPerGem: FU,
        topUp: TU,
        extraButtons: wU,
        onToppedUp: qU,
        onNotEnoughGems: uU
      } = UU;
      const {
        t: AU
      } = (0, pU.P)(), JU = (0, aU.usePremiumCurrencyBalance)(), WU = (0, nU.useRef)(null), [zU, fU] = (0, nU.useState)(null === eU ? null : String(eU)), LU = null !== zU && void 0 !== zU ? zU : String(function(UU) {
        return Math.max(lU.i, Math.min(100, null !== UU && void 0 !== UU ? UU : 100))
      }(JU));
      (0, nU.useEffect)((() => {
        null === zU && null !== JU && null !== WU.current && (WU.current.value = LU, fU(LU))
      }), [zU, JU, LU]);
      const [SU, cU] = (0, nU.useState)(!1), [NU, XU] = (0, nU.useState)(null), oU = function(UU) {
        return /^\d+$/.test(UU.trim()) ? Number(UU.trim()) : 0
      }(LU), EU = oU < lU.i, BU = async () => {
        if (EU || null === FU || SU) return;
        cU(!0), XU(null), fU(LU);
        const UU = await TU.buy(oU, FU);
        switch (cU(!1), UU.outcome) {
          case "toppedUp":
            return void qU(UU.usageLeft);
          case "notEnoughGems":
            return void uU(oU);
          default:
            XU(UU.outcome)
        }
      };
      return (0, DU.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, DU.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, DU.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: jU
          }), (0, DU.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [AU("superBotXdTopUp:youHave"), " ", (0, DU.jsx)(HU.f, {
              className: "WorldCodeAiGemAmount",
              amount: JU
            })]
          })]
        }), (0, DU.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, DU.jsx)(HU.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, DU.jsx)(tU.c, {
            domRef: WU,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: LU,
            ariaLabel: AU("superBotXdTopUp:gemsToSpend"),
            onValueChange: UU => {
              fU(UU), XU(null)
            },
            onEnter: () => {
              BU()
            }
          }), null !== FU && (0, DU.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: AU("superBotXdTopUp:usagePreview", {
              usage: (ZU = oU * FU, (Math.round(100 * ZU) / 100).toLocaleString())
            })
          })]
        }), (0, DU.jsx)("div", {
          className: OU()("WorldCodeAiTopUpRule", EU && "WorldCodeAiTopUpRule-warning"),
          children: AU("superBotXdTopUp:rule", {
            min: lU.i
          })
        }), null === FU && (0, DU.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: AU("superBotXdTopUp:notSold")
        }), null !== NU && null !== FU && (0, DU.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: AU(RU[NU])
        }), (0, DU.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [wU, (0, DU.jsx)(KU.o, {
            className: "WorldCodeAiTopUpBuy",
            disabled: EU || null === FU,
            loading: SU,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              BU()
            },
            children: (0, DU.jsxs)("span", {
              className: OU()("WorldCodeAiTopUpBuyLabel", SU && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [AU("superBotXdTopUp:topUp"), (0, DU.jsx)("span", {
                children: "\xb7"
              }), (0, DU.jsx)(HU.f, {
                amount: oU
              })]
            })
          })]
        })]
      });
      var ZU
    }
    var SU = eU(56101);
    eU(67208);

    function cU(UU) {
      var jU, eU;
      let {
        kind: FU,
        typedGems: lU,
        onGetHyperRank: JU,
        onNotEnoughGems: WU,
        onUseBotXd: aU,
        onAskChatGpt: tU,
        onAsk: HU
      } = UU;
      const {
        t: RU
      } = (0, pU.P)(), cU = (0, AU._)(), {
        status: NU,
        canBuySuperRank: XU
      } = cU, oU = null !== (jU = null === (eU = (0, fU.r)()) || void 0 === eU ? void 0 : eU.availability) && void 0 !== jU ? jU : "unavailable", EU = "ok" === oU, BU = null !== tU && SU.g[oU], ZU = (0, qU.t)(), [rU, YU] = (0, nU.useState)(null);
      if (null !== rU) return (0, DU.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, DU.jsx)(wU.c, {
          children: RU("superBotXdTopUp:topUpTitle")
        }), (0, DU.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, DU.jsx)(uU.c, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, DU.jsx)("span", {
            children: null === rU.usageLeft ? RU("superBotXdTopUp:doneNoCount") : RU("superBotXdTopUp:done", {
              left: rU.usageLeft
            })
          })]
        }), (0, DU.jsx)(KU.o, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: HU,
          children: RU("superBotXdTopUp:ask")
        })]
      });
      const IU = (0, AU.U)(NU, cU),
        GU = (UU, jU) => (0, DU.jsx)(LU, {
          title: UU,
          typedGems: lU,
          usagePointsPerGem: IU ? NU.usagePointsPerGem : null,
          topUp: zU,
          onToppedUp: UU => {
            YU({
              usageLeft: UU
            })
          },
          onNotEnoughGems: WU,
          extraButtons: jU && hU
        }),
        hU = (EU || BU) && (0, DU.jsxs)(DU.Fragment, {
          children: [EU && (0, DU.jsx)(KU.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: aU,
            children: RU("superBotXdTopUp:useBotXd")
          }), BU && (0, DU.jsx)(KU.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: tU,
            children: RU("superBotXdTopUp:askChatGpt")
          })]
        }),
        VU = (0, DU.jsxs)(KU.v, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: JU,
          children: [(0, DU.jsx)(TU.d, {}), " ", RU("homePage:getHyperRank")]
        }),
        yU = "outOfUsage" === FU && !1 === (null === NU || void 0 === NU ? void 0 : NU.isSuper) && !0 === XU,
        iU = yU && IU,
        gU = null !== NU && void 0 !== NU && NU.isSuper ? (0, AU.R)(NU.resetsAt, Date.now()) : null;
      return (0, DU.jsxs)("div", {
        className: OU()("WorldCodeAiOutOfUsage", iU && !ZU && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, DU.jsx)(wU.c, {
          children: RU("topUp" === FU ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), yU && (0, DU.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: RU("noUsageLeft" === NU.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), yU && ZU && (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [VU, (0, DU.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: RU("superBotXdTopUp:hyperRankPitch")
            })]
          }), iU && (0, DU.jsxs)(DU.Fragment, {
            children: [(0, DU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: RU("superBotXdTopUp:or")
            }), GU(RU("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), yU && !ZU && (0, DU.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, DU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, DU.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, DU.jsx)(TU.d, {}), " ", RU("homePage:hyperRank")]
            }), (0, DU.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: RU("superBotXdTopUp:hyperRankPitch")
            }), (0, DU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: VU
            })]
          }), iU && (0, DU.jsxs)(DU.Fragment, {
            children: [(0, DU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: RU("superBotXdTopUp:or")
            }), (0, DU.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: GU(RU("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), yU && hU && (0, DU.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: hU
        }), "topUp" === FU && GU(RU("superBotXdTopUp:superGems"), !1), !yU && "outOfUsage" === FU && (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, DU.jsx)(uU.c, {
              name: "hourglass"
            }), (0, DU.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, DU.jsx)("b", {
                children: RU(null !== NU && void 0 !== NU && NU.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== gU && (0, DU.jsx)("span", {
                children: gU
              })]
            })]
          }), GU(RU("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67208: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);