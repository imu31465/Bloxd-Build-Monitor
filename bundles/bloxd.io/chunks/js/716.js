export const id = 716;
export const ids = [716];
export const modules = {
  68278: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      WorldCodeAiOutOfUsage: () => TP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1442),
      GP = RP(1784),
      lP = RP(2563),
      wP = RP(1348),
      IP = RP(1706),
      gP = RP(57481),
      jP = RP(57479),
      vP = RP(1843),
      yP = RP(1364),
      zP = RP(4214);
    const pP = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(PP, JP) {
        const RP = await yP.userContextManager.getCurrentUserContext(),
          AP = this.unanswered.get(RP.whamm),
          fP = (null === AP || void 0 === AP ? void 0 : AP.gems) === PP && AP.usagePointsPerGem === JP ? AP : {
            purchaseId: crypto.randomUUID(),
            gems: PP,
            usagePointsPerGem: JP
          };
        let sP;
        this.unanswered.set(RP.whamm, fP);
        try {
          sP = await vP.e.makeSocialApiRequest("/social/super-bot-xd/top-up", RP, fP, {
            retries: 2
          })
        } catch (SP) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", SP), sP = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== sP.outcome && "unreachable" !== sP.outcome && this.unanswered.get(RP.whamm) === fP && this.unanswered.delete(RP.whamm), sP.outcome) {
          case "toppedUp": {
            zP.premiumCurrencyWalletStore.refresh();
            const PP = await gP.T.refresh({
              fresh: !0
            });
            return {
              ...sP,
              usageLeft: null === PP ? null : (0, gP.P)(PP)
            }
          }
          case "notEnoughGems":
            await zP.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await gP.T.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            zP.premiumCurrencyWalletStore.refresh(), gP.T.refresh()
        }
        return sP
      }
    };
    var xP = RP(57509),
      LP = RP(2078),
      HP = RP(3825),
      ZP = RP(1536);
    const nP = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function DP(PP) {
      let {
        title: JP,
        typedGems: RP,
        usagePointsPerGem: fP,
        topUp: lP,
        extraButton: wP,
        onToppedUp: IP,
        onNotEnoughGems: gP
      } = PP;
      const {
        t: vP
      } = (0, SP.A)(), yP = (0, zP.usePremiumCurrencyBalance)(), pP = (0, AP.useRef)(null), [xP, DP] = (0, AP.useState)(null === RP ? null : String(RP)), TP = null !== xP && void 0 !== xP ? xP : String(function(PP) {
        return Math.max(jP.i, Math.min(100, null !== PP && void 0 !== PP ? PP : 100))
      }(yP));
      (0, AP.useEffect)((() => {
        null === xP && null !== yP && null !== pP.current && (pP.current.value = TP, DP(TP))
      }), [xP, yP, TP]);
      const [hP, aP] = (0, AP.useState)(!1), [YP, iP] = (0, AP.useState)(null), WP = function(PP) {
        return /^\d+$/.test(PP.trim()) ? Number(PP.trim()) : 0
      }(TP), mP = WP < jP.i, OP = async () => {
        if (mP || null === fP || hP) return;
        aP(!0), iP(null), DP(TP);
        const PP = await lP.buy(WP, fP);
        switch (aP(!1), PP.outcome) {
          case "toppedUp":
            return void IP(PP.usageLeft);
          case "notEnoughGems":
            return void gP(WP);
          default:
            iP(PP.outcome)
        }
      };
      return (0, ZP.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, ZP.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, ZP.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: JP
          }), (0, ZP.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [vP("superBotXdTopUp:youHave"), " ", (0, ZP.jsx)(HP.c, {
              className: "WorldCodeAiGemAmount",
              amount: yP
            })]
          })]
        }), (0, ZP.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, ZP.jsx)(HP.g, {
            className: "WorldCodeAiTopUpGem"
          }), (0, ZP.jsx)(LP.b, {
            domRef: pP,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: TP,
            ariaLabel: vP("superBotXdTopUp:gemsToSpend"),
            onValueChange: PP => {
              DP(PP), iP(null)
            },
            onEnter: () => {
              OP()
            }
          }), null !== fP && (0, ZP.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: vP("superBotXdTopUp:usagePreview", {
              usage: (rP = WP * fP, (Math.round(100 * rP) / 100).toLocaleString())
            })
          })]
        }), (0, ZP.jsx)("div", {
          className: sP()("WorldCodeAiTopUpRule", mP && "WorldCodeAiTopUpRule-warning"),
          children: vP("superBotXdTopUp:rule", {
            min: jP.i
          })
        }), null === fP && (0, ZP.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: vP("superBotXdTopUp:notSold")
        }), null !== YP && null !== fP && (0, ZP.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: vP(nP[YP])
        }), (0, ZP.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [wP, (0, ZP.jsx)(GP.j, {
            className: "WorldCodeAiTopUpBuy",
            disabled: mP || null === fP,
            loading: hP,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              OP()
            },
            children: (0, ZP.jsxs)("span", {
              className: sP()("WorldCodeAiTopUpBuyLabel", hP && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [vP("superBotXdTopUp:topUp"), (0, ZP.jsx)("span", {
                children: "\xb7"
              }), (0, ZP.jsx)(HP.c, {
                amount: WP
              })]
            })
          })]
        })]
      });
      var rP
    }
    RP(68282);

    function TP(PP) {
      var JP;
      let {
        kind: RP,
        typedGems: fP,
        onGetHyperRank: jP,
        onNotEnoughGems: vP,
        onUseBotXd: yP,
        onAsk: zP
      } = PP;
      const {
        t: LP
      } = (0, SP.A)(), HP = (0, gP.W)(), {
        status: nP,
        canBuySuperRank: TP
      } = HP, hP = "ok" === (null === (JP = (0, xP.t)()) || void 0 === JP ? void 0 : JP.availability), aP = (0, wP.o)(), [YP, iP] = (0, AP.useState)(null);
      if (null !== YP) return (0, ZP.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, ZP.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, ZP.jsx)(IP.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, ZP.jsx)("span", {
            children: null === YP.usageLeft ? LP("superBotXdTopUp:doneNoCount") : LP("superBotXdTopUp:done", {
              left: YP.usageLeft
            })
          })]
        }), (0, ZP.jsx)(GP.j, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: zP,
          children: LP("superBotXdTopUp:ask")
        })]
      });
      const WP = (0, gP.M)(nP, HP),
        mP = (PP, JP) => (0, ZP.jsx)(DP, {
          title: PP,
          typedGems: fP,
          usagePointsPerGem: WP ? nP.usagePointsPerGem : null,
          topUp: pP,
          onToppedUp: PP => {
            iP({
              usageLeft: PP
            })
          },
          onNotEnoughGems: vP,
          extraButton: JP && OP
        }),
        OP = hP && (0, ZP.jsx)(GP.f, {
          analyticsClick: {
            id: "ai_helper.super_bot_use_bot_xd"
          },
          onClick: yP,
          children: LP("superBotXdTopUp:useBotXd")
        }),
        rP = (0, ZP.jsxs)(GP.n, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: jP,
          children: [(0, ZP.jsx)(lP.d, {}), " ", LP("homePage:getHyperRank")]
        }),
        XP = "outOfUsage" === RP && !1 === (null === nP || void 0 === nP ? void 0 : nP.isSuper) && !0 === TP,
        oP = XP && WP,
        NP = null !== nP && void 0 !== nP && nP.isSuper ? (0, gP.I)(nP.resetsAt, Date.now()) : null;
      return (0, ZP.jsxs)("div", {
        className: sP()("WorldCodeAiOutOfUsage", oP && !aP && "WorldCodeAiOutOfUsage-columns"),
        children: [XP && (0, ZP.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: LP("noUsageLeft" === nP.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), XP && aP && (0, ZP.jsxs)(ZP.Fragment, {
          children: [(0, ZP.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [rP, (0, ZP.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: LP("superBotXdTopUp:hyperRankPitch")
            })]
          }), oP && (0, ZP.jsxs)(ZP.Fragment, {
            children: [(0, ZP.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: LP("superBotXdTopUp:or")
            }), mP(LP("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), XP && !aP && (0, ZP.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, ZP.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, ZP.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, ZP.jsx)(lP.d, {}), " ", LP("homePage:hyperRank")]
            }), (0, ZP.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: LP("superBotXdTopUp:hyperRankPitch")
            }), (0, ZP.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: rP
            })]
          }), oP && (0, ZP.jsxs)(ZP.Fragment, {
            children: [(0, ZP.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: LP("superBotXdTopUp:or")
            }), (0, ZP.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: mP(LP("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), XP && hP && (0, ZP.jsx)("div", {
          className: "WorldCodeAiOutOfUsageButton",
          children: OP
        }), "topUp" === RP && mP(LP("superBotXdTopUp:topUpTitle"), !1), !XP && "outOfUsage" === RP && (0, ZP.jsxs)(ZP.Fragment, {
          children: [(0, ZP.jsx)("div", {
            className: "WorldCodeAiOutOfUsageTitle SmallTextBold",
            children: LP("superBotXdTopUp:outOfUsageTitle")
          }), (0, ZP.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, ZP.jsx)(IP.b, {
              name: "hourglass"
            }), (0, ZP.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, ZP.jsx)("b", {
                children: LP(null !== nP && void 0 !== nP && nP.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== NP && (0, ZP.jsx)("span", {
                children: NP
              })]
            })]
          }), mP(LP("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  68282: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);