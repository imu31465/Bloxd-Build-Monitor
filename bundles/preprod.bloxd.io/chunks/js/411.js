export const id = 411;
export const ids = [411];
export const modules = {
  66605: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      WorldCodeAiOutOfUsage: () => Ke
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1974),
      le = Ne(2842),
      se = Ne(1658),
      Qe = Ne(1449),
      xe = Ne(1874),
      Re = Ne(55356),
      Le = Ne(55349),
      me = Ne(2006),
      he = Ne(1464),
      ue = Ne(4620);
    const He = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ee, Pe) {
        const Ne = await he.userContextManager.getCurrentUserContext(),
          Me = this.unanswered.get(Ne.whamm),
          qe = (null === Me || void 0 === Me ? void 0 : Me.gems) === ee && Me.usagePointsPerGem === Pe ? Me : {
            purchaseId: crypto.randomUUID(),
            gems: ee,
            usagePointsPerGem: Pe
          };
        let ye;
        this.unanswered.set(Ne.whamm, qe);
        try {
          ye = await me.c.makeSocialApiRequest("/social/super-bot-xd/top-up", Ne, qe, {
            retries: 2
          })
        } catch (Ye) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", Ye), ye = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== ye.outcome && "unreachable" !== ye.outcome && this.unanswered.get(Ne.whamm) === qe && this.unanswered.delete(Ne.whamm), ye.outcome) {
          case "toppedUp": {
            ue.premiumCurrencyWalletStore.refresh();
            const ee = await Re.Y.refresh({
              fresh: !0
            });
            return {
              ...ye,
              usageLeft: null === ee ? null : (0, Re.U)(ee)
            }
          }
          case "notEnoughGems":
            await ue.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await Re.Y.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            ue.premiumCurrencyWalletStore.refresh(), Re.Y.refresh()
        }
        return ye
      }
    };
    var Xe = Ne(55380),
      de = Ne(2327),
      Ve = Ne(4217),
      Fe = Ne(1411);
    const Se = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function Ze(ee) {
      let {
        title: Pe,
        typedGems: Ne,
        usagePointsPerGem: qe,
        topUp: le,
        extraButtons: se,
        onToppedUp: Qe,
        onNotEnoughGems: xe
      } = ee;
      const {
        t: Re
      } = (0, Ye.D)(), me = (0, ue.usePremiumCurrencyBalance)(), he = (0, Me.useRef)(null), [He, Xe] = (0, Me.useState)(null === Ne ? null : String(Ne)), Ze = null !== He && void 0 !== He ? He : String(function(ee) {
        return Math.max(Le.g, Math.min(100, null !== ee && void 0 !== ee ? ee : 100))
      }(me));
      (0, Me.useEffect)((() => {
        null === He && null !== me && null !== he.current && (he.current.value = Ze, Xe(Ze))
      }), [He, me, Ze]);
      const [je, Ke] = (0, Me.useState)(!1), [ze, We] = (0, Me.useState)(null), ke = function(ee) {
        return /^\d+$/.test(ee.trim()) ? Number(ee.trim()) : 0
      }(Ze), De = ke < Le.g, Je = async () => {
        if (De || null === qe || je) return;
        Ke(!0), We(null), Xe(Ze);
        const ee = await le.buy(ke, qe);
        switch (Ke(!1), ee.outcome) {
          case "toppedUp":
            return void Qe(ee.usageLeft);
          case "notEnoughGems":
            return void xe(ke);
          default:
            We(ee.outcome)
        }
      };
      return (0, Fe.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, Fe.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, Fe.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Pe
          }), (0, Fe.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [Re("superBotXdTopUp:youHave"), " ", (0, Fe.jsx)(Ve.d, {
              className: "WorldCodeAiGemAmount",
              amount: me
            })]
          })]
        }), (0, Fe.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, Fe.jsx)(Ve.h, {
            className: "WorldCodeAiTopUpGem"
          }), (0, Fe.jsx)(de.b, {
            domRef: he,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: Ze,
            ariaLabel: Re("superBotXdTopUp:gemsToSpend"),
            onValueChange: ee => {
              Xe(ee), We(null)
            },
            onEnter: () => {
              Je()
            }
          }), null !== qe && (0, Fe.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: Re("superBotXdTopUp:usagePreview", {
              usage: (ve = ke * qe, (Math.round(100 * ve) / 100).toLocaleString())
            })
          })]
        }), (0, Fe.jsx)("div", {
          className: ye()("WorldCodeAiTopUpRule", De && "WorldCodeAiTopUpRule-warning"),
          children: Re("superBotXdTopUp:rule", {
            min: Le.g
          })
        }), null === qe && (0, Fe.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Re("superBotXdTopUp:notSold")
        }), null !== ze && null !== qe && (0, Fe.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: Re(Se[ze])
        }), (0, Fe.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [se, (0, Fe.jsx)(te.m, {
            className: "WorldCodeAiTopUpBuy",
            disabled: De || null === qe,
            loading: je,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Je()
            },
            children: (0, Fe.jsxs)("span", {
              className: ye()("WorldCodeAiTopUpBuyLabel", je && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [Re("superBotXdTopUp:topUp"), (0, Fe.jsx)("span", {
                children: "\xb7"
              }), (0, Fe.jsx)(Ve.d, {
                amount: ke
              })]
            })
          })]
        })]
      });
      var ve
    }
    var je = Ne(55397);
    Ne(66610);

    function Ke(ee) {
      var Pe, Ne;
      let {
        kind: qe,
        typedGems: Le,
        onGetHyperRank: me,
        onNotEnoughGems: he,
        onUseBotXd: ue,
        onAskChatGpt: de,
        onAsk: Ve
      } = ee;
      const {
        t: Se
      } = (0, Ye.D)(), Ke = (0, Re.Z)(), {
        status: ze,
        canBuySuperRank: We
      } = Ke, ke = null !== (Pe = null === (Ne = (0, Xe.t)()) || void 0 === Ne ? void 0 : Ne.availability) && void 0 !== Pe ? Pe : "unavailable", De = "ok" === ke, Je = null !== de && je.k[ke], ve = (0, Qe.q)(), [pe, Ae] = (0, Me.useState)(null);
      if (null !== pe) return (0, Fe.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, Fe.jsx)(se.b, {
          children: Se("superBotXdTopUp:topUpTitle")
        }), (0, Fe.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, Fe.jsx)(xe.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, Fe.jsx)("span", {
            children: null === pe.usageLeft ? Se("superBotXdTopUp:doneNoCount") : Se("superBotXdTopUp:done", {
              left: pe.usageLeft
            })
          })]
        }), (0, Fe.jsx)(te.m, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: Ve,
          children: Se("superBotXdTopUp:ask")
        })]
      });
      const ne = (0, Re.Q)(ze, Ke),
        Ue = (ee, Pe) => (0, Fe.jsx)(Ze, {
          title: ee,
          typedGems: Le,
          usagePointsPerGem: ne ? ze.usagePointsPerGem : null,
          topUp: He,
          onToppedUp: ee => {
            Ae({
              usageLeft: ee
            })
          },
          onNotEnoughGems: he,
          extraButtons: Pe && we
        }),
        we = (De || Je) && (0, Fe.jsxs)(Fe.Fragment, {
          children: [De && (0, Fe.jsx)(te.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: ue,
            children: Se("superBotXdTopUp:useBotXd")
          }), Je && (0, Fe.jsx)(te.i, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: de,
            children: Se("superBotXdTopUp:askChatGpt")
          })]
        }),
        Ee = (0, Fe.jsxs)(te.v, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: me,
          children: [(0, Fe.jsx)(le.b, {}), " ", Se("homePage:getHyperRank")]
        }),
        Te = "outOfUsage" === qe && !1 === (null === ze || void 0 === ze ? void 0 : ze.isSuper) && !0 === We,
        oe = Te && ne,
        ge = null !== ze && void 0 !== ze && ze.isSuper ? (0, Re.M)(ze.resetsAt, Date.now()) : null;
      return (0, Fe.jsxs)("div", {
        className: ye()("WorldCodeAiOutOfUsage", oe && !ve && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, Fe.jsx)(se.b, {
          children: Se("topUp" === qe ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), Te && (0, Fe.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Se("noUsageLeft" === ze.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), Te && ve && (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Ee, (0, Fe.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Se("superBotXdTopUp:hyperRankPitch")
            })]
          }), oe && (0, Fe.jsxs)(Fe.Fragment, {
            children: [(0, Fe.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Se("superBotXdTopUp:or")
            }), Ue(Se("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), Te && !ve && (0, Fe.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, Fe.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, Fe.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, Fe.jsx)(le.b, {}), " ", Se("homePage:hyperRank")]
            }), (0, Fe.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Se("superBotXdTopUp:hyperRankPitch")
            }), (0, Fe.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Ee
            })]
          }), oe && (0, Fe.jsxs)(Fe.Fragment, {
            children: [(0, Fe.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Se("superBotXdTopUp:or")
            }), (0, Fe.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: Ue(Se("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), Te && we && (0, Fe.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: we
        }), "topUp" === qe && Ue(Se("superBotXdTopUp:superGems"), !1), !Te && "outOfUsage" === qe && (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, Fe.jsx)(xe.b, {
              name: "hourglass"
            }), (0, Fe.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, Fe.jsx)("b", {
                children: Se(null !== ze && void 0 !== ze && ze.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== ge && (0, Fe.jsx)("span", {
                children: ge
              })]
            })]
          }), Ue(Se("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  66610: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);