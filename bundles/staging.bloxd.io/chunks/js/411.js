export const id = 411;
export const ids = [411];
export const modules = {
  67004: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      WorldCodeAiOutOfUsage: () => Hw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(1943),
      ow = Uw(2808),
      Lw = Uw(1629),
      Kw = Uw(1448),
      tw = Uw(1853),
      ew = Uw(55707),
      Qw = Uw(55704),
      hw = Uw(1998),
      Ew = Uw(1462),
      Zw = Uw(4670);
    const gw = new class {
      constructor() {
        this.unanswered = new Map
      }
      async buy(ww, Pw) {
        const Uw = await Ew.userContextManager.getCurrentUserContext(),
          Fw = this.unanswered.get(Uw.whamm),
          Dw = (null === Fw || void 0 === Fw ? void 0 : Fw.gems) === ww && Fw.usagePointsPerGem === Pw ? Fw : {
            purchaseId: crypto.randomUUID(),
            gems: ww,
            usagePointsPerGem: Pw
          };
        let uw;
        this.unanswered.set(Uw.whamm, Dw);
        try {
          uw = await hw.e.makeSocialApiRequest("/social/super-bot-xd/top-up", Uw, Dw, {
            retries: 2
          })
        } catch (jw) {
          console.warn("AI Helper: a Super Bot.xd top-up got no answer", jw), uw = {
            outcome: "unreachable"
          }
        }
        switch ("failed" !== uw.outcome && "unreachable" !== uw.outcome && this.unanswered.get(Uw.whamm) === Dw && this.unanswered.delete(Uw.whamm), uw.outcome) {
          case "toppedUp": {
            Zw.premiumCurrencyWalletStore.refresh();
            const ww = await ew.M.refresh({
              fresh: !0
            });
            return {
              ...uw,
              usageLeft: null === ww ? null : (0, ew.K)(ww)
            }
          }
          case "notEnoughGems":
            await Zw.premiumCurrencyWalletStore.refresh();
            break;
          case "rateChanged":
            await ew.M.refresh({
              fresh: !0
            });
            break;
          case "failed":
          case "unreachable":
            Zw.premiumCurrencyWalletStore.refresh(), ew.M.refresh()
        }
        return uw
      }
    };
    var Ww = Uw(55735),
      nw = Uw(2289),
      sw = Uw(4297),
      aw = Uw(1428);
    const Aw = {
      rateChanged: "superBotXdTopUp:rateChanged",
      failed: "superBotXdTopUp:failed",
      unreachable: "superBotXdTopUp:unreachable"
    };

    function lw(ww) {
      let {
        title: Pw,
        typedGems: Uw,
        usagePointsPerGem: Dw,
        topUp: ow,
        extraButtons: Lw,
        onToppedUp: Kw,
        onNotEnoughGems: tw
      } = ww;
      const {
        t: ew
      } = (0, jw.F)(), hw = (0, Zw.usePremiumCurrencyBalance)(), Ew = (0, Fw.useRef)(null), [gw, Ww] = (0, Fw.useState)(null === Uw ? null : String(Uw)), lw = null !== gw && void 0 !== gw ? gw : String(function(ww) {
        return Math.max(Qw.k, Math.min(100, null !== ww && void 0 !== ww ? ww : 100))
      }(hw));
      (0, Fw.useEffect)((() => {
        null === gw && null !== hw && null !== Ew.current && (Ew.current.value = lw, Ww(lw))
      }), [gw, hw, lw]);
      const [dw, Hw] = (0, Fw.useState)(!1), [qw, Mw] = (0, Fw.useState)(null), mw = function(ww) {
        return /^\d+$/.test(ww.trim()) ? Number(ww.trim()) : 0
      }(lw), fw = mw < Qw.k, Bw = async () => {
        if (fw || null === Dw || dw) return;
        Hw(!0), Mw(null), Ww(lw);
        const ww = await ow.buy(mw, Dw);
        switch (Hw(!1), ww.outcome) {
          case "toppedUp":
            return void Kw(ww.usageLeft);
          case "notEnoughGems":
            return void tw(mw);
          default:
            Mw(ww.outcome)
        }
      };
      return (0, aw.jsxs)("div", {
        className: "WorldCodeAiTopUp",
        children: [(0, aw.jsxs)("div", {
          className: "WorldCodeAiTopUpHead",
          children: [(0, aw.jsx)("span", {
            className: "WorldCodeAiTopUpTitle",
            children: Pw
          }), (0, aw.jsxs)("span", {
            className: "WorldCodeAiTopUpBalance",
            children: [ew("superBotXdTopUp:youHave"), " ", (0, aw.jsx)(sw.e, {
              className: "WorldCodeAiGemAmount",
              amount: hw
            })]
          })]
        }), (0, aw.jsxs)("div", {
          className: "WorldCodeAiTopUpEntry",
          children: [(0, aw.jsx)(sw.i, {
            className: "WorldCodeAiTopUpGem"
          }), (0, aw.jsx)(nw.e, {
            domRef: Ew,
            className: "WorldCodeAiTopUpInput",
            inputMode: "numeric",
            maxLength: 9,
            defaultValue: lw,
            ariaLabel: ew("superBotXdTopUp:gemsToSpend"),
            onValueChange: ww => {
              Ww(ww), Mw(null)
            },
            onEnter: () => {
              Bw()
            }
          }), null !== Dw && (0, aw.jsx)("span", {
            className: "WorldCodeAiTopUpPreview",
            children: ew("superBotXdTopUp:usagePreview", {
              usage: (zw = mw * Dw, (Math.round(100 * zw) / 100).toLocaleString())
            })
          })]
        }), (0, aw.jsx)("div", {
          className: uw()("WorldCodeAiTopUpRule", fw && "WorldCodeAiTopUpRule-warning"),
          children: ew("superBotXdTopUp:rule", {
            min: Qw.k
          })
        }), null === Dw && (0, aw.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: ew("superBotXdTopUp:notSold")
        }), null !== qw && null !== Dw && (0, aw.jsx)("div", {
          className: "WorldCodeAiTopUpProblem",
          children: ew(Aw[qw])
        }), (0, aw.jsxs)("div", {
          className: "WorldCodeAiTopUpButtons",
          children: [Lw, (0, aw.jsx)(pw.n, {
            className: "WorldCodeAiTopUpBuy",
            disabled: fw || null === Dw,
            loading: dw,
            padDefaultFocus: !0,
            analyticsClick: {
              id: "ai_helper.super_bot_top_up"
            },
            onClick: () => {
              Bw()
            },
            children: (0, aw.jsxs)("span", {
              className: uw()("WorldCodeAiTopUpBuyLabel", dw && "WorldCodeAiTopUpBuyLabel-hidden"),
              children: [ew("superBotXdTopUp:topUp"), (0, aw.jsx)("span", {
                children: "\xb7"
              }), (0, aw.jsx)(sw.e, {
                amount: mw
              })]
            })
          })]
        })]
      });
      var zw
    }
    var dw = Uw(55767);
    Uw(67011);

    function Hw(ww) {
      var Pw, Uw;
      let {
        kind: Dw,
        typedGems: Qw,
        onGetHyperRank: hw,
        onNotEnoughGems: Ew,
        onUseBotXd: Zw,
        onAskChatGpt: nw,
        onAsk: sw
      } = ww;
      const {
        t: Aw
      } = (0, jw.F)(), Hw = (0, ew.Q)(), {
        status: qw,
        canBuySuperRank: Mw
      } = Hw, mw = null !== (Pw = null === (Uw = (0, Ww.r)()) || void 0 === Uw ? void 0 : Uw.availability) && void 0 !== Pw ? Pw : "unavailable", fw = "ok" === mw, Bw = null !== nw && dw.h[mw], zw = (0, Kw.w)(), [Yw, Sw] = (0, Fw.useState)(null);
      if (null !== Yw) return (0, aw.jsxs)("div", {
        className: "WorldCodeAiOutOfUsage",
        children: [(0, aw.jsx)(Lw.c, {
          children: Aw("superBotXdTopUp:topUpTitle")
        }), (0, aw.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageDone",
          children: [(0, aw.jsx)(tw.b, {
            name: "check",
            className: "WorldCodeAiOutOfUsageDoneIcon"
          }), (0, aw.jsx)("span", {
            children: null === Yw.usageLeft ? Aw("superBotXdTopUp:doneNoCount") : Aw("superBotXdTopUp:done", {
              left: Yw.usageLeft
            })
          })]
        }), (0, aw.jsx)(pw.n, {
          className: "WorldCodeAiOutOfUsageButton",
          padDefaultFocus: !0,
          onClick: sw,
          children: Aw("superBotXdTopUp:ask")
        })]
      });
      const iw = (0, ew.J)(qw, Hw),
        kw = (ww, Pw) => (0, aw.jsx)(lw, {
          title: ww,
          typedGems: Qw,
          usagePointsPerGem: iw ? qw.usagePointsPerGem : null,
          topUp: gw,
          onToppedUp: ww => {
            Sw({
              usageLeft: ww
            })
          },
          onNotEnoughGems: Ew,
          extraButtons: Pw && xw
        }),
        xw = (fw || Bw) && (0, aw.jsxs)(aw.Fragment, {
          children: [fw && (0, aw.jsx)(pw.k, {
            analyticsClick: {
              id: "ai_helper.super_bot_use_bot_xd"
            },
            onClick: Zw,
            children: Aw("superBotXdTopUp:useBotXd")
          }), Bw && (0, aw.jsx)(pw.k, {
            analyticsClick: {
              id: "ai_helper.super_bot_ask_chatgpt"
            },
            onClick: nw,
            children: Aw("superBotXdTopUp:askChatGpt")
          })]
        }),
        Gw = (0, aw.jsxs)(pw.u, {
          className: "WorldCodeAiOutOfUsageButton",
          analyticsClick: {
            id: "ai_helper.super_bot_get_hyper_rank"
          },
          onClick: hw,
          children: [(0, aw.jsx)(ow.e, {}), " ", Aw("homePage:getHyperRank")]
        }),
        vw = "outOfUsage" === Dw && !1 === (null === qw || void 0 === qw ? void 0 : qw.isSuper) && !0 === Mw,
        Cw = vw && iw,
        yw = null !== qw && void 0 !== qw && qw.isSuper ? (0, ew.H)(qw.resetsAt, Date.now()) : null;
      return (0, aw.jsxs)("div", {
        className: uw()("WorldCodeAiOutOfUsage", Cw && !zw && "WorldCodeAiOutOfUsage-columns"),
        children: [(0, aw.jsx)(Lw.c, {
          children: Aw("topUp" === Dw ? "superBotXdTopUp:topUpTitle" : "superBotXdTopUp:outOfUsageTitle")
        }), vw && (0, aw.jsx)("p", {
          className: "WorldCodeAiOutOfUsageText",
          children: Aw("noUsageLeft" === qw.availability ? "superBotXdTopUp:outOfUsage" : "superBotXdTopUp:getUsage")
        }), vw && zw && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageHyper",
            children: [Gw, (0, aw.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Aw("superBotXdTopUp:hyperRankPitch")
            })]
          }), Cw && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr",
              children: Aw("superBotXdTopUp:or")
            }), kw(Aw("superBotXdTopUp:topUpWithGems"), !1)]
          })]
        }), vw && !zw && (0, aw.jsxs)("div", {
          className: "WorldCodeAiOutOfUsageColumns",
          children: [(0, aw.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageColumn",
            children: [(0, aw.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageColumnTitle",
              children: [(0, aw.jsx)(ow.e, {}), " ", Aw("homePage:hyperRank")]
            }), (0, aw.jsx)("span", {
              className: "WorldCodeAiOutOfUsageMuted",
              children: Aw("superBotXdTopUp:hyperRankPitch")
            }), (0, aw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumnFoot",
              children: Gw
            })]
          }), Cw && (0, aw.jsxs)(aw.Fragment, {
            children: [(0, aw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageOr WorldCodeAiOutOfUsageOr-vertical",
              children: Aw("superBotXdTopUp:or")
            }), (0, aw.jsx)("div", {
              className: "WorldCodeAiOutOfUsageColumn",
              children: kw(Aw("superBotXdTopUp:superGems"), !1)
            })]
          })]
        }), vw && xw && (0, aw.jsx)("div", {
          className: "WorldCodeAiOutOfUsageWays",
          children: xw
        }), "topUp" === Dw && kw(Aw("superBotXdTopUp:superGems"), !1), !vw && "outOfUsage" === Dw && (0, aw.jsxs)(aw.Fragment, {
          children: [(0, aw.jsxs)("div", {
            className: "WorldCodeAiOutOfUsageCard",
            children: [(0, aw.jsx)(tw.b, {
              name: "hourglass"
            }), (0, aw.jsxs)("div", {
              className: "WorldCodeAiOutOfUsageCardText",
              children: [(0, aw.jsx)("b", {
                children: Aw(null !== qw && void 0 !== qw && qw.isSuper ? "superBotXdTopUp:weekUsedUp" : "superBotXdTopUp:outOfUsage")
              }), null !== yw && (0, aw.jsx)("span", {
                children: yw
              })]
            })]
          }), kw(Aw("superBotXdTopUp:topUpWithGems"), !0)]
        })]
      })
    }
  },
  67011: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);